'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import Link from 'next/link';
import type { Dictionary, TrustBarPanel } from '@/i18n/dictionaries/en';
import styles from './TrustBar.module.css';

type Audience = 'co' | 'pr';

interface TrustBarProps {
  copy: Dictionary['trustBar'];
  audience: Audience;
  onAudienceChange: (audience: Audience) => void;
  isAr: boolean;
  lang: string;
}

const MODE_LABELS = {
  en: { buyer: 'Find Training', provider: 'For Providers' },
  ar: { buyer: 'ابحث عن تدريب', provider: 'لمزودي التدريب' },
} as const;

type Panel = TrustBarPanel;

function CheckMark() {
  return (
    <svg className={styles.ck} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function PanelVisual({ visual }: { visual: Panel['visual'] }) {
  switch (visual.type) {
    case 'rows':
      return (
        <div className={styles.vz}>
          {visual.items.map((item, index) => (
            <div
              key={item}
              className={styles.vr}
              style={{ '--i': index } as CSSProperties}
            >
              <b>
                <CheckMark />
              </b>
              {item}
            </div>
          ))}
        </div>
      );

    case 'chips':
      return (
        <div className={styles.vz}>
          <div className={styles.vc}>
            {visual.items.map((item, index) => (
              <div
                key={item}
                className={styles.vk}
                style={{ '--i': index } as CSSProperties}
              >
                <span>{item}</span>
                <em className={styles.a}>{visual.from}</em>
                <em className={styles.b}>
                  <CheckMark />
                  {visual.to}
                </em>
              </div>
            ))}
          </div>
        </div>
      );

    case 'doc':
      return (
        <div className={styles.vz}>
          <div className={styles.vd}>
            <div className={styles.h}>
              <s />
              <s />
            </div>
            <div className={styles.l}>
              <s />
              <s />
              <s />
            </div>
            <div className={styles.t}>
              {visual.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className={styles.seal}>
              <CheckMark />
            </div>
          </div>
        </div>
      );

    case 'chat':
      return (
        <div className={styles.vz}>
          <div className={styles.cb} style={{ '--i': 0 } as CSSProperties}>
            <small>{visual.labels[0]}</small>
            <s />
            <s />
          </div>
          <div
            className={`${styles.cb} ${styles.r}`}
            style={{ '--i': 1 } as CSSProperties}
          >
            <small>{visual.labels[1]}</small>
            <s />
            <s />
          </div>
        </div>
      );

    case 'flow':
      return (
        <div className={styles.vz}>
          <div className={styles.vf}>
            {visual.steps.map((step, index) => (
              <div key={step} style={{ '--i': index } as CSSProperties}>
                {step}
              </div>
            ))}
          </div>
          <div className={styles.vn}>{visual.note}</div>
        </div>
      );
  }
}

export default function TrustBar({
  copy,
  audience,
  onAudienceChange,
  isAr,
  lang,
}: TrustBarProps) {
  const active = audience === 'co' ? copy.buyer : copy.provider;
  const labels = MODE_LABELS[isAr ? 'ar' : 'en'];
  const [activeIndex, setActiveIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cycle, setCycle] = useState(0);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    setAuto(!reducedMotion);
    setCycle((value) => value + 1);
  }, [audience, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !auto || hover) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % active.panels.length);
      setCycle((value) => value + 1);
    }, 5400);

    return () => window.clearInterval(timer);
  }, [active.panels.length, auto, hover, reducedMotion]);

  const go = (index: number, fromUser = false) => {
    setActiveIndex(index);
    if (fromUser) {
      setAuto(false);
      setHover(false);
    } else {
      setCycle((value) => value + 1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      go(index, true);
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % active.panels.length;
      go(next, true);
      panelRefs.current[next]?.focus();
      return;
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = (index + active.panels.length - 1) % active.panels.length;
      go(next, true);
      panelRefs.current[next]?.focus();
    }
  };

  return (
    <section
      data-nav-dark="true"
      aria-label={isAr ? 'شريط الثقة' : 'Trust bar'}
      className={styles.section}
    >
      <div className={styles.wrap}>
        <div className={styles.top}>
          <div>
            <div className={styles.mono}>{active.eyebrow}</div>
            <h2>
              {active.headingLead}{' '}
              <span className={styles.accent}>{active.headingAccent}</span>
            </h2>
            <p>{active.intro}</p>
          </div>

          <div className={styles.seg} role="tablist" aria-label={isAr ? 'الجمهور' : 'Audience'}>
            <span
              className={styles.segIndicator}
              style={{
                transform: `translateX(${audience === 'pr' ? (isAr ? -100 : 100) : 0}%)`,
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'co'}
              onClick={() => onAudienceChange('co')}
            >
              {labels.buyer}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'pr'}
              onClick={() => onAudienceChange('pr')}
            >
              {labels.provider}
            </button>
          </div>
        </div>

        <div
          className={`${styles.panels} ${
            auto && !hover && !reducedMotion ? styles.auto : ''
          }`}
          role="group"
          aria-label={isAr ? 'معايير الثقة' : 'Trust standards'}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {active.panels.map((panel, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={panel.title}
                ref={(node) => {
                  panelRefs.current[index] = node;
                }}
                role="button"
                aria-label={panel.title}
                tabIndex={0}
                aria-expanded={isActive}
                className={`${styles.panel} ${isActive ? styles.panelOn : ''}`}
                onClick={() => go(index, true)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <div className={styles.ph}>
                  <span className={styles.n}>0{index + 1}</span>
                  <span className={styles.pm} aria-hidden="true">
                    +
                  </span>
                </div>

                <h3>{panel.title}</h3>

                <div className={styles.bd}>
                  <p>{panel.desc}</p>
                  <PanelVisual visual={panel.visual} />
                </div>

                <i
                  key={`${index}-${cycle}`}
                  className={styles.pg}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>

        <div className={styles.ft}>
          <span>
            <b>{active.footerLead}</b> {active.footerText}
          </span>
          <Link
            href={`/${lang}/${
              audience === 'co'
                ? 'find-training#request-form'
                : 'for-providers#provider-application-form'
            }`}
            className={styles.btn}
          >
            {active.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
