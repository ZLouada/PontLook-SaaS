'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import styles from './QualityCredibility.module.css';

type VerificationCopy = Dictionary['verification'];

interface QualityCredibilityProps {
  copy: VerificationCopy;
  isAr: boolean;
}

function CheckMark() {
  return (
    <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export default function QualityCredibility({ copy, isAr }: QualityCredibilityProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scanRef = useRef<HTMLSpanElement>(null);
  const segRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const timersRef = useRef<number[]>([]);
  const playedRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>(copy.items.map(() => false));
  const [reviewed, setReviewed] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [decision, setDecision] = useState<0 | 1>(1);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const finishAll = useCallback(() => {
    setChecked(copy.items.map(() => true));
    setReviewed(true);
    setScanning(false);
    setActiveItem(null);
    setHighlightedRow(null);
  }, [copy.items]);

  const moveScan = useCallback((index: number) => {
    const scan = scanRef.current;
    const row = rowRefs.current[index];
    if (!scan || !row) return;
    scan.style.height = `${row.offsetHeight}px`;
    scan.style.transform = `translateY(${row.offsetTop}px)`;
  }, []);

  const runReview = useCallback(() => {
    clearTimers();
    if (reducedMotionRef.current) {
      finishAll();
      return;
    }
    setChecked(copy.items.map(() => false));
    setReviewed(false);
    setScanning(false);
    setActiveItem(null);
    setHighlightedRow(null);

    copy.items.forEach((_, index) => {
      const start = 500 + index * 1250;
      timersRef.current.push(
        window.setTimeout(() => {
          setScanning(true);
          setActiveItem(index);
          setHighlightedRow(index);
          moveScan(index);
        }, start),
      );
      timersRef.current.push(
        window.setTimeout(() => {
          setHighlightedRow(null);
          setChecked((prev) => prev.map((value, i) => (i === index ? true : value)));
        }, start + 750),
      );
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setScanning(false);
        setActiveItem(null);
        setHighlightedRow(null);
        setReviewed(true);
      }, 500 + copy.items.length * 1250),
    );
  }, [clearTimers, copy.items, finishAll, moveScan]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const card = cardRef.current;
    if (!card) return;

    if (reducedMotionRef.current || !('IntersectionObserver' in window)) {
      finishAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0]?.isIntersecting && !playedRef.current) {
          playedRef.current = true;
          obs.disconnect();
          runReview();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(card);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [clearTimers, finishAll, runReview]);

  const positionPill = useCallback(() => {
    const seg = segRef.current;
    const pill = pillRef.current;
    const active = optionRefs.current[decision];
    if (!seg || !pill || !active) return;
    const segRect = seg.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const isRtl = window.getComputedStyle(seg).direction === 'rtl';
    const dist = isRtl ? segRect.right - activeRect.right : activeRect.left - segRect.left;
    pill.style.insetInlineStart = `${dist}px`;
    pill.style.width = `${activeRect.width}px`;
  }, [decision]);

  useLayoutEffect(() => {
    positionPill();
  }, [positionPill, isAr]);

  useEffect(() => {
    positionPill();
    const onResize = () => positionPill();
    window.addEventListener('resize', onResize);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(positionPill);
    }
    // Button widths shift when webfonts swap in, which moves the pill target.
    const seg = segRef.current;
    const resizeObserver =
      seg && 'ResizeObserver' in window ? new ResizeObserver(() => positionPill()) : null;
    if (seg && resizeObserver) resizeObserver.observe(seg);
    return () => {
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
    };
  }, [positionPill]);

  const handleItemEnter = (index: number) => {
    clearTimers();
    setChecked(copy.items.map(() => true));
    setReviewed(true);
    setScanning(false);
    setActiveItem(index);
    setHighlightedRow(index);
  };

  const handleItemLeave = (index: number) => {
    setHighlightedRow((current) => (current === index ? null : current));
    setActiveItem((current) => (current === index ? null : current));
  };

  const words = copy.heading.trim().split(/\s+/);
  const decisionOptions = [
    { label: copy.decisionNotNow, note: copy.noteNotNow },
    { label: copy.decisionRequest, note: copy.noteRequest },
  ] as const;

  return (
    <section
      className={styles.section}
      data-nav-theme="light"
      aria-labelledby="quality-credibility-heading"
    >
      <div className={styles.wrap}>
        <div className={styles.grid}>
          <div>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h2 className={styles.heading} id="quality-credibility-heading" aria-label={copy.heading}>
              {words.map((word, index) => (
                <span className={styles.word} aria-hidden="true" key={`${word}-${index}`}>
                  <i style={{ '--i': index } as CSSProperties}>{word}</i>
                </span>
              ))}
            </h2>
            <p className={styles.sub}>{copy.subheading}</p>
            <ol className={styles.items}>
              {copy.items.map((item, index) => {
                const isActive = activeItem === index;
                const isIdle =
                  activeItem !== null && !isActive;
                return (
                  <li
                    key={item.title}
                    className={`${styles.item} ${isActive ? styles.itemOn : ''} ${
                      isIdle ? styles.itemIdle : ''
                    }`}
                    onMouseEnter={() => handleItemEnter(index)}
                    onMouseLeave={() => handleItemLeave(index)}
                  >
                    <b>{String(index + 1).padStart(2, '0')}</b>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className={styles.review}>
            <div
              className={styles.card}
              ref={cardRef}
              role="img"
              aria-label={copy.cardAriaLabel}
            >
              <div className={styles.cardHead}>
                <span className={styles.avatarSkeleton} aria-hidden="true" />
                <div className={styles.headLines} aria-hidden="true">
                  <s className={styles.headLineStrong} />
                  <s className={styles.headLine} />
                </div>
                <span className={`${styles.status} ${reviewed ? styles.statusOk : ''}`}>
                  {reviewed ? copy.reviewed : copy.underReview}
                </span>
              </div>

              <div className={styles.rows} ref={rowsRef}>
                <span
                  ref={scanRef}
                  className={`${styles.scan} ${scanning ? styles.scanOn : ''}`}
                  aria-hidden="true"
                />
                {copy.items.map((item, index) => (
                  <div
                    key={item.title}
                    ref={(element) => {
                      rowRefs.current[index] = element;
                    }}
                    className={`${styles.row} ${highlightedRow === index ? styles.rowHighlight : ''} ${
                      checked[index] ? styles.rowOk : ''
                    }`}
                  >
                    <span className={styles.box} aria-hidden="true">
                      <CheckMark />
                    </span>
                    <span className={styles.rowText}>
                      <b>{item.title}</b>
                      <s aria-hidden="true" />
                    </span>
                    <em>{checked[index] ? copy.reviewed : copy.pending}</em>
                  </div>
                ))}
                <span
                  className={`${styles.stamp} ${reviewed ? styles.stampOn : ''}`}
                  aria-hidden="true"
                >
                  {copy.reviewed}
                </span>
              </div>
            </div>

            <div className={styles.reviewFoot}>
              <span>{copy.illustrative}</span>
              <button type="button" className={styles.replay} onClick={runReview}>
                <span aria-hidden="true">↻</span> {copy.replay}
              </button>
            </div>

            <div className={styles.decision}>
              <span className={styles.decisionText}>{copy.closingNote}</span>
              <div
                className={styles.segmented}
                ref={segRef}
                role="radiogroup"
                aria-label={copy.closingNote}
              >
                <span className={styles.pill} ref={pillRef} aria-hidden="true" />
                {decisionOptions.map((option, index) => (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={decision === index}
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    className={`${styles.segment} ${decision === index ? styles.segmentOn : ''}`}
                    onClick={() => setDecision(index as 0 | 1)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className={styles.decisionNote} key={decision} aria-live="polite">
                {decisionOptions[decision].note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
