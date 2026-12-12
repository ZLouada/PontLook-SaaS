'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from './TrackedLink';
import styles from './HomeProblem.module.css';

type ProblemCopy = Dictionary['problem'];

interface HomeProblemProps {
  copy: ProblemCopy;
  isAr: boolean;
  lang: string;
}

const SELECTED_CARDS = [7, 14, 21];
const CURRENCIES = ['SAR', 'AED', 'USD', 'SAR', 'AED'];
const GRID_X = (index: number) => 3 + (index % 5) * 19;
const GRID_Y = (index: number) => 3 + Math.floor(index / 5) * 15.4;

interface CardPosition {
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  zIndex: number;
}

function createCardPositions() {
  let seed = 5;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = value + Math.imul(value ^ (value >>> 7), 61 | value) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  return Array.from({ length: 30 }, (_, index) => {
    const gridX = GRID_X(index);
    const gridY = GRID_Y(index);
    const selectedIndex = SELECTED_CARDS.indexOf(index);

    const scattered: CardPosition = {
      x: 2 + random() * 80,
      y: 2 + random() * 78,
      rotation: (random() - 0.5) * 18,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      zIndex: Math.floor(random() * 20),
    };
    const clustered: CardPosition = {
      x: gridX + (random() - 0.5) * 2.4,
      y: gridY + (random() - 0.5) * 2.4,
      rotation: 0,
      scaleX: 0.8 + random() * 0.5,
      scaleY: 0.8 + random() * 0.55,
      opacity: 1,
      zIndex: index,
    };
    const compared: CardPosition = {
      x: gridX,
      y: gridY,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      zIndex: index,
    };
    const shortlisted: CardPosition = selectedIndex > -1
      ? {
          x: [9, 42, 75][selectedIndex],
          y: 40,
          rotation: 0,
          scaleX: 1.7,
          scaleY: 1.7,
          opacity: 1,
          zIndex: 60,
        }
      : {
          x: gridX,
          y: gridY,
          rotation: 0,
          scaleX: 0.25,
          scaleY: 0.25,
          opacity: 0.28,
          zIndex: index,
        };

    return {
      variant: index % 3,
      currency: CURRENCIES[index % CURRENCIES.length],
      selected: selectedIndex > -1,
      positions: [scattered, clustered, compared, shortlisted],
    };
  });
}

const PROVIDER_CARDS = createCardPositions();

export default function HomeProblem({ copy, isAr, lang }: HomeProblemProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    let frame = 0;
    const updateStage = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const scrollDistance = Math.max(1, pin.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(0.999, -pin.getBoundingClientRect().top / scrollDistance));
        const nextStage = Math.floor(progress * 4);
        setStageIndex((current) => current === nextStage ? current : nextStage);
      });
    };

    window.addEventListener('scroll', updateStage, { passive: true });
    window.addEventListener('resize', updateStage);
    updateStage();

    return () => {
      window.removeEventListener('scroll', updateStage);
      window.removeEventListener('resize', updateStage);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const buttonHref = `/${lang}/for-providers#provider-application-form`;
  const howItWorksHref = `/${lang}/who-we-are`;
  const activeStageLabel = copy.pontlook.stages[stageIndex] ?? copy.pontlook.stages[0];

  return (
    <>
      <section className={styles.intro} dir={isAr ? 'rtl' : 'ltr'} aria-labelledby="home-problem-heading">
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>{copy.eyebrow}</div>
          <h2 className={styles.heading} id="home-problem-heading">
            {copy.headingLead}{' '}
            <span>{copy.headingAccent}</span>
          </h2>
          <p className={styles.introText}>{copy.subheading}</p>
        </div>
      </section>

      <div className={styles.pin} ref={pinRef} dir={isAr ? 'rtl' : 'ltr'}>
        <div className={styles.sticky}>
          <div className={styles.textColumn}>
            {copy.items.map((item, index) => (
              <section
                className={`${styles.state} ${stageIndex === index ? styles.stateActive : ''}`}
                key={item.title}
                aria-hidden={stageIndex !== index}
                inert={stageIndex !== index}
              >
                <div className={styles.number}>{`0${index + 1} / 03`}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </section>
            ))}

            <section
              className={`${styles.state} ${styles.pontlookState} ${stageIndex === 3 ? styles.stateActive : ''}`}
              aria-hidden={stageIndex !== 3}
              inert={stageIndex !== 3}
            >
              <div className={styles.number}>{copy.pontlook.eyebrow}</div>
              <h3>{copy.pontlook.title}</h3>
              <p className={styles.lead}>{copy.pontlook.desc}</p>
              <div className={styles.actions}>
                <TrackedLink
                  href={buttonHref}
                  locale={lang}
                  label={copy.pontlook.cta}
                  section="home_problem_pontlook"
                  className={styles.button}
                >
                  {copy.pontlook.cta}<span aria-hidden="true">→</span>
                </TrackedLink>
                <TrackedLink
                  href={howItWorksHref}
                  locale={lang}
                  label={copy.pontlook.howItWorks}
                  section="home_problem_pontlook"
                  className={styles.howLink}
                >
                  {copy.pontlook.howItWorks}
                </TrackedLink>
              </div>
            </section>

            <div className={styles.track} aria-hidden="true">
              {copy.pontlook.stages.map((label, index) => (
                <i className={stageIndex >= index ? styles.trackActive : ''} key={label} />
              ))}
            </div>
          </div>

          <div
            className={styles.stage}
            data-step={stageIndex}
            role="img"
            aria-label={copy.pontlook.visualLabel}
          >
            {PROVIDER_CARDS.map((card, index) => {
              const position = card.positions[stageIndex];
              return (
                <div
                  className={`${styles.card} ${card.selected ? styles.selectedCard : ''}`}
                  data-v={card.variant}
                  key={index}
                  aria-hidden="true"
                  style={{
                    left: `${position.x}%`,
                    top: `${position.y}%`,
                    transform: `rotate(${position.rotation}deg) scale(${position.scaleX}, ${position.scaleY})`,
                    opacity: position.opacity,
                    zIndex: position.zIndex,
                  }}
                >
                  <u />
                  <div className={styles.cardText}><s /><s /></div>
                  <em>{card.currency}</em>
                  <b>?</b>
                </div>
              );
            })}
            <div className={styles.caption} aria-hidden="true">
              {activeStageLabel}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.after} aria-hidden="true" />
    </>
  );
}
