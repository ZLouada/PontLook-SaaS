'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

type VerificationCopy = Dictionary['verification'];

function Check() {
  return (
    <svg className={s.ck} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function Replay() {
  return (
    <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5" />
    </svg>
  );
}

interface QualityProps {
  copy: VerificationCopy;
}

export default function RedesignQuality({ copy }: QualityProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const segRef = useRef<HTMLDivElement>(null);
  const segBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean[]>(() => copy.items.map(() => false));
  const [reviewed, setReviewed] = useState(false);
  const [decision, setDecision] = useState<0 | 1>(1);
  const [pill, setPill] = useState({ start: 5, width: 0 });

  // The two labels differ in width, so the highlight is measured from the
  // active button instead of assuming an even 50/50 split.
  useEffect(() => {
    const seg = segRef.current;
    if (!seg) return;

    const measure = () => {
      const button = segBtnRefs.current[decision];
      if (!button) return;
      const segRect = seg.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      setPill({ start: buttonRect.left - segRect.left, width: buttonRect.width });
    };

    // ResizeObserver waits for layout and also catches web font changes.
    const observer = new ResizeObserver(measure);
    observer.observe(seg);
    for (const button of segBtnRefs.current) {
      if (button) observer.observe(button);
    }
    return () => observer.disconnect();
  }, [decision]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const finishAll = useCallback(() => {
    setChecked(copy.items.map(() => true));
    setReviewed(true);
    setActive(null);
  }, [copy.items]);

  const run = useCallback(() => {
    clearTimers();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishAll();
      return;
    }

    setChecked(copy.items.map(() => false));
    setReviewed(false);
    setActive(null);

    copy.items.forEach((_, i) => {
      timersRef.current.push(
        window.setTimeout(() => setActive(i), 500 + i * 1250)
      );
      timersRef.current.push(
        window.setTimeout(() => {
          setChecked((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, 500 + i * 1250 + 750)
      );
    });

    timersRef.current.push(window.setTimeout(finishAll, 500 + copy.items.length * 1250));
  }, [clearTimers, copy.items, finishAll]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const io = new IntersectionObserver(
      (entries, observer) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.45 }
    );
    io.observe(card);
    return () => {
      io.disconnect();
      clearTimers();
    };
  }, [run, clearTimers]);

  return (
    <section className={`${s.section} ${s.quality}`}>
      <div className={`${s.wrap} ${s.qg}`}>
        <div>
          <div className={s.mono}>{copy.eyebrow}</div>
          <div className={s.head}>
            <h2 className={s.h2}>{copy.heading}</h2>
          </div>
          <p className={s.sub2}>{copy.subheading}</p>
          <ol className={s.items}>
            {copy.items.map((item, i) => (
              <li
                key={item.title}
                className={active === i ? s.on : ''}
                onMouseEnter={() => {
                  clearTimers();
                  finishAll();
                  setActive(i);
                }}
                onMouseLeave={() => setActive(null)}
              >
                <b>{String(i + 1).padStart(2, '0')}</b>
                <div>
                  <h3>{item.title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <div className={s.dos} ref={cardRef} role="img" aria-label={copy.cardAriaLabel}>
            <div className={s.dh}>
              <u />
              <div>
                <s />
                <s />
              </div>
              <span className={`${s.st2} ${reviewed ? s.st2Ok : ''}`}>
                {reviewed ? copy.reviewed : copy.underReview}
              </span>
            </div>

            <div className={s.rows}>
              <i
                className={s.scan}
                style={{
                  opacity: active === null ? 0 : 1,
                  transform: `translateY(${(active ?? 0) * 84}px)`,
                }}
              />
              {copy.items.map((item, i) => (
                <div
                  key={item.title}
                  className={`${s.rr} ${active === i ? s.rrHl : ''} ${checked[i] ? s.rrOk : ''}`}
                >
                  <span className={s.rrBx}>
                    <Check />
                  </span>
                  <div className={s.rrTx}>
                    <b>{item.title}</b>
                    <s />
                  </div>
                  <em>{checked[i] ? copy.reviewed : copy.pending}</em>
                </div>
              ))}
            </div>

            <div className={`${s.stamp} ${reviewed ? s.stampOn : ''}`}>{copy.reviewed}</div>
          </div>

          <div className={s.rp}>
            <span>{copy.illustrative}</span>
            <button type="button" onClick={run}>
              <Replay /> {copy.replay}
            </button>
          </div>

          <div className={s.dec}>
            <span>{copy.closingNote}</span>
            <div className={s.seg2} ref={segRef}>
              <i aria-hidden="true" style={{ left: pill.start, width: pill.width }} />
              <button
                type="button"
                ref={(el) => {
                  segBtnRefs.current[0] = el;
                }}
                aria-pressed={decision === 0}
                className={decision === 0 ? s.on : ''}
                onClick={() => setDecision(0)}
              >
                {copy.decisionNotNow}
              </button>
              <button
                type="button"
                ref={(el) => {
                  segBtnRefs.current[1] = el;
                }}
                aria-pressed={decision === 1}
                className={decision === 1 ? s.on : ''}
                onClick={() => setDecision(1)}
              >
                {copy.decisionRequest}
              </button>
            </div>
            <p className={s.dnote}>
              {decision === 0 ? copy.noteNotNow : copy.noteRequest}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
