import { EARTH_LAND_DATA } from '../earthLandData';

const DEG = Math.PI / 180;
const LAND_WIDTH = 720;
const LAND_HEIGHT = 360;

const CITIES: ReadonlyArray<readonly [string, number, number, number]> = [
  ['Riyadh', 24.7, 46.7, 1],
  ['Jeddah', 21.5, 39.2, 1],
  ['Dubai', 25.2, 55.3, 1],
  ['Doha', 25.3, 51.5, 0],
  ['Kuwait City', 29.4, 48, 0],
  ['Muscat', 23.6, 58.4, 0],
];

export async function createGlobe(canvas: OffscreenCanvas | HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !('setTransform' in ctx)) return;

  let width = 0;
  let height = 0;
  let radius = 0;
  let centerX = 0;
  let centerY = 0;

  let xPoints = new Float32Array(0);
  let yPoints = new Float32Array(0);
  let zPoints = new Float32Array(0);
  let pointCount = 0;

  const projectCity = (lat: number, lon: number, l0: number): [number, number, number] => {
    const k = Math.cos(lat);
    const x = k * Math.sin(lon - l0);
    const y = Math.sin(lat);
    const z = k * Math.cos(lon - l0);
    return [x, y * 0.96 - z * 0.28, 0.28 * y + z * 0.96];
  };

  const buildPoints = (mask: Uint8Array) => {
    const xs: number[] = [];
    const ys: number[] = [];
    const zs: number[] = [];
    const step = 1.38;

    for (let lat = -86; lat <= 86; lat += step) {
      const n = Math.round((360 * Math.cos(lat * DEG)) / step);
      for (let j = 0; j < n; j++) {
        const lon = -180 + ((j + 0.5) * 360) / n;
        const col = Math.min(LAND_WIDTH - 1, Math.floor((lon + 180) * 2));
        const row = Math.min(LAND_HEIGHT - 1, Math.floor((90 - lat) * 2));
        const k = row * LAND_WIDTH + col;

        if ((mask[k >> 3] >> (7 - (k & 7))) & 1) {
          const a = lat * DEG;
          const o = lon * DEG;
          xs.push(Math.cos(a) * Math.sin(o));
          ys.push(Math.sin(a));
          zs.push(Math.cos(a) * Math.cos(o));
        }
      }
    }

    xPoints = Float32Array.from(xs);
    yPoints = Float32Array.from(ys);
    zPoints = Float32Array.from(zs);
    pointCount = xs.length;
  };

  const size = (nextWidth: number, dpr: number) => {
    // Resizing clears the backing store, even when the dimensions are unchanged.
    if (width === nextWidth && canvas.width === Math.floor(nextWidth * dpr)) return;
    width = nextWidth;
    radius = width * 0.375;
    height = width;
    centerX = width / 2;
    centerY = height / 2;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = (t: number) => {
    if (!width || !height) return;

    const l0 = (50 + 11 * Math.sin(t / 6000)) * DEG;
    const cosL = Math.cos(l0);
    const sinL = Math.sin(l0);

    ctx.clearRect(0, 0, width, height);

    // Draw the far half first so the planet occludes the orbital path.
    const orbit = (start: number) => {
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, width * 0.506, width * 0.135, -0.47, start, start + Math.PI);
      ctx.strokeStyle = start ? 'rgba(255,106,26,.45)' : 'rgba(255,132,64,.86)';
      ctx.lineWidth = 1;
      ctx.stroke();
      const phase = (t / 4200 + 0.62) % (2 * Math.PI);
      if (phase >= start && phase < start + Math.PI) {
        const x = width * 0.506 * Math.cos(phase);
        const y = width * 0.135 * Math.sin(phase);
        ctx.beginPath();
        ctx.arc(
          centerX + x * Math.cos(0.47) + y * Math.sin(0.47),
          centerY - x * Math.sin(0.47) + y * Math.cos(0.47),
          3,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = '#ff8c44';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff6a1a';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };
    orbit(Math.PI);
    const glow = ctx.createRadialGradient(
      centerX,
      centerY - radius * 0.9,
      radius * 0.05,
      centerX,
      centerY,
      radius
    );
    glow.addColorStop(0, '#393735');
    glow.addColorStop(0.45, '#181818');
    glow.addColorStop(1, '#000');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Project the graticule with the same tilt and rotation as the land.
    ctx.beginPath();
    const trace = (fixed: number, meridian: boolean) => {
      let visible = false;
      const limit = meridian ? 90 : 180;
      for (let angle = -limit; angle <= limit; angle += 3) {
        const [x, y, depth] = projectCity(
          (meridian ? angle : fixed) * DEG,
          (meridian ? fixed : angle) * DEG,
          l0
        );
        if (depth > 0) {
          if (visible) ctx.lineTo(centerX + x * radius, centerY - y * radius);
          else ctx.moveTo(centerX + x * radius, centerY - y * radius);
        }
        visible = depth > 0;
      }
    };
    for (let lon = -180; lon < 180; lon += 20) trace(lon, true);
    for (let lat = -80; lat <= 80; lat += 20) trace(lat, false);
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = 'rgba(255,255,255,.105)';
    ctx.stroke();

    const dot = Math.max(1.1, radius * 0.008);
    ctx.fillStyle = '#fff';
    for (let i = 0; i < pointCount; i++) {
      const x = xPoints[i] * cosL - zPoints[i] * sinL;
      const z = zPoints[i] * cosL + xPoints[i] * sinL;
      const y = yPoints[i] * 0.96 - z * 0.28;
      const depth = 0.28 * yPoints[i] + z * 0.96;

      if (depth > 0) {
        ctx.globalAlpha = 0.1 + 0.84 * Math.pow(depth, 0.68) * (0.72 + 0.28 * y);
        ctx.fillRect(centerX + x * radius, centerY - y * radius, dot, dot);
      }
    }
    ctx.globalAlpha = 1;

    const rim = ctx.createLinearGradient(0, centerY - radius, 0, centerY + radius);
    rim.addColorStop(0, 'rgba(255,255,255,.95)');
    rim.addColorStop(0.48, 'rgba(255,255,255,.14)');
    rim.addColorStop(1, '#ff6a1a');
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = rim;
    ctx.shadowColor = 'rgba(255,140,60,.65)';
    ctx.shadowBlur = 46;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;

    orbit(0);

    const cityPoints = CITIES.map((city) => {
      const p = projectCity(city[1] * DEG, city[2] * DEG, l0);
      return {
        x: centerX + p[0] * radius,
        y: centerY - p[1] * radius,
        depth: p[2],
        label: city[0],
        showLabel: city[3],
      };
    });

    ctx.strokeStyle = 'rgba(255,106,26,.55)';
    ctx.lineWidth = 1;
    [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
    ].forEach(([a, b]) => {
      const from = cityPoints[a];
      const to = cityPoints[b];
      if (from.depth > 0 && to.depth > 0) {
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        const lift = Math.hypot(to.x - from.x, to.y - from.y) * 0.6;
        ctx.quadraticCurveTo((from.x + to.x) / 2, (from.y + to.y) / 2 - lift, to.x, to.y);
        ctx.stroke();
      }
    });

    cityPoints.forEach((city, index) => {
      if (city.depth <= 0) return;

      const pulse = (t / 1400 + index * 0.3) % 1;

      ctx.fillStyle = '#FF6A1A';
      ctx.beginPath();
      ctx.arc(city.x, city.y, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255,106,26,${0.75 * (1 - pulse)})`;
      ctx.beginPath();
      ctx.arc(city.x, city.y, 3 + pulse * 10, 0, Math.PI * 2);
      ctx.stroke();

      if (city.showLabel) {
        ctx.fillStyle = 'rgba(255,255,255,.85)';
        ctx.font = '500 12px Inter, system-ui, sans-serif';
        ctx.textAlign = index === 1 ? 'right' : 'left';
        const dx = index === 1 ? -10 : 10;
        const dy = index === 0 ? 28 : -13;
        ctx.strokeStyle = '#101010';
        ctx.lineWidth = 3;
        ctx.strokeText(city.label, city.x + dx, city.y + dy);
        ctx.fillText(city.label, city.x + dx, city.y + dy);
      }
    });
  };

  if (typeof DecompressionStream !== 'undefined') {
    const bytes = Uint8Array.from(atob(EARTH_LAND_DATA), (ch) => ch.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
    buildPoints(new Uint8Array(await new Response(stream).arrayBuffer()));
  }

  return { size, draw };
}
