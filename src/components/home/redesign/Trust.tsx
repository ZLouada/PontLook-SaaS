'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import type { Dictionary, TrustBarPanel } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

const TABS = {
  en: { buyer: 'Find Training', provider: 'For Providers', label: 'Audience' },
  ar: { buyer: 'ابحث عن تدريب', provider: 'لمزودي التدريب', label: 'الجمهور المستهدف' },
} as const;

function Arrow() {
  return (
    <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PanelVisual({ visual }: { visual: TrustBarPanel['visual'] }) {
  const items =
    visual.type === 'flow'
      ? visual.steps
      : visual.type === 'doc'
        ? visual.tags
        : visual.type === 'chat'
          ? visual.labels
          : visual.items;

  return (
    <ul className={s.details}>
      {items.map((item, i) => (
        <li key={item}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d={
                visual.type === 'chat'
                  ? 'M4 4h16v13H9l-5 4z'
                  : visual.type === 'flow' && i < items.length - 1
                    ? 'M12 3v17m-7-7 7 7 7-7'
                    : 'M4 12l5 5L20 6'
              }
            />
          </svg>
          {item}
        </li>
      ))}
      {visual.type === 'flow' && <li>{visual.note}</li>}
    </ul>
  );
}

// Offset the ellipses from their rotation axis to draw the woven ring.
const halo = (
  <svg className={s.halo} viewBox="-300 -300 600 600" fill="none" aria-hidden="true">
    {Array.from({ length: 90 }, (_, i) => (
      <ellipse key={i} cx="178" rx="92" ry="159" transform={`rotate(${i * 4}) skewX(-20)`} />
    ))}
  </svg>
);

interface TrustProps {
  copy: Dictionary['trustBar'];
  lang: string;
  isAr: boolean;
}

export default function RedesignTrust({ copy, lang, isAr }: TrustProps) {
  const tabs = isAr ? TABS.ar : TABS.en;
  const [audience, setAudience] = useState<'buyer' | 'provider'>('buyer');
  const [active, setActive] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const d = copy[audience];
  const panel = d.panels[active];
  const href =
    audience === 'buyer'
      ? `/${lang}/find-training#request-form`
      : `/${lang}/for-providers#provider-application-form`;

  return (
    <section id="trust" className={`${s.section} ${s.trust}`} aria-labelledby="trust-heading">
      <div className={s.wrap}>
        <div className={s.spread}>
          <div className={s.trustIntro}>
            <div className={s.mono}>{d.eyebrow}</div>
            <h2 id="trust-heading" className={s.h2}>
              {d.headingLead} <em>{d.headingAccent}</em>
            </h2>
            <p className={s.leadText}>{d.intro}</p>
            <div className={s.seg} role="group" aria-label={tabs.label}>
              <i
                className={s.segPill}
                style={{
                  transform: `translateX(${audience === 'buyer' ? '0' : isAr ? '-100%' : '100%'})`,
                }}
              />
              {(['buyer', 'provider'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={audience === key}
                  className={s.segBtn}
                  onClick={() => {
                    setActive(0);
                    setAudience(key);
                  }}
                >
                  {tabs[key]}
                </button>
              ))}
            </div>
          </div>

          <div className={s.deck} id="trust-panel" aria-live="polite" aria-atomic="true">
            {halo}
            <article className={s.sheet} key={panel.title}>
              <div className={s.folio} dir="ltr">
                <svg viewBox="0 0 36 36" aria-hidden="true">
                  <path d="M3 16 18 3l15 13M3 24l15-13 15 13M3 32l15-13 15 13" />
                </svg>
                <span>
                  0{active + 1} / 0{d.panels.length}
                </span>
              </div>
              <h3>{panel.title}</h3>
              <p>{panel.desc}</p>
              <PanelVisual visual={panel.visual} />
            </article>
          </div>
        </div>

        <div className={s.steps} role="group" aria-label={d.eyebrow}>
          {d.panels.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              aria-pressed={i === active}
              aria-controls="trust-panel"
              ref={(node) => {
                buttons.current[i] = node;
              }}
              onClick={() => setActive(i)}
              onKeyDown={(event) => {
                const next =
                  event.key === 'ArrowDown' || event.key === (isAr ? 'ArrowLeft' : 'ArrowRight');
                const prev =
                  event.key === 'ArrowUp' || event.key === (isAr ? 'ArrowRight' : 'ArrowLeft');
                if (!next && !prev) return;
                event.preventDefault();
                const index = (i + (next ? 1 : -1) + d.panels.length) % d.panels.length;
                buttons.current[index]?.focus();
                setActive(index);
              }}
            >
              <span>0{i + 1}</span>
              {title}
            </button>
          ))}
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
