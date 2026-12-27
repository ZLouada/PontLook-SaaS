// NASA Earth Observatory, Black Marble 2016 (Suomi NPP / VIIRS).
// https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/
const MAP = '/images/home/black-marble-2016.webp';
const DEG = Math.PI / 180;
const VIEW_LAT = 16 * DEG;
const SIN = Math.sin(VIEW_LAT);
const COS = Math.cos(VIEW_LAT);
const CAMERA = 2.8;
const FOCAL = Math.sqrt(CAMERA * CAMERA - 1);
const RADIUS = 0.44;
type Surface = HTMLCanvasElement | OffscreenCanvas;

function context2D(canvas: Surface) {
  const context = canvas.getContext('2d');
  if (!context || !('setTransform' in context)) throw new Error('Canvas 2D unavailable');
  return context;
}

function layer(side: number) {
  const canvas =
    typeof OffscreenCanvas !== 'undefined'
      ? new OffscreenCanvas(side, side)
      : document.createElement('canvas');
  canvas.width = canvas.height = side;
  return canvas;
}

async function loadMap() {
  const blob = await (await fetch(MAP)).blob();
  const image = await createImageBitmap(blob);
  const surface = layer(1);
  surface.width = image.width;
  surface.height = image.height;
  const ctx = context2D(surface);
  ctx.drawImage(image, 0, 0);
  image.close();
  const pixels = ctx.getImageData(0, 0, surface.width, surface.height).data;
  const width = surface.width;
  // Reuse the decoded texture buffer for the graphite terrain and warm lights.
  const colors = new Uint32Array(pixels.buffer);
  surface.width = surface.height = 1;
  for (let i = 0; i < pixels.length; i += 4) {
    const red = pixels[i];
    const blue = pixels[i + 2];
    const terrain = Math.max(0, blue - 12);
    const light = Math.max(0, red - blue * 0.65 + 1);
    const r = Math.min(255, 4 + terrain * 0.78 + light * 5);
    const g = Math.min(255, 7 + terrain * 0.86 + light * 2.05);
    const b = Math.min(255, 12 + terrain * 1.05 + light * 0.68);
    colors[i / 4] = 0xff000000 | (b << 16) | (g << 8) | r;
  }
  return { colors, width };
}

// Ray-sphere intersection at a fixed camera latitude. Cache the inverse
// projection at resize time. Spinning the Earth then only shifts longitude.
function project(map: Awaited<ReturnType<typeof loadMap>>, side: number) {
  const surface = layer(side);
  const ctx = context2D(surface);
  const image = ctx.createImageData(side, side);
  const buffer = new Uint32Array(image.data.buffer);
  const uv = new Uint32Array(buffer.length);
  const fractions = new Uint8Array(buffer.length);
  const spans = new Int32Array(side * 2);
  for (let row = 0; row < side; row++) {
    const y = 1 - ((row + 0.5) * 2) / side;
    const half = (Math.sqrt(1 - y * y) * side) / 2;
    const left = Math.ceil(side / 2 - half - 0.5);
    spans[row * 2] = row * side + left;
    spans[row * 2 + 1] = (row + 1) * side - left;
    for (let col = left; col < side - left; col++) {
      const x = ((col + 0.5) * 2) / side - 1;
      const d = x * x + y * y;
      const z = (CAMERA * d + FOCAL * FOCAL * Math.sqrt(Math.max(0, 1 - d))) / (d + FOCAL * FOCAL);
      const k = (CAMERA - z) / FOCAL;
      const lat = Math.asin(y * k * COS + z * SIN);
      const lon = Math.atan2(x * k, z * COS - y * k * SIN);
      const u = (0.5 + lon / (2 * Math.PI)) * map.width;
      const v = Math.floor((0.25 - lat / (2 * Math.PI)) * map.width);
      uv[row * side + col] = v * map.width + Math.floor(u);
      fractions[row * side + col] = (u % 1) * 256;
    }
  }
  // The 4096-wide texture wraps east/west, including across the date line.
  const mask = map.width - 1;
  let previous = -1;
  return (longitude: number) => {
    const shift = Math.floor(((((longitude / 360) % 1) + 1) % 1) * map.width * 256);
    if (shift !== previous) {
      for (let row = 0; row < side; row++) {
        const end = spans[row * 2 + 1];
        // Interpolate adjacent texels to avoid stepping during slow rotation.
        for (let i = spans[row * 2]; i < end; i++) {
          const sub = shift + fractions[i];
          const rowOffset = uv[i] & ~mask;
          const x = uv[i] + (sub >> 8);
          const a = map.colors[rowOffset + (x & mask)];
          const b = map.colors[rowOffset + ((x + 1) & mask)];
          const t = sub & 255;
          const rb = ((a & 0xff00ff) * (256 - t) + (b & 0xff00ff) * t) >>> 8;
          const g = ((a & 0xff00) * (256 - t) + (b & 0xff00) * t) >>> 8;
          buffer[i] = 0xff000000 | (rb & 0xff00ff) | (g & 0xff00);
        }
      }
      ctx.putImageData(image, 0, 0);
      previous = shift;
    }
    return surface;
  };
}

