'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Dictionary, TrustBarPanel } from '@/i18n/dictionaries/en';
import { useMotionPaused } from './useHomeMotion';
import s from './HomeRedesign.module.css';

type Audience = 'co' | 'pr';

const TABS = {
  en: { co: 'Find Training', pr: 'For Providers', label: 'Audience' },
  ar: { co: 'ابحث عن تدريب', pr: 'لمزودي التدريب', label: 'الجمهور المستهدف' },
} as const;

function Check({ className = s.ck }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PanelVisual({ visual }: { visual: TrustBarPanel['visual'] }) {
  switch (visual.type) {
    case 'rows':
      return (
        <div className={s.tvz}>
          {visual.items.map((item, i) => (
            <div key={item} className={s.vr} style={{ '--i': i } as React.CSSProperties}>
              <b className={s.vrB}>
                <Check />
              </b>
              {item}
            </div>
          ))}
        </div>
      );
    case 'chips':
      return (
        <div className={s.tvz}>
          <div className={s.vc}>
            {visual.items.map((item, i) => (
              <div key={item} className={s.vk} style={{ '--i': i } as React.CSSProperties}>
                <span>{item}</span>
                <em className={`${s.vkEm} ${s.vkA}`}>{visual.from}</em>
                <em className={s.vkB}>
                  <Check /> {visual.to}
                </em>
              </div>
            ))}
          </div>
        </div>
      );
    case 'doc':
      return (
        <div className={s.tvz}>
          <div className={s.vd}>
            <div className={s.vdH}>
              <s />
              <s />
            </div>
            <div className={s.vdL}>
              <s />
              <s />
              <s />
            </div>
            <div className={s.vdT}>
              {visual.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className={s.seal}>
              <Check />
            </div>
          </div>
        </div>
      );
    case 'chat':
      return (
        <div className={s.tvz}>
          <div className={s.cb} style={{ '--i': 0 } as React.CSSProperties}>
            <small>{visual.labels[0]}</small>
            <s />
            <s />
          </div>
          <div className={`${s.cb} ${s.cbR}`} style={{ '--i': 1 } as React.CSSProperties}>
            <small>{visual.labels[1]}</small>
            <s />
            <s />
          </div>
        </div>
      );
    case 'flow':
      return (
        <div className={s.tvz}>
          <div className={s.vf}>
            {visual.steps.map((step, i) => (
              <div key={step} style={{ '--i': i } as React.CSSProperties}>
                {step}
              </div>
            ))}
          </div>
          <div className={s.vn}>{visual.note}</div>
        </div>
      );
    default:
      return null;
  }
}

interface TrustProps {
  copy: Dictionary['trustBar'];
  lang: string;
  isAr: boolean;
}

export default function RedesignTrust({ copy, lang, isAr }: TrustProps) {
  const paused = useMotionPaused();
  const tabs = isAr ? TABS.ar : TABS.en;
  const [audience, setAudience] = useState<Audience>('co');
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const hoverRef = useRef(false);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const visibleRef = useRef(false);

  const d = copy[audience === 'co' ? 'buyer' : 'provider'];
  const panels = d.panels;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (paused) {
      setAuto(false);
      return;
    }
    const update = () => setAuto(
      visibleRef.current && !document.hidden && !hoverRef.current && !section.contains(document.activeElement)
    );
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 }
    );
    io.observe(section);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [paused]);

  useEffect(() => {
    if (paused || !auto) return;
    const timer = window.setTimeout(() => {
      if (!visibleRef.current || document.hidden || hoverRef.current) return;
      setActive((current) => (current + 1) % panels.length);
    }, 5400);
    return () => window.clearTimeout(timer);
  }, [auto, paused, active, panels.length, audience]);

  const href =
    audience === 'co'
      ? `/${lang}/find-training#request-form`
      : `/${lang}/for-providers#provider-application-form`;

  return (
    <section
      ref={sectionRef}
      id="trust"
      className={`${s.section} ${s.trust} ${auto && !paused ? s.auto : ''}`}
      onFocus={() => setAuto(false)}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget) &&
          !hoverRef.current &&
          visibleRef.current
        )
          setAuto(true);
      }}
    >
      <div className={s.wrap}>
        <div className={s.top}>
          <div>
            <div className={s.mono}>{d.eyebrow}</div>
            <h2 className={s.h2}>
              {d.headingLead} <span className={s.o}>{d.headingAccent}</span>
            </h2>
            <p className={s.leadText}>{d.intro}</p>
          </div>

          <div className={s.seg} role="tablist" aria-label={tabs.label}>
            <i
              className={s.segPill}
              style={{
                transform: `translateX(${audience === 'co' ? '0' : isAr ? '-100%' : '100%'})`,
              }}
            />
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'co'}
              className={s.segBtn}
              onClick={() => {
                setActive(0);
                setAudience('co');
              }}
            >
              {tabs.co}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'pr'}
              className={s.segBtn}
              onClick={() => {
                setActive(0);
                setAudience('pr');
              }}
            >
              {tabs.pr}
            </button>
          </div>
        </div>

        <div className={s.trustBody}>
          <div
            className={s.tpn}
            role="list"
            onMouseEnter={() => {
              hoverRef.current = true;
              setAuto(false);
            }}
            onMouseLeave={() => {
              hoverRef.current = false;
              if (visibleRef.current && !sectionRef.current?.contains(document.activeElement))
                setAuto(true);
            }}
          >
            {panels.map((panel, i) => {
              const on = active === i;
              return (
                <div key={panel.title} role="listitem" className={`${s.tp} ${on ? s.tpOn : ''}`}>
                  <div className={s.tph}>
                    <span className={s.tn}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={s.tm} aria-hidden="true" />
                  </div>
                  <h3 className={s.tpH3}>
                    <button
                      ref={(node) => {
                        buttons.current[i] = node;
                      }}
                      type="button"
                      aria-expanded={on}
                      aria-controls={`trust-panel-${i}`}
                      onClick={() => {
                        setActive(i);
                        setAuto(false);
                      }}
                      onKeyDown={(event) => {
                        const next =
                          event.key === 'ArrowDown' ||
                          event.key === (isAr ? 'ArrowLeft' : 'ArrowRight');
                        const prev =
                          event.key === 'ArrowUp' ||
                          event.key === (isAr ? 'ArrowRight' : 'ArrowLeft');
                        if (!next && !prev) return;
                        event.preventDefault();
                        const index = (i + (next ? 1 : -1) + panels.length) % panels.length;
                        buttons.current[index]?.focus();
                        setActive(index);
                        setAuto(false);
                      }}
                    >
                      {panel.title}
                    </button>
                  </h3>
                  <div className={s.tbd} id={`trust-panel-${i}`} aria-hidden={!on}>
                    <p className={s.tbdP}>{panel.desc}</p>
                  </div>
                  <i className={s.tpg} />
                </div>
              );
            })}
          </div>

          <div className={s.showcase} data-panel={active} key={panels[active].title}>
            <PanelVisual visual={panels[active].visual} />
          </div>
        </div>
        <div className={s.tft}>
          <span>
            <b>{d.footerLead}</b> {d.footerText}
          </span>
          <Link href={href} className={`${s.btn} ${s.btnK}`}>
            {d.cta} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
