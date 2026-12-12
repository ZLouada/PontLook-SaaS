'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from './TrackedLink';
import styles from './HowPontLookHelps.module.css';

type SolutionCopy = Dictionary['solution'];

interface HowPontLookHelpsProps {
  copy: SolutionCopy;
  isAr: boolean;
  lang: string;
}

const TAB_WIDTHS = [38, 62, 44, 70, 36, 58, 48];
const SEARCH_ROWS = [
  [70, 48, '?'],
  [56, 70, '…'],
  [82, 40, '?'],
  [60, 64, '…'],
  [74, 52, '?'],
  [50, 78, '…'],
  [66, 46, '?'],
] as const;

function CheckMark() {
  return (
    <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function TileIcon({ index }: { index: number }) {
  const paths = [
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

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[index]}
    </svg>
  );
}

function opacity(value: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (value - start) / (end - start)));
}

export default function HowPontLookHelps({ copy, isAr, lang }: HowPontLookHelpsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);
  const [sliderValue, setSliderValue] = useState(50);

  useEffect(() => {
    const section = sectionRef.current;
    const comparison = comparisonRef.current;
    if (!section || !comparison) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = Array.from(section.querySelectorAll<HTMLElement>(`.${styles.reveal}`));
    let animationFrame = 0;

    if (!reduceMotion && 'IntersectionObserver' in window) {
      reveals.forEach((element) => element.classList.add(styles.revealPending));
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add(styles.revealVisible);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      reveals.forEach((element) => revealObserver.observe(element));

      const compareObserver = new IntersectionObserver(
        (entries, observer) => {
          if (!entries[0]?.isIntersecting || playedRef.current) return;
          playedRef.current = true;
          observer.disconnect();

          const startTime = performance.now();
          const stops = [
            [0, 50],
            [700, 14],
            [1500, 86],
            [2300, 50],
          ] as const;

          const animate = (now: number) => {
            const elapsed = now - startTime;
            let stopIndex = 0;
            while (stopIndex < stops.length - 2 && elapsed > stops[stopIndex + 1][0]) {
              stopIndex += 1;
            }

            const [fromTime, fromValue] = stops[stopIndex];
            const [toTime, toValue] = stops[stopIndex + 1];
            const progress = Math.min(1, Math.max(0, (elapsed - fromTime) / (toTime - fromTime)));
            const eased = progress < 0.5
              ? 2 * progress * progress
              : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            setSliderValue(fromValue + (toValue - fromValue) * eased);
            if (elapsed < stops[3][0]) animationFrame = requestAnimationFrame(animate);
          };

          animationFrame = requestAnimationFrame(animate);
        },
        { threshold: 0.6 },
      );
      compareObserver.observe(comparison);

      return () => {
        revealObserver.disconnect();
        compareObserver.disconnect();
        cancelAnimationFrame(animationFrame);
      };
    }

    playedRef.current = reduceMotion;
  }, []);

  const onSliderChange = (value: number) => {
    playedRef.current = true;
    setSliderValue(value);
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-nav-theme="dark"
      dir={isAr ? 'rtl' : 'ltr'}
      aria-labelledby="how-pontlook-helps-heading"
    >
      <div className={styles.wrap}>
        <div className={`${styles.top} ${styles.reveal}`}>
          <div>
            <div className={styles.eyebrow}>{copy.eyebrow}</div>
            <h2 className={styles.heading} id="how-pontlook-helps-heading">
              {copy.headingLead}{' '}
              <span>{copy.headingAccent}</span>
            </h2>
          </div>
          <p className={styles.intro}>{copy.subheading}</p>
        </div>

        <div className={`${styles.comparison} ${styles.reveal}`} ref={comparisonRef}>
          <div className={`${styles.side} ${styles.searchSide}`}>
            <div className={styles.tabs} aria-hidden="true">
              {TAB_WIDTHS.map((width, index) => (
                <i key={index} style={{ width }} />
              ))}
            </div>
            <div aria-hidden="true">
              {SEARCH_ROWS.map(([firstWidth, secondWidth, marker], index) => (
                <div className={styles.searchRow} key={index}>
                  <u />
                  <div className={styles.searchLines}>
                    <s style={{ width: `${firstWidth}%` }} />
                    <s style={{ width: `${secondWidth}%` }} />
                  </div>
                  <em>{marker}</em>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`${styles.side} ${styles.pontlookSide}`}
            style={{ clipPath: `inset(0 0 0 ${sliderValue}%)` }}
          >
            <div className={styles.tidy}>
              <div className={styles.brief}>
                <h3>{copy.comparison.briefTitle}</h3>
                {copy.comparison.briefFields.map((field) => (
                  <div key={field}>
                    <span>{field}</span>
                    <span>{copy.comparison.defined}</span>
                  </div>
                ))}
              </div>

              <div className={styles.introductions}>
                <small>{copy.comparison.curated}</small>
                {[0, 1, 2].map((item) => (
                  <div className={styles.introductionRow} key={item}>
                    <b><CheckMark /></b>
                    <div className={styles.introductionLines}>
                      <s />
                      <s />
                    </div>
                    <em>{copy.comparison.reviewed}</em>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`${styles.label} ${styles.labelLeft}`} style={{ opacity: opacity(sliderValue, 16, 30) }}>
            {copy.comparison.searchingAlone}
          </div>
          <div className={`${styles.label} ${styles.labelRight}`} style={{ opacity: opacity(sliderValue, 84, 70) }}>
            {copy.comparison.withPontLook}
          </div>

          <div className={styles.handle} style={{ left: `${sliderValue}%` }} aria-hidden="true">
            <span />
          </div>

          <div className={styles.captions} aria-hidden="true">
            <span style={{ opacity: opacity(sliderValue, 16, 30) }}>
              {copy.comparison.searchingCaption}
            </span>
            <b style={{ opacity: opacity(sliderValue, 84, 70) }}>
              {copy.comparison.pontlookCaption}
            </b>
          </div>

          <input
            className={styles.range}
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            aria-label={copy.comparison.sliderLabel}
            onChange={(event) => onSliderChange(Number(event.currentTarget.value))}
          />
        </div>

        <div className={styles.tiles}>
          {copy.items.map((item, index) => (
            <article className={`${styles.tile} ${styles.reveal}`} key={item.title}>
              <div className={styles.icon}>
                <TileIcon index={index} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>

        <div className={`${styles.footer} ${styles.reveal}`}>
          <span>{copy.footerNote}</span>
          <TrackedLink
            href={`/${lang}/find-training#request-form`}
            locale={lang}
            label={copy.cta}
            section="how_pontlook_helps"
            className={styles.cta}
          >
            {copy.cta}<span aria-hidden="true">→</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
