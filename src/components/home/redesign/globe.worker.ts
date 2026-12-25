import { createGlobe } from './globe';

let globe: Awaited<ReturnType<typeof createGlobe>>;
let width = 0;
let dpr = 1;
let playing = false;
let aim = 0;
let angle = 0;
let elapsed = 0;
let last = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function render() {
  clearTimeout(timer);
  if (!globe || !width) return;
  const now = performance.now();
  if (playing) {
    const dt = Math.min(70, now - last);
    elapsed += dt;
    angle += (aim - angle) * (1 - Math.exp(-dt / 320));
  }
  last = now;
  globe.draw(elapsed, angle);
  if (playing) timer = setTimeout(render, 1000 / 30);
}

self.onmessage = async ({ data }) => {
  if (typeof data.aim === 'number') {
    aim = data.aim;
    return;
  }
  if (data.canvas) {
    globe = await createGlobe(data.canvas);
  } else {
    width = data.width;
    dpr = data.dpr;
    playing = data.playing;
  }
  if (width) globe?.size(width, dpr);
  render();
};
