'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

type ProcessCopy = Dictionary['process'];

const STEP_ICONS = [
  <>
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v4h4M10 12h5M10 16h5" />
  </>,
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>,
  <>
    <path d="M5 12l5 5 9-10" />
    <path d="M4 5h6M4 19h6" />
  </>,
  <>
    <circle cx="9" cy="12" r="5.5" />
    <circle cx="15" cy="12" r="5.5" />
  </>,
];

const EYEBROW = {
  en: 'The process',
  ar: 'العملية',
} as const;

interface ProcessProps {
  copy: ProcessCopy;
  isAr: boolean;
}

export default function RedesignProcess({ copy, isAr }: ProcessProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const trigger = window.innerHeight * 0.62;
      const p = Math.max(0, Math.min(1, (trigger - rect.top) / Math.max(rect.height, 1)));
      setProgress(p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={`${s.section} ${s.soft}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <div className={s.mono}>{isAr ? EYEBROW.ar : EYEBROW.en}</div>
          <h2 className={s.h2}>{copy.heading}</h2>
        </div>

        <div className={s.fsr} ref={wrapRef}>
          <div className={s.fl} style={{ width: `${progress * 84}%` }} />
          {copy.steps.map((step, i) => {
            const active = progress >= (i + 0.35) / 4;
            return (
              <div key={step.title} className={`${s.fst} ${active ? s.fstAct : ''}`}>
                <div className={s.fstNb}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {STEP_ICONS[i % STEP_ICONS.length]}
                  </svg>
                </div>
                <div className={s.fstCd}>
                  <small>{String(i + 1).padStart(2, '0')}</small>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
