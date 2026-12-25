import { createGlobe } from './globe';

type Globe = Awaited<ReturnType<typeof createGlobe>>;
let globe: Globe;
let width = 0;
let dpr = 1;
let playing = false;
let timer: ReturnType<typeof setTimeout> | undefined;

function render() {
  clearTimeout(timer);
  if (!globe || !width) return;
  globe.draw(playing ? performance.now() : 0);
  if (playing) timer = setTimeout(render, 1000 / 30);
}

self.onmessage = async ({ data }) => {
  if (data.canvas) {
    globe = await createGlobe(data.canvas);
  } else {
    width = data.width;
    dpr = data.dpr;
    playing = data.playing;
  }
  globe?.size(width, dpr);
  render();
};
