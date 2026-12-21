'use client';
import { useEffect } from 'react';

export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.querySelector('[data-who-page]');
    if (!root || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            target.setAttribute('data-rv', 'in');
            observer.unobserve(target);
          }
        }
      },
      { rootMargin: '0px 0px -4% 0px' }
    );
    root.querySelectorAll('[data-rv]').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return null;
}
