'use client';

import React, { useRef, useEffect } from 'react';
import { spring } from './spring';

export interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  activeDistance?: number;
  disabled?: boolean;
}

/**
 * Wraps an element with a magnetic hover attraction effect.
 * On touch/coarse-pointer devices, renders a plain div with zero springs —
 * the springs were still computing in the background even when the early
 * return path was taken, because hooks can't be conditional.
 */
export default function Magnetic({
  children,
  className = '',
  strength = 0.35,
  activeDistance = 60,
  disabled = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || disabled) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const x = spring(350, 25, 0.5, value => node.style.setProperty('--pull-x', `${value}px`));
    const y = spring(350, 25, 0.5, value => node.style.setProperty('--pull-y', `${value}px`));
    const reset = () => {
      x.to(0);
      y.to(0);
    };
    const move = (event: MouseEvent) => {
      if (!fine.matches) return;
      const rect = node.getBoundingClientRect();
      const dx = event.clientX - rect.left - rect.width / 2;
      const dy = event.clientY - rect.top - rect.height / 2;
      if (Math.hypot(dx, dy) >= rect.width / 2 + activeDistance) return reset();
      x.to(dx * strength);
      y.to(dy * strength);
    };
    node.addEventListener('mousemove', move);
    node.addEventListener('mouseleave', reset);
    return () => {
      node.removeEventListener('mousemove', move);
      node.removeEventListener('mouseleave', reset);
      x.stop();
      y.stop();
      node.style.removeProperty('--pull-x');
      node.style.removeProperty('--pull-y');
    };
  }, [strength, activeDistance, disabled]);

  return (
    <div ref={ref} className={className} style={{ translate: 'var(--pull-x, 0px) var(--pull-y, 0px)' }}>
      {children}
    </div>
  );
}
