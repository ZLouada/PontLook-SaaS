'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

type SolutionCopy = Dictionary['solution'];

const TABS = [38, 62, 44, 70, 36];
const ROWS: Array<[number, number, string]> = [
  [70, 48, '?'],
  [56, 70, ''],
  [82, 40, '?'],
  [60, 64, ''],
  [74, 52, '?'],
  [50, 78, ''],
  [66, 46, '?'],
];

const TILE_ICONS = [
  <>
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v4h4M10 12h5M10 16h5" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
  <>
    <circle cx="9" cy="12" r="5.5" />
    <circle cx="15" cy="12" r="5.5" />
  </>,
  <>
    <circle cx="12" cy="12" r="9" />
    <ellipse cx="12" cy="12" rx="2.6" ry="4.2" />
  </>,
];

function Arrow() {
  return (
    <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Check() {
  return (
    <svg className={s.ck} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));

interface SolutionProps {
  copy: SolutionCopy;
  lang: string;
  isAr: boolean;
}

export default function RedesignSolution({ copy, lang, isAr }: SolutionProps) {
  const [value, setValue] = useState(50);
  const cmpRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    const node = cmpRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      playedRef.current = true;
      return;
    }

    const io = new IntersectionObserver(
      (entries, observer) => {
        if (!entries[0].isIntersecting || playedRef.current) return;
        playedRef.current = true;
        observer.disconnect();

        const steps: Array<[number, number]> = [
          [0, 50],
          [700, 14],
          [1500, 86],
          [2300, 50],
        ];
        const start = performance.now();

        const tick = (now: number) => {
          const t = now - start;
          let i = 0;
          while (i < steps.length - 2 && t > steps[i + 1][0]) i++;
          const a = steps[i];
          const b = steps[i + 1];
          const k = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0])));
          const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          setValue(a[1] + (b[1] - a[1]) * eased);
          if (t < steps[3][0]) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, []);

  const leftOpacity = clamp((value - 16) / 14);
  const rightOpacity = clamp((84 - value) / 14);
  const rtl = isAr;

  return (
    <section className={`${s.section} ${s.solution}`}>
      <div className={s.wrap}>
        <div className={s.top}>
          <div>
            <div className={s.mono}>{copy.eyebrow}</div>
            <h2 className={s.h2}>
              {copy.headingLead}
              {copy.headingAccent ? <span className={s.o}> {copy.headingAccent}</span> : null}
            </h2>
          </div>
          <p className={s.leadText} style={{ maxWidth: '26em', margin: 0 }}>
            {copy.subheading}
          </p>
        </div>

        <div className={s.cmp} ref={cmpRef}>
          <div className={s.sd}>
            <div className={s.tabs}>
              {TABS.map((width, i) => (
                <i key={i} style={{ width }} />
              ))}
            </div>
            <div>
              {ROWS.map(([w1, w2, mark], i) => (
                <div key={i} className={s.rw}>
                  <u />
                  <div style={{ flex: 1 }}>
                    <s style={{ width: `${w1}%` }} />
                    <s style={{ width: `${w2}%` }} />
                  </div>
                  <em>{mark}</em>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`${s.sd} ${s.sdB}`}
            style={{
              clipPath: rtl ? `inset(0 ${value}% 0 0)` : `inset(0 0 0 ${value}%)`,
            }}
          >
            <div className={s.tid}>
              <div className={s.bf}>
                <h3>{copy.comparison.briefTitle}</h3>
                {copy.comparison.briefFields.map((field) => (
                  <div key={field} className={s.bfRow}>
                    <span>{field}</span>
                    <span>{copy.comparison.defined}</span>
                  </div>
                ))}
              </div>
              <div className={s.in2}>
                <small>{copy.comparison.curated}</small>
                {[0, 1, 2].map((i) => (
                  <div key={i} className={s.ir}>
                    <b className={s.irB}>
                      <Check />
                    </b>
                    <div>
                      <s />
                      <s />
                    </div>
                    <em>{copy.comparison.reviewed}</em>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`${s.lab} ${s.labL}`} style={{ opacity: leftOpacity }}>
            {copy.comparison.searchingAlone}
          </div>
          <div className={`${s.lab} ${s.labR}`} style={{ opacity: rightOpacity }}>
            {copy.comparison.withPontLook}
          </div>

          <div className={s.ccap}>
            <span style={{ opacity: leftOpacity }}>{copy.comparison.searchingCaption}</span>
            <b style={{ opacity: rightOpacity }}>{copy.comparison.pontlookCaption}</b>
          </div>

          <div className={s.hd} style={{ insetInlineStart: `${value}%` }}>
            <span />
          </div>

          <input
            className={s.rg}
            type="range"
            min={0}
            max={100}
            value={value}
            aria-label={copy.comparison.sliderLabel}
            onChange={(e) => {
              playedRef.current = true;
              setValue(Number(e.target.value));
            }}
          />
        </div>

        <div className={s.tl4}>
          {copy.items.map((item, i) => (
            <div key={item.title} className={s.tile}>
              <div className={s.ic}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {TILE_ICONS[i % TILE_ICONS.length]}
                </svg>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className={s.tft}>
          <span>
            <b>{copy.footerNote}</b>
          </span>
          <Link href={`/${lang}/find-training#request-form`} className={`${s.btn} ${s.btnK}`}>
            {copy.cta} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
