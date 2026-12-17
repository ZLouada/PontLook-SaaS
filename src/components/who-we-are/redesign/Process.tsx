'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './WhoRedesign.module.css';
import { WordReveal } from './shared';

type ProcessCopy = Dictionary['pages']['whoWeAre']['process'];

interface ProcessProps {
  copy: ProcessCopy;
  isAr: boolean;
}

const HITS = [3, 9, 12, 18, 22, 27];

const TEXT = {
  en: {
    brief: 'The brief',
    fields: [
      ['Training objective', 92],
      ['Target audience', 78],
      ['Delivery preferences', 64],
      ['Accreditation requirements', 86],
    ],
    field: 'The provider field',
    fieldCaption: 'Relevant providers are identified for the market and cohort.',
    fit: 'Fit against the brief',
    scope: 'Scope',
    credentials: 'Credentials',
    delivery: 'Delivery',
    fits: 'Fits',
    partial: 'Partial',
    intro: 'The introduction',
    company: 'Company',
    provider: 'Provider',
    introCaption:
      'A direct introduction, so both sides can review proposals and move forward.',
    scroll: 'Scroll to move through the process',
  },
  ar: {
    brief: 'الموجز',
    fields: [
      ['هدف التدريب', 92],
      ['الجمهور المستهدف', 78],
      ['تفضيلات التنفيذ', 64],
      ['متطلبات الاعتماد', 86],
    ],
    field: 'مجال المزودين',
    fieldCaption: 'يتم تحديد المزودين المناسبين للسوق والمجموعة.',
    fit: 'الملاءمة مع الموجز',
    scope: 'النطاق',
    credentials: 'المؤهلات',
    delivery: 'التنفيذ',
    fits: 'مناسب',
    partial: 'جزئي',
    intro: 'التعريف',
    company: 'الشركة',
    provider: 'المزود',
    introCaption: 'تعريف مباشر، حتى يراجع الطرفان العروض والمضي قدماً.',
    scroll: 'مرّر للتنقل خلال العملية',
  },
} as const;

export default function WhoRedesignProcess({ copy, isAr }: ProcessProps) {
  const hzRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const t = isAr ? TEXT.ar : TEXT.en;

  useEffect(() => {
    const hz = hzRef.current;
    const track = trackRef.current;
    if (!hz || !track) return;

    const direction = isAr ? 1 : -1;

    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = hz.getBoundingClientRect();
      const span = hz.offsetHeight - window.innerHeight;
      const progress = span > 0 ? clamp(-rect.top / span, 0, 1) : 0;

      track.style.transform = `translate3d(${
        direction * progress * 3 * window.innerWidth
      }px,0,0)`;
      if (fillRef.current) fillRef.current.style.width = `${progress * 100}%`;

      const index = Math.min(3, Math.round(progress * 3));
      setActive((current) => (current === index ? current : index));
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
  }, [isAr]);

  const panels = [
    // 01 Diagnose
    <div className={s.sc} key="brief">
      <div className={s.sct}>{t.brief}</div>
      {t.fields.map(([label, width], index) => (
        <div className={s.fld} key={label}>
          <span>{label}</span>
          <u style={{ '--w': `${width}%`, '--i': index } as CSSProperties} />
        </div>
      ))}
    </div>,
    // 02 Search
    <div className={s.sc} key="field">
      <div className={s.sct}>{t.field}</div>
      <div className={s.dots}>
        {Array.from({ length: 32 }).map((_, index) => {
          const hit = HITS.indexOf(index);
          return (
            <div
              key={index}
              className={`${s.dt} ${hit > -1 ? s.dtHit : ''}`}
              style={{ '--i': hit > -1 ? hit : 0 } as CSSProperties}
            />
          );
        })}
        <div className={s.ring} />
      </div>
      <p className={s.cap2}>{t.fieldCaption}</p>
    </div>,
    // 03 Evaluate
    <div className={s.sc} key="fit">
      <div className={s.sct}>{t.fit}</div>
      {[
        { name: 'Provider A', status: t.fits, fit: true, widths: [90, 84, 92], base: 0 },
        { name: 'Provider B', status: t.partial, fit: false, widths: [48, 70, 36], base: 1 },
        { name: 'Provider C', status: t.fits, fit: true, widths: [82, 94, 80], base: 2 },
      ].map((provider) => (
        <div
          key={provider.name}
          className={`${s.pr3} ${provider.fit ? s.pr3Fit : s.pr3Dim}`}
        >
          <div className={s.nmx}>
            {provider.name}
            <em>{provider.status}</em>
          </div>
          {[t.scope, t.credentials, t.delivery].map((label, index) => (
            <div key={label}>
              <small>{label}</small>
              <u
                style={
                  {
                    '--w': `${provider.widths[index]}%`,
                    '--i': provider.base + index,
                  } as CSSProperties
                }
              />
            </div>
          ))}
        </div>
      ))}
    </div>,
    // 04 Match
    <div className={s.sc} key="intro">
      <div className={s.sct}>{t.intro}</div>
      <div className={s.mt}>
        <div className={s.mc}>
          <b>{t.company}</b>
          <s />
          <s />
        </div>
        <div className={s.lnk} />
        <div className={`${s.mc} ${s.mcPv}`}>
          <b>{t.provider}</b>
          <s />
          <s />
        </div>
      </div>
      <p className={s.cap2}>{t.introCaption}</p>
      <div className={s.endp}>{copy.note}</div>
    </div>,
  ];

  return (
    <>
      <section className={s.section} style={{ paddingBottom: 50 }}>
        <div className={s.wrap}>
          <div className={`${s.head} ${s.rv}`} data-rv>
            <div className={s.mono}>{copy.eyebrow}</div>
            <h2 className={s.h2} aria-label={copy.heading}>
              <WordReveal text={copy.heading} />
            </h2>
            <p>{copy.intro}</p>
          </div>
        </div>
      </section>

      <div className={s.hz} ref={hzRef}>
        <div className={s.hzs}>
          <div className={s.hzh}>
            <span>{t.scroll}</span>
            <span dir="ltr">
              <b>{String(active + 1).padStart(2, '0')}</b> / 04
            </span>
          </div>

          <div className={s.trk} ref={trackRef}>
            {copy.steps.map((step, index) => (
              <div className={`${s.pn} ${active === index ? s.pnOn : ''}`} key={step.title}>
                <div className={s.pt}>
                  <div className={s.nm}>{String(index + 1).padStart(2, '0')}</div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <div className={s.vis}>{panels[index]}</div>
              </div>
            ))}
          </div>

          <div className={s.hzp}>
            <i ref={fillRef} />
          </div>
        </div>
      </div>
    </>
  );
}
