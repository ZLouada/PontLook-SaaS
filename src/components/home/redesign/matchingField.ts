// Each row samples one connected stroke in four different 3D models. Mapping
// stroke to stroke keeps the transitions coherent even when scrolling backwards.
const TAU = Math.PI * 2;
const STRANDS = 24;
const SAMPLES = 74;

type Point = [number, number, number];
const models = [
  // The outline of a layered stack of briefs in perspective.
  (u: number, row: number): Point => {
    const t = u * 4;
    const x = t < 1 ? t * 2 - 1 : t < 2 ? 1 : t < 3 ? 5 - 2 * t : -1;
    const y = t < 1 ? -1 : t < 2 ? t * 2 - 3 : t < 3 ? 1 : 7 - t * 2;
    const lift = (Math.floor(row / 6) - 1.5) * 0.27 + (row % 6) * 0.021;
    return [x * 0.78 - y * 0.52, lift + x * 0.26 + y * 0.39 - 0.055, x * 0.3 + y * 0.47];
  },
  // A lens with an extruded rim and a separate cylindrical handle.
  (u: number, row: number): Point => {
    const a = TAU * u;
    if (row < 16) {
      const r = 0.76 + (row % 4) * 0.038;
      return [-0.26 + r * Math.cos(a), -0.26 + r * Math.sin(a), (Math.floor(row / 4) - 1.5) * 0.09];
    }
    const angle = (TAU * (row - 16)) / 8;
    return [
      0.32 + u * 0.83 + 0.09 * Math.cos(angle),
      0.32 + u * 0.83 - 0.09 * Math.cos(angle),
      0.14 * Math.sin(angle),
    ];
  },
  // The checkmark has a mitred corner and a shallow bevel.
  (u: number, row: number): Point => {
    const dy = ((row % 8) - 3.5) * 0.068;
    const x = u < 0.33 ? -1.12 + (0.76 * u) / 0.33 : -0.36 + ((u - 0.33) / 0.67) * 1.48;
    return [x, 0.65 - Math.abs(x + 0.36) + dy, 0.15 * (Math.floor(row / 8) - 1)];
  },
  // Two groups converge on a shared node.
  (u: number, row: number): Point => {
    const a = ((row % 12) * TAU) / 12;
    const sign = row < 12 ? -1 : 1;
    const r = Math.sin(Math.PI * u) * 0.83;
    return [sign * (u * 1.29), r * Math.cos(a + u * 2.4), r * Math.sin(a + u * 2.4)];
  },
];

function buildModels() {
  return models.map((model) => {
    const points = new Float32Array(STRANDS * SAMPLES * 3);
    for (let row = 0; row < STRANDS; row++) {
      for (let i = 0; i < SAMPLES; i++) {
        points.set(model(i / (SAMPLES - 1), row), 3 * (row * SAMPLES + i));
      }
    }
    return points;
  });
}

export function createMatchingField(canvas: HTMLCanvasElement, paused: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const paths = buildModels();

  let w = 0,
    h = 0,
    frame = 0,
    previous = 0,
    time = 0,
    position = 0,
    target = 0;
  let visible = false;
  const render = () => {
    if (!w || !h) return;
    const stage = Math.min(Math.floor(position), paths.length - 2);
    const progress = position - stage;
    const before = paths[stage],
      after = paths[stage + 1];
    const unit = Math.min(w / 3.3, h / 2.95);
    const yaw = 0.33 * Math.sin(time * 0.82);
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.globalCompositeOperation = 'lighter';
    for (let row = 0; row < STRANDS; row++) {
      const delay = (row / (STRANDS - 1)) * 0.22;
      const p = Math.min(1, Math.max(0, (progress - delay) / 0.78));
      const k = p * p * (3 - 2 * p);
      const pulse = (time * 0.22 + row * 0.073) % 1;
      const bow = 4 * k * (1 - k);
      const shiftX = bow * Math.cos(row * 2.4) * 0.24;
      const shiftY = bow * Math.sin(row * 2.4) * 0.26;
      const light = row % 6 === 0;
      ctx.fillStyle = light ? '#ffb16f' : '#ff6514';
      ctx.strokeStyle = light ? '#ffbc8a58' : '#ff6a1a40';
      ctx.lineWidth = 0.78;
      ctx.beginPath();
      for (let i = 0; i < SAMPLES; i++) {
        const j = (row * SAMPLES + i) * 3;
        const x = before[j] * (1 - k) + after[j] * k + shiftX;
        const y = before[j + 1] * (1 - k) + after[j + 1] * k + shiftY;
        const z = before[j + 2] * (1 - k) + after[j + 2] * k;
        const depth = z * cos + x * sin;
        const scale = unit / (1 - depth * 0.13);
        const px = (x * cos - z * sin) * scale;
        const py =
          (y +
            0.09 * depth * Math.cos(time) +
            0.032 * Math.sin(time * 1.8 + i * 0.11 + row * 0.31)) *
          scale;
        if (!i) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        const emphasis = Math.max(0, 1 - Math.abs(i / (SAMPLES - 1) - pulse) * 12);
        const d = (1.35 + 1.35 * emphasis + 0.38 * depth) * Math.min(1.35, unit / 100 + 0.25);
        ctx.globalAlpha = Math.min(1, 0.6 + 0.27 * depth + emphasis * 0.42);
        ctx.fillRect(px - d / 2, py - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
      ctx.stroke();
    }
    ctx.restore();
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - previous < 32) return;
    const delta = Math.min(65, now - previous);
    previous = now;
    time += delta * 0.001;
    position += (target - position) * (1 - Math.exp(-delta / 155));
    if (Math.abs(position - target) < 0.001) position = target;
    render();
  };
  const play = () => {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (paused) {
      position = target;
      time = 0;
      render();
    } else {
      frame = requestAnimationFrame(tick);
    }
  };
  const resize = new ResizeObserver(([entry]) => {
    w = entry.contentRect.width;
    h = entry.contentRect.height;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    play();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  resize.observe(canvas);
  observer.observe(canvas);

  document.addEventListener('visibilitychange', play);
  return {
    move(index: number) {
      target = Math.min(paths.length - 1, Math.max(0, index));
      if (paused) play();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();

      document.removeEventListener('visibilitychange', play);
    },
  };
}
