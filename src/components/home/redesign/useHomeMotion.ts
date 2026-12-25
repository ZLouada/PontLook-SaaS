'use client';

import { useSyncExternalStore } from 'react';

const preference = '(prefers-reduced-motion: reduce)';
const event = 'pontlook:home-motion';

// The homepage hydrates section by section, so late mounts read the same
// preference as the hero. Keep this local to the current page.
function getPage() {
  return document.getElementById('hero')?.closest<HTMLElement>('[data-home-styles]');
}

export function toggleMotion() {
  const page = getPage();
  if (!page) return;
  page.toggleAttribute('data-paused');
  window.dispatchEvent(new Event(event));
}

export function subscribeMotion(notify: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener('change', notify);
  window.addEventListener(event, notify);
  return () => {
    query.removeEventListener('change', notify);
    window.removeEventListener(event, notify);
  };
}

export function motionPaused() {
  return window.matchMedia(preference).matches || !!getPage()?.hasAttribute('data-paused');
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribeMotion, motionPaused, () => false);
}
