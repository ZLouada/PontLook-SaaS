'use client';

import { useEffect } from 'react';
import s from './WhoRedesign.module.css';

/**
 * Adds the reduced-motion-safe reveal class to matching children. The page is
 * visible by default, so it only arms the hidden state once JS is running.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-who-page]');
    if (!root) return;

    const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-rv]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    root.classList.add(s.revealReady);

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.setAttribute('data-rv-on', ''));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-rv-on', '');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      root.classList.remove(s.revealReady);
    };
  }, []);

  return null;
}
