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

export default function Process({ copy, isAr }: { copy: AboutCopy['process']; isAr: boolean }) {
  const shell = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const examples = isAr
    ? [
        'مثال تطبيقي · ١٨ مديراً جديداً يحتاجون إلى التدريب على تقديم الملاحظات بالعربية.',
        'نبحث عن جهات لديها خبرة في تدريب المديرين الجدد باللغة العربية.',
        'نراجع خبرة المدرّب وخطته لإتاحة التدريب العملي لكل مدير.',
        'يلتقي فريق الموارد البشرية بالمزوّدين المناسبين لمناقشة البرنامج والعرض.',
      ]
    : [
        'Example brief · 18 new managers need to practise giving feedback in Arabic.',
        'We look for firms that have coached first-time managers in Arabic.',
        'We review the trainer’s background and how each manager will get time to practise.',
        'The HR team meets suitable providers to discuss the workshop and the proposal.',
      ];
  useEffect(() => {
    const outer = shell.current,
      inner = pin.current;
    if (!outer || !inner || !window.ResizeObserver) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = outer.getBoundingClientRect();
      const travel = box.height - inner.offsetHeight;
      if (travel <= 0) {
        setIndex(0);
        return;
      }
      setIndex(Math.max(0, Math.min(copy.steps.length - 1, Math.floor((-box.top / travel) * copy.steps.length))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(outer);
    resize.observe(inner);
    window.addEventListener('scroll', schedule, { passive: true });
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, [copy.steps.length]);
  return (
    <section className={s.process} id="how-we-work" ref={shell} data-nav-theme="dark">
      <div className={`${s.wrap} ${s.pin}`} ref={pin}>
        <div>
          <p className={s.label}>{isAr ? 'من الطلب إلى اللقاء' : 'From brief to introduction'}</p>
          <h2>{copy.heading}</h2>
          <div className={s.rail} aria-hidden>
            {copy.steps.map(({ title }, i) => (
              <span key={title} data-on={i <= index}>
                0{i + 1}
              </span>
            ))}
          </div>
          <ol>
            {copy.steps.map(({ title, body }, i) => (
              <li key={title} aria-current={index === i ? 'step' : undefined}>
                <h3>{title}</h3>
                <p>{body}</p>
                <p className={s.scenario}>{examples[i]}</p>
              </li>
            ))}
          </ol>
        </div>
        <Constellation active={index} />
      </div>
    </section>
  );
}
