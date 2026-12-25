'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { observeScroll } from '@/components/home/redesign/observeScroll';
import { createMatchingField } from './matchingField';
import { useMotionPaused } from './useHomeMotion';
import s from './HomeRedesign.module.css';

interface ProcessProps {
  copy: Dictionary['process'];
  isAr: boolean;
}

export default function RedesignProcess({ copy, isAr }: ProcessProps) {
  const paused = useMotionPaused();
  const track = useRef<HTMLOListElement>(null);
  const artwork = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = track.current;
    const canvas = artwork.current;
    const section = list?.closest('section');
    if (!list || !canvas || !section) return;
    const field = createMatchingField(canvas, paused);
    const steps = Array.from(list.children);
    const stop = observeScroll(section, () => {
      const focus = window.innerHeight * (window.innerWidth <= 900 ? 0.68 : 0.56);
      let current = 0;
      for (const [i, step] of steps.entries()) {
        if (step.getBoundingClientRect().top <= focus) current = i;
      }
      setActive(current);
      field?.move(current);
    });
    return () => {
      stop();
      field?.dispose();
    };
  }, [copy.steps.length, paused]);

  return (
    <section
      data-nav-theme="dark"
      className={`${s.section} ${s.process}`}
      aria-labelledby="matching-title"
    >
      <div className={s.wrap}>
        <div className={s.head}>
          <div className={s.mono}>{isAr ? 'العملية' : 'The process'}</div>
          <h2 className={s.h2} id="matching-title">
            {copy.heading}
          </h2>
          <div className={s.field} aria-hidden="true">
            <canvas ref={artwork} />
          </div>
        </div>
        <ol className={s.fsr} ref={track}>
          {copy.steps.map((step, i) => (
            <li key={step.title} className={s.fst} data-active={i === active}>
              <span className={s.stepNum} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
