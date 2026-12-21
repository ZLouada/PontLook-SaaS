'use client';

import { useEffect, useRef, useState } from 'react';
import type { AboutCopy } from './shared';
import s from './WhoRedesign.module.css';

// The same points move from a target to a field of providers, then into
// three groups and finally two joined rings. No canvas render loop.
const round = (n: number) => Math.round(n * 100) / 100;
const points = Array.from({ length: 216 }, (_, i) => {
  const band = Math.floor(i / 36),
    angle = ((i % 36) * Math.PI) / 18 + band * 0.08;
  const orbit = (a: number, r: number, cx = 0, cy = 0) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const sector = i % 3;
  const centre = orbit((sector * 2 * Math.PI) / 3 - Math.PI / 2, 123);
  const ring = Math.floor(i / 72);
  const sign = i % 2 === 0 ? 1 : -1;
  const phi = ((i % 72) * Math.PI) / 36;
  return [
    orbit(angle, 44 + band * 30),
    [((i % 18) - 8.5) * 24, (Math.floor(i / 18) - 5.5) * 27],
    orbit((Math.floor(i / 3) * Math.PI) / 12, 31 + ring * 21, centre[0], centre[1]),
    orbit(phi, 104 + ring * 14, sign * 78),
  ].map(([x, y]) => `translate(${round(x)}px,${round(y)}px)`);
});

function Constellation({ active }: { active: number }) {
  return (
    <svg viewBox="-260 -245 520 490" aria-hidden="true" className={s.constellation}>
      <g className={s.guides} key={active}>
        {active === 0 && (
          <>
            <circle r="212" />
            <circle r="112" />
            <path d="M-237 0H237M0-237V237" />
          </>
        )}
        {active === 1 && (
          <>
            <path d="M-224-171H224V171H-224Z M0-193V193M-245 0H245" />
            <rect x="-110" y="-70" width="220" height="140" rx="8" />
          </>
        )}
        {active === 2 && (
          <>
            <path d="M0-123 106 61H-106Z" />
            {[
              [0, -123],
              [106, 61],
              [-106, 61],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="90" />
            ))}
          </>
        )}
        {active === 3 && (
          <>
            <circle cx="-78" r="147" />
            <circle cx="78" r="147" />
            <path d="M-232 0H232" />
          </>
        )}
      </g>
      {points.map((positions, i) => {
        const lit = [
          i < 72,
          Math.abs((i % 18) - 8.5) < 5 && Math.abs(Math.floor(i / 18) - 5.5) < 3,
          i % 3 === 0,
          i % 2 === 0,
        ][active];
        return (
          <circle
            key={i}
            r={lit ? 4.6 : 2.75}
            className={s.particle}
            fill={lit ? '#ff6a1a' : '#e1d9cc'}
            opacity={lit ? 1 : 0.48}
            style={{ transform: positions[active], transitionDelay: `${(i % 18) * 13}ms` }}
          />
        );
      })}
    </svg>
  );
}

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
    introCaption: 'A direct introduction, so both sides can review proposals and move forward.',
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

export default function Process({ copy, isAr }: { copy: AboutCopy['process']; isAr: boolean }) {
  const shell = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const t = isAr ? TEXT.ar : TEXT.en;
  const panels = [
    <div key="brief">
      <strong>{t.brief}</strong>
      <div className={s.terms}>
        {t.fields.map(([name, width]) => (
          <span key={name}>
            {name}
            <i style={{ width: width + '%' }} />
          </span>
        ))}
      </div>
    </div>,
    <div key="search">
      <strong>{t.field}</strong>
      {t.fieldCaption}
    </div>,
    <div key="fit">
      <strong>{t.fit}</strong>
      <table className={s.matrix}>
        <thead>
          <tr>
            <th />
            <th>{t.scope}</th>
            <th>{t.credentials}</th>
            <th>{t.delivery}</th>
          </tr>
        </thead>
        <tbody>
          {[
            [90, 84, 92],
            [48, 70, 36],
            [82, 94, 80],
          ].map((values, i) => (
            <tr key={i}>
              <th>
                Provider {['A', 'B', 'C'][i]} <small>{i === 1 ? t.partial : t.fits}</small>
              </th>
              {values.map((v) => (
                <td key={v}>
                  <i style={{ width: v + '%' }} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>,
    <div key="intro">
      <strong>{t.intro}</strong>
      <div>
        {t.company} · {t.provider}
      </div>
      {t.introCaption}
      <div>{copy.note}</div>
    </div>,
  ];
  useEffect(() => {
    const outer = shell.current,
      inner = pin.current;
    if (!outer || !inner || !window.ResizeObserver) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = outer.getBoundingClientRect();
      const view = inner.getBoundingClientRect();
      const travel = box.height - view.height;
      if (travel <= 0) {
        setIndex(0);
        return;
      }
      setIndex(
        Math.max(
          0,
          Math.min(copy.steps.length - 1, Math.floor(((view.top - box.top) / travel) * copy.steps.length))
        )
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      // Centre the sticky section below the navbar, or let its heading scroll past on short screens.
      const space = window.innerHeight - inner.offsetHeight;
      inner.style.top = Math.min(space, space / 2 + 36) + 'px';
      schedule();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(outer);
    resize.observe(inner);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      window.removeEventListener('resize', measure);
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, [copy.steps.length]);
  return (
    <section className={s.process} id="how-we-work" ref={shell} data-nav-theme="dark">
      <div className={`${s.wrap} ${s.pin}`} ref={pin}>
        <div className={s.processIntro}>
          <p className={s.label}>{copy.eyebrow}</p>
          <h2>{copy.heading}</h2>
          <p>{copy.intro}</p>
        </div>
        <Constellation active={index} />
        <div className={s.progress}>
          <small className={s.hint}>{t.scroll}</small>
          <div className={s.rail} aria-hidden>
            {copy.steps.map(({ title }, i) => (
              <span key={title} data-on={i <= index}>
                0{i + 1}
              </span>
            ))}
          </div>
        </div>
        <ol>
          {copy.steps.map(({ title, body }, i) => (
            <li key={title} aria-current={index === i ? 'step' : undefined}>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <div className={s.scenario}>{panels[i]}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
