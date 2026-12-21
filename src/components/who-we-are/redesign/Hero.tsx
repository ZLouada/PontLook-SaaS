import Image from 'next/image';
import { Paths, type AboutCopy, type LocaleProps } from './shared';
import s from './WhoRedesign.module.css';

const LABELS = {
  en: { need: 'Company need', fit: 'Provider fit', aligned: 'Aligned' },
  ar: { need: 'احتياج الشركة', fit: 'ملاءمة المزود', aligned: 'متوافق' },
};

export default function Hero({ copy, lang, isAr }: LocaleProps & { copy: AboutCopy['hero'] }) {
  const labels = isAr ? LABELS.ar : LABELS.en;
  return (
    <section id="hero" className={s.hero}>
      <div className={s.mast}>
        <p className={s.label}>{copy.eyebrow}</p>
        <h1>
          {copy.h1Lead} <span>{copy.h1Accent}</span>
        </h1>
        <p className={s.deck}>{copy.intro}</p>
        <Paths lang={lang} company={copy.primaryCta} provider={copy.secondaryCta} section="who_we_are_hero" />
      </div>
      <div className={s.landscape}>
        <Image src="/images/who-we-are/crossing.webp" alt="" width={2172} height={724} priority unoptimized />
      </div>
      <div className={s.alignment}>
        {[labels.need, labels.aligned, labels.fit].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </section>
  );
}
