// Small scalar spring for the always-present header. Integrate in short steps
// so a delayed frame cannot destabilize the motion on a busy phone.
export function spring(stiffness: number, damping: number, mass: number, render: (value: number) => void) {
  let value = 0;
  let target = 0;
  let velocity = 0;
  let last = 0;
  let frame = 0;

  function tick(now: number) {
    let remaining = Math.min((now - last) / 1000, 0.064);
    last = now;
    while (remaining > 0) {
      const dt = Math.min(remaining, 1 / 240);
      velocity += (stiffness * (target - value) - damping * velocity) * dt / mass;
      value += velocity * dt;
      remaining -= dt;
    }
    if (Math.abs(target - value) < 0.0001 && Math.abs(velocity) < 0.001) {
      value = target;
      velocity = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    render(value);
  }

  return {
    to(next: number) {
      target = next;
      if (frame || target === value) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
