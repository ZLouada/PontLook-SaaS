'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

type ProblemCopy = Dictionary['problem'];

const SELECTED = [7, 14, 21];
const CURRENCIES = ['SAR', 'AED', 'USD', 'SAR', 'AED'];
const CARD_COUNT = 30;

function seededRandom(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type CardPos = {
  x: number;
  y: number;
  rot: number;
  sx: number;
  sy: number;
  o: number;
  z: number;
};

function buildStages(): CardPos[][] {
  const rand = seededRandom(5);
  const stages: CardPos[][] = [[], [], [], []];

  for (let i = 0; i < CARD_COUNT; i++) {
    const gx = 3 + (i % 5) * 19;
    const gy = 3 + Math.floor(i / 5) * 15.4;

    stages[0].push({
      x: 2 + rand() * 80,
      y: 2 + rand() * 78,
      rot: (rand() - 0.5) * 18,
      sx: 1,
      sy: 1,
      o: 1,
      z: Math.floor(rand() * 20),
    });
    stages[1].push({
      x: gx + (rand() - 0.5) * 2.4,
      y: gy + (rand() - 0.5) * 2.4,
      rot: 0,
      sx: 0.8 + rand() * 0.5,
      sy: 0.8 + rand() * 0.55,
      o: 1,
      z: i,
    });
    stages[2].push({ x: gx, y: gy, rot: 0, sx: 1, sy: 1, o: 1, z: i });

    const k = SELECTED.indexOf(i);
    stages[3].push(
      k > -1
        ? { x: [9, 42, 75][k], y: 40, rot: 0, sx: 1.7, sy: 1.7, o: 1, z: 60 }
        : { x: gx, y: gy, rot: 0, sx: 0.25, sy: 0.25, o: 0.28, z: i }
    );
  }

  return stages;
}

interface ProblemProps {
  copy: ProblemCopy;
  lang: string;
}

export default function RedesignProblem({ copy, lang }: ProblemProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const stages = useMemo(buildStages, []);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = pin.getBoundingClientRect();
      const span = pin.offsetHeight - window.innerHeight;
      const progress = span > 0 ? Math.max(0, Math.min(0.999, -rect.top / span)) : 0;
      setStage(Math.floor(progress * 4));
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
  }, []);

  const states = copy.items.map((item, index) => ({
    n: `0${index + 1} / 0${copy.items.length}`,
    title: item.title,
    desc: item.desc,
    pontlook: false,
  }));

  return (
    <section className={s.soft}>
      <div className={s.wrap} style={{ paddingTop: 110 }}>
        <div className={s.head}>
          <div className={s.mono}>{copy.eyebrow}</div>
          <div className={s.h2}>
            {copy.headingLead} <span className={s.o}>{copy.headingAccent}</span>
          </div>
          <p className={s.leadText}>{copy.subheading}</p>
        </div>
      </div>

      <div className={s.ppin} ref={pinRef}>
        <div className={s.pstk}>
          <div className={s.wrap} style={{ display: 'contents' }}>
            <div className={s.ptx}>
              {states.map((state, index) => (
                <div key={state.title} className={`${s.pst} ${stage === index ? s.pstOn : ''}`}>
                  <div className={s.pstN}>{state.n}</div>
                  <h3 className={`${s.h3} ${s.pstH3}`}>{state.title}</h3>
                  <p className={s.pstP}>{state.desc}</p>
                </div>
              ))}

              <div className={`${s.pst} ${stage === states.length ? s.pstOn : ''}`}>
                <div className={s.pstN}>{copy.pontlook.eyebrow}</div>
                <h3 className={`${s.h3} ${s.pstH3}`}>{copy.pontlook.title}</h3>
                <p className={`${s.pstP} ${s.pstLead}`}>{copy.pontlook.desc}</p>
                <div>
                  <Link
                    href={`/${lang}/find-training#request-form`}
                    className={`${s.btn} ${s.btnP}`}
                    style={{ marginTop: 26 }}
                  >
                    {copy.pontlook.cta}
                  </Link>
                  <Link href={`/${lang}/who-we-are`} className={s.lnk}>
                    {copy.pontlook.howItWorks}
                  </Link>
                </div>
              </div>

              <div className={s.ptk}>
                {[0, 1, 2, 3].map((index) => (
                  <i key={index} className={index <= stage ? s.on : ''} />
                ))}
              </div>
            </div>

            <div
              className={s.pstage}
              data-s={stage}
              role="img"
              aria-label={copy.pontlook.visualLabel}
            >
              <div className={s.pcap}>{copy.pontlook.stages[stage]}</div>
              {Array.from({ length: CARD_COUNT }).map((_, i) => {
                const pos = stages[stage][i];
                const selected = SELECTED.includes(i);
                const variant = i % 3;
                return (
                  <div
                    key={i}
                    className={`${s.pc} ${selected ? s.pcSel : ''} ${variant === 1 ? s.pcV1 : ''} ${
                      variant === 2 ? s.pcV2 : ''
                    }`}
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      transform: `rotate(${pos.rot}deg) scale(${pos.sx},${pos.sy})`,
                      opacity: pos.o,
                      zIndex: pos.z,
                    }}
                  >
                    <u />
                    <div className={s.pcT}>
                      <s />
                      <s />
                    </div>
                    <em>{CURRENCIES[i % 5]}</em>
                    <b>?</b>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
