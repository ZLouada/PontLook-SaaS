// Only measure an animation while its section is on screen or approaching it.
// Observe the section itself so querying children won't force skipped layout.
export function observeScroll(section: HTMLElement, update: () => void) {
  let frame = 0;
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  const stop = () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      stop();
      return;
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
  }, { rootMargin: '400px 0px' });
  observer.observe(section);
  return () => {
    observer.disconnect();
    stop();
  };
}
