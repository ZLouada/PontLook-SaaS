import Image from 'next/image';
import { Paths, type AboutCopy, type LocaleProps } from './shared';
import s from './WhoRedesign.module.css';

export default function Hero({ copy, lang, isAr }: LocaleProps & { copy: AboutCopy['hero'] }) {
  return (
    <section id="hero" className={s.hero}>
      <div className={s.mast}>
        <p className={s.label}>{copy.eyebrow}</p>
        <h1>
          <bdi dir="ltr">
            PontLook<span>.</span>
          </bdi>
          <span className="sr-only">
            {isAr ? ' وكالة ربط الشركات بمزودي التدريب المؤسسي' : ' A corporate training matchmaking agency'}
          </span>
        </h1>
        <p className={s.deck}>
          {isAr
            ? 'نربط الشركات في الخليج بمزوّدي التدريب القادرين على تطوير المهارات التي تحتاجها فرقها.'
            : 'We connect companies across the Gulf with training providers who can teach the skills their teams need.'}
        </p>
        <Paths lang={lang} company={copy.primaryCta} provider={copy.secondaryCta} section="who_we_are_hero" />
      </div>
      <div className={s.landscape}>
        <Image src="/images/who-we-are/crossing.webp" alt="" width={2172} height={724} priority unoptimized />
      </div>
    </section>
  );
}
