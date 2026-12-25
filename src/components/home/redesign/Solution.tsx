'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

interface SolutionProps {
  copy: Dictionary['solution'];
  lang: string;
  isAr: boolean;
}

function Check() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="m3 8 3 3 7-7" />
    </svg>
  );
}

function Comparison({
  comparison: c,
  isAr,
}: {
  comparison: SolutionProps['copy']['comparison'];
  isAr: boolean;
}) {
  const [value, setValue] = useState(100);
  const matched = value >= 50;
  const caseRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const card = caseRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        card.setAttribute('data-entered', '');
        observer.disconnect();
      },
      { threshold: 0.24 }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={caseRef}
      className={s.caseStudy}
      data-matched={matched}
      dir={isAr ? 'rtl' : 'ltr'}
      style={{ '--progress': value / 100 } as CSSProperties}
    >
      <div className={s.caseControls}>
        <button type="button" aria-pressed={!matched} onClick={() => setValue(0)}>
          {c.searchingAlone}
        </button>
        <button type="button" aria-pressed={matched} onClick={() => setValue(100)}>
          {c.withPontLook}
        </button>
      </div>
      <div className={s.desk}>
        <div className={s.windows} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div className={s.windowSheet} key={i}>
              <div>
                <i />
                <i />
                <i />
              </div>
              {[0, 1, 2].map((row) => (
                <span key={row}>
                  <b />?
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={s.folder} aria-hidden={!matched}>
          <div className={s.brief}>
            <h3>{c.briefTitle}</h3>
            {c.briefFields.map((field, index) => (
              <div key={field} style={{ '--tick': 460 + index * 90 + 'ms' } as CSSProperties}>
                {field}
                <span>
                  <Check />
                  {c.defined}
                </span>
              </div>
            ))}
          </div>
          <div className={s.shortlist}>
            <strong>{c.curated}</strong>
            <div>
              {[0, 1, 2].map((i) => (
                <span key={i}>
                  <Check />
                  {c.reviewed}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p>{matched ? c.pontlookCaption : c.searchingCaption}</p>
      <input
        className={s.compareRail}
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={c.sliderLabel}
        aria-valuetext={matched ? c.withPontLook : c.searchingAlone}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    </div>
  );
}

export default function RedesignSolution({ copy, lang, isAr }: SolutionProps) {
  return (
    <section className={s.section + ' ' + s.solution} aria-labelledby="solution-heading">
      <div className={s.wrap + ' ' + s.solutionGrid}>
        <div className={s.solutionIntro}>
          <div className={s.mono}>{copy.eyebrow}</div>
          <h2 id="solution-heading" className={s.h2}>
            {copy.headingLead}
            {copy.headingAccent ? <span className={s.o}> {copy.headingAccent}</span> : null}
          </h2>
          <p className={s.leadText}>{copy.subheading}</p>
        </div>
        <Comparison comparison={copy.comparison} isAr={isAr} />
        <div className={s.benefits}>
          {copy.items.map((item, i) => (
            <div key={item.title} className={s.benefit}>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
          <Link href={`/${lang}/find-training#request-form`} className={s.btn + ' ' + s.btnK}>
            {copy.cta}
            <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <p>{copy.footerNote}</p>
        </div>
      </div>
    </section>
  );
}
