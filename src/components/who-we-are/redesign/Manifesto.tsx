'use client';

import { useEffect, useRef } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './WhoRedesign.module.css';
import { WordReveal } from './shared';

type WhyCopy = Dictionary['pages']['whoWeAre']['why'];

interface ManifestoProps {
  copy: WhyCopy;
}

export default function WhoRedesignManifesto({ copy }: ManifestoProps) {
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const words = copy.body.split(/\s+/).filter(Boolean);
  const markIndex = copy.note.indexOf('PontLook');
  const quoteLead = markIndex > 0 ? copy.note.slice(0, markIndex) : '';
  const quoteMark = markIndex > 0 ? copy.note.slice(markIndex) : copy.note;

  useEffect(() => {
    const body = bodyRef.current;
    const path = pathRef.current;
    if (!body || !path) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spans = Array.from(body.querySelectorAll<HTMLElement>('[data-word]'));
    let frame = 0;

    if (reducedMotion) {
      spans.forEach((span) => span.classList.add(s.lit));
    }

    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    const wave = (progress: number) => {
      let d = '';
      for (let x = 0; x <= 600; x += 8) {
        const y =
          40 +
          (1 - progress) * (Math.sin(x * 0.045 + x * x * 0.00018) * 26 + Math.sin(x * 0.14) * 11);
        d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
      }
      path.setAttribute('d', d);
    };

    const update = () => {
      frame = 0;

      const rect = body.getBoundingClientRect();
      const progress = clamp(
        (window.innerHeight * 0.8 - rect.top) / (rect.height + window.innerHeight * 0.25),
        0,
        1
      );

      if (!reducedMotion) {
        const lit = Math.round(progress * spans.length);
        spans.forEach((span, index) => span.classList.toggle(s.lit, index < lit));
      }

      const waveRect = path.ownerSVGElement?.getBoundingClientRect();
      if (waveRect) {
        const waveProgress = clamp(
          (window.innerHeight * 0.95 - waveRect.top) / (window.innerHeight * 0.5),
          0,
          1
        );
        wave(waveProgress);
      }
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
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={`${s.head} ${s.rv}`} data-rv>
          <div className={s.mono}>{copy.eyebrow}</div>
          <h2 className={s.h2} aria-label={copy.heading}>
            <WordReveal text={copy.heading} />
          </h2>
        </div>

        <p className={s.mtx} ref={bodyRef} aria-label={copy.body}>
          {words.map((word, index) => (
            <span key={`${word}-${index}`} data-word className={s.mw}>
              {word}{' '}
            </span>
          ))}
        </p>

        <p className={`${s.pq} ${s.rv}`} data-rv>
          {quoteLead}
          <span>{quoteMark}</span>
        </p>

        <svg className={s.fr} viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true">
          <path
            ref={pathRef}
            fill="none"
            stroke="#FF6A1A"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </section>
  );
}
