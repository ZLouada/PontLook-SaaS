import { createGlobe } from './globe';

let globe: Awaited<ReturnType<typeof createGlobe>> | undefined;
let state = { width: 0, dpr: 1, playing: false, fps: 30, rotation: 0, arabic: false };
let timer: ReturnType<typeof setTimeout> | undefined;
let elapsed = 0;
let last = 0;

function render() {
  clearTimeout(timer);
  if (!globe || !state.width) return;
  const now = performance.now();
  if (last && state.playing) elapsed += Math.min(100, now - last);
  last = state.playing ? now : 0;
  self.postMessage(globe.draw(elapsed, state.rotation, state.arabic));
  if (state.playing)
    timer = setTimeout(render, Math.max(0, 1000 / state.fps - (performance.now() - now)));
}

self.onmessage = async ({ data }) => {
  if (data.canvas) {
    try {
      globe = await createGlobe(data.canvas);
    } catch {
      self.postMessage('unavailable');
      return;
    }
  } else {
    state = data;
  }
  globe?.size(state.width, state.dpr);
  render();
};
