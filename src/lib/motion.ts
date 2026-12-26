import type { Variants } from 'framer-motion';

export const ease = { out: [0.22, 1, 0.36, 1] } as const;
export const dur = { slow: 0.55, slower: 0.8 } as const;

/** Shared viewport config so reveals trigger at a consistent scroll depth. */
export const viewportOnce = { once: true, margin: '-60px' } as const;

/** Word-by-word masked rise, used by TextReveal. */
export const wordContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

export const wordItem: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: dur.slower, ease: ease.out } },
};
