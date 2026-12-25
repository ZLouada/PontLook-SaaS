import { EARTH_LAND_DATA } from '@/components/home/earthLandData';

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
    const step = 1.19;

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

  const draw = (t: number, aim = 0) => {
    if (!width || !height) return;

    const l0 = (49 + 13 * Math.sin(t / 5400) + 22 * aim) * DEG;
    const cosL = Math.cos(l0);
    const sinL = Math.sin(l0);

    ctx.clearRect(0, 0, width, height);

    const tau = Math.PI * 2;
    const spark = (x: number, y: number, r: number) => {
      const light = ctx.createRadialGradient(x, y, 0, x, y, r);
      light.addColorStop(0, '#fff7da');
      light.addColorStop(0.16, '#ff7f29');
      light.addColorStop(0.35, '#ff6a1a77');
      light.addColorStop(1, '#ff6a1a00');
      ctx.fillStyle = light;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    // Far halves pass behind the land. The visible streak is drawn in the
    // ellipse's own coordinate system so its tip stays on the moving track.
    const orbit = (start: number, index: number) => {
      const major = width * (index ? 0.47 : 0.492);
      const minor = width * (index ? 0.122 : 0.161);
      const phase = (t / (index ? 2950 : 2200) + (index ? 2.65 : 0.8)) % tau;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate((index ? 0.31 : -0.46) + 0.06 * Math.sin(t / 4600));
      ctx.beginPath();
      ctx.ellipse(0, 0, major, minor, 0, start, start + Math.PI);
      ctx.strokeStyle = index ? '#ffd8ba42' : '#ff7a327d';
      ctx.lineWidth = 0.95;
      ctx.stroke();
      if (phase >= start && phase < start + Math.PI) {
        for (let j = 0; j < 23; j++) {
          const angle = phase - 0.025 * j;
          if (angle < start) break;
          ctx.beginPath();
          ctx.ellipse(0, 0, major, minor, 0, Math.max(start, angle - 0.026), angle);
          ctx.strokeStyle = 'rgba(255,152,81,' + (1 - j / 23) + ')';
          ctx.lineWidth = 2.25 - j * 0.07;
          ctx.stroke();
        }
        spark(major * Math.cos(phase), minor * Math.sin(phase), width * 0.023);
      }
      ctx.restore();
    };
    orbit(Math.PI, 0);
    orbit(Math.PI, 1);

    // Directional light across the limb, with a dark lower hemisphere.
    const glow = ctx.createRadialGradient(
      centerX - radius * 0.44,
      centerY - radius * 0.81,
      radius * 0.05,
      centerX,
      centerY,
      radius
    );
    glow.addColorStop(0, '#4d3b32');
    glow.addColorStop(0.45, '#141414');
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

    const dot = Math.max(0.88, radius * 0.0075);
    const continents = ctx.createLinearGradient(
      centerX,
      centerY - radius,
      centerX + radius * 0.46,
      centerY + radius
    );
    continents.addColorStop(0, '#fff2e4');
    continents.addColorStop(0.53, '#ebe8e4');
    continents.addColorStop(0.95, '#e87430');
    ctx.fillStyle = continents;
    for (let i = 0; i < pointCount; i++) {
      const x = xPoints[i] * cosL - zPoints[i] * sinL;
      const z = zPoints[i] * cosL + xPoints[i] * sinL;
      const y = yPoints[i] * 0.96 - z * 0.28;
      const depth = 0.28 * yPoints[i] + z * 0.96;

      if (depth > 0) {
        ctx.globalAlpha = 0.09 + 0.86 * Math.sqrt(depth) * (0.73 + 0.27 * y);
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

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();
    const limb = ctx.createRadialGradient(
      centerX,
      centerY,
      radius * 0.85,
      centerX,
      centerY,
      radius * 1.07
    );
    limb.addColorStop(0, '#ff6a1a00');
    limb.addColorStop(0.6, '#ff6a1a0e');
    limb.addColorStop(0.68, '#ffae6b55');
    limb.addColorStop(0.75, '#ff6a1a22');
    limb.addColorStop(1, '#ff6a1a00');
    ctx.fillStyle = limb;
    ctx.fillRect(0, 0, width, height);
    orbit(0, 1);
    orbit(0, 0);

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
        const u = (t / 2100 + b * 0.37) % 1;
        spark(
          from.x + (to.x - from.x) * u,
          from.y + (to.y - from.y) * u - 2 * lift * u * (1 - u),
          5
        );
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
        // Offset callouts from the dense cluster of Gulf cities.
        const side = index === 1 ? -1 : 1;
        const vertical = index === 0 ? 1 : -1;
        const reach = Math.min(72, radius * 0.28);
        const endX = city.x + side * reach;
        const endY = city.y + vertical * reach * 1.13;
        ctx.beginPath();
        ctx.moveTo(city.x, city.y);
        ctx.lineTo(city.x + side * reach * 0.74, endY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = '#ffaa6acc';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font =
          '600 ' + Math.max(10, Math.min(14, width * 0.021)) + 'px Inter, system-ui, sans-serif';
        ctx.textAlign = side === 1 ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#141414';
        ctx.lineWidth = 3;
        ctx.strokeText(city.label, endX + side * 5, endY);
        ctx.fillText(city.label, endX + side * 5, endY);
        ctx.lineWidth = 1;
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
