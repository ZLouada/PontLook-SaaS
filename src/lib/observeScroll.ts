// Only measure while a section is on screen or approaching it.
export function observeScroll(
  section: HTMLElement,
  update: () => void,
  sticky?: { panel: HTMLElement; measure?: () => void }
) {
  let frame = 0;
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  const measure = () => {
    sticky?.measure?.();
    schedule();
  };
  const resize = sticky && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
  const start = () => {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    if (sticky) {
      resize?.observe(section);
      resize?.observe(sticky.panel);
    }
    measure();
  };
  const stop = () => {
    resize?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);
    cancelAnimationFrame(frame);
    frame = 0;
  };
  if (typeof IntersectionObserver === 'undefined') {
    start();
    return stop;
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) start();
    else stop();
  }, { rootMargin: '400px 0px' });
  observer.observe(section);
  return () => {
    observer.disconnect();
    stop();
  };
}