// Riyadh, Jeddah and Dubai are also labelled in the DOM.
const hubs = [
  [24.71, 46.68],
  [21.49, 39.19],
  [25.2, 55.27],
  [25.29, 51.53],
  [29.38, 47.98],
  [23.59, 58.41],
];
const sources = [
  [51.5, -0.12],
  [19.08, 72.88],
  [1.35, 103.8],
  [30.04, 31.24],
  [-1.29, 36.82],
  [41, 28.97],
];

export async function createGlobe(canvas: Surface) {
  const ctx = context2D(canvas);
  const map = await loadMap();
  let width = 0;
  let surface: ReturnType<typeof project>;
  const size = (next: number, dpr: number) => {
    const pixels = Math.round(next * dpr);
    if (!next || (width === next && canvas.width === pixels)) return;
    width = next;
    canvas.width = canvas.height = pixels;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    surface = project(map, Math.min(1050, Math.round(pixels * RADIUS * 2)));
  };

  const draw = (time: number, rotation = 0, arabic = false) => {
    if (!width) return;
    const longitude = (arabic ? 43 : 52) + rotation + 8 * Math.sin(time / 12000);
    const r = width * RADIUS;
    const center = width / 2;
    ctx.clearRect(0, 0, width, width);
    ctx.save();
    ctx.translate(center, center);
    ctx.drawImage(surface(longitude), -r, -r, 2 * r, 2 * r);

    // Project geographic anchors through the same perspective camera.
    function point(lat: number, lon: number) {
      const a = lat * DEG,
        b = (lon - longitude) * DEG;
      const z = Math.cos(a) * Math.cos(b);
      const depth = Math.sin(a) * SIN + z * COS;
      const scale = (r * FOCAL) / (CAMERA - depth);
      return {
        x: scale * Math.cos(a) * Math.sin(b),
        y: scale * (z * SIN - Math.sin(a) * COS),
        depth,
      };
    }

    const cities = hubs.map(([lat, lon]) => point(lat, lon));
    const glow = (x: number, y: number, radius: number) => {
      const color = ctx.createRadialGradient(x, y, 0, x, y, radius);
      color.addColorStop(0, '#fff6de');
      color.addColorStop(0.12, '#ffbb60');
      color.addColorStop(0.32, '#ff651cb0');
      color.addColorStop(1, '#ff580000');
      ctx.fillStyle = color;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };
    // Quadratic arcs toward the Gulf. The endpoints stay fixed on
    // the surface, with a short travelling highlight on each path.
    function arc(from: ReturnType<typeof point>, to: ReturnType<typeof point>, index: number) {
      if (Math.min(from.depth, to.depth) < 1 / CAMERA) return;
      const dx = to.x - from.x,
        dy = to.y - from.y;
      const bend = index % 2 ? 0.32 : -0.32;
      const cx = from.x + dx * 0.5 + dy * bend,
        cy = from.y + dy * 0.5 - dx * bend;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.quadraticCurveTo(cx, cy, to.x, to.y);
      ctx.strokeStyle = '#ff9c5390';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      const t = (time / (3800 + index * 213) + index * 0.374) % 1;
      const s = 1 - t;
      glow(
        s * s * from.x + 2 * s * t * cx + t * t * to.x,
        s * s * from.y + 2 * s * t * cy + t * t * to.y,
        6,
      );
    }

    sources.forEach(([lat, lon], i) => arc(point(lat, lon), cities[i % 3], i));
    cities.forEach((city, i) => {
      if (city.depth < 1 / CAMERA) return;
      const { x, y } = city;
      const pulse = (time / 2300 + i * 0.16) % 1;
      glow(x, y, i < 3 ? 17 : 9);
      ctx.strokeStyle = 'rgba(255,150,60,' + (1 - pulse) + ')';
      ctx.beginPath();
      ctx.arc(x, y, 4 + 15 * pulse, 0, 2 * Math.PI);
      ctx.stroke();
    });
    const labels: number[] = [];
    if (cities.every((c) => c.depth > 0.73)) {
      const offsets = [
        [0.06, 0.24],
        [-0.16, 0.09],
        [0.15, -0.15],
      ];
      offsets.forEach(([dx, dy], i) => {
        const { x, y } = cities[i];
        const lx = x + dx * r,
          ly = y + dy * r;
        ctx.strokeStyle = '#ffad73aa';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(lx, ly);
        ctx.stroke();
        labels.push(center + lx, center + ly);
      });
    }
    ctx.restore();
    return labels;
  };
  return { size, draw };
}
