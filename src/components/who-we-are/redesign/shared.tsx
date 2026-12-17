import { Fragment, type CSSProperties } from 'react';
import s from './WhoRedesign.module.css';

/** Arrow that flips automatically in RTL via CSS. */
export function Arrow() {
  return (
    <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

interface WordRevealProps {
  text: string;
  start?: number;
}

/**
 * Splits a heading into animated word spans. The heading itself should carry
 * an `aria-label` so the text stays accessible while the spans are decorative.
 */
export function WordReveal({ text, start = 0 }: WordRevealProps) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {start + index > 0 && ' '}
          <span className={s.hw} aria-hidden="true">
            <i style={{ '--i': start + index } as CSSProperties}>{word}</i>
          </span>
        </Fragment>
      ))}
    </>
  );
}
