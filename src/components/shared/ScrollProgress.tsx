'use client';

import { useEffect, useRef } from 'react';
import { spring } from './spring';

export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const line = ref.current;
    if (!line) return;
    const progress = spring(140, 26, 1, x => {
      line.style.transform = `scaleX(${x})`;
    });
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progress.to(range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0);
    };
    if (window.scrollY) update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      progress.stop();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left rtl:origin-right bg-gradient-to-r from-[#0052FF] to-[#4D7CFF] pointer-events-none"
    />
  );
}
