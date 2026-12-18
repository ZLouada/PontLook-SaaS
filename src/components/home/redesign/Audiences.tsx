import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

type TwoSidedCopy = Dictionary['twoSided'];

const EXPLORE = {
  en: {
    title: 'Explore PontLook',
    items: [
      { label: 'Find corporate training providers', path: 'find-training' },
      { label: 'Join as a training provider', path: 'for-providers' },
      { label: 'About PontLook', path: 'who-we-are' },
      { label: 'Read frequently asked questions', path: 'faq' },
      { label: 'Browse L&D resources', path: 'resources' },
    ],
  },
  ar: {
    title: 'استكشف PontLook',
    items: [
      { label: 'ابحث عن مزودي تدريب مؤسسي', path: 'find-training' },
      { label: 'سجّل كمزود تدريب', path: 'for-providers' },
      { label: 'عن PontLook', path: 'who-we-are' },
      { label: 'اقرأ الأسئلة الشائعة', path: 'faq' },
      { label: 'تصفح موارد التعلم والتطوير', path: 'resources' },
    ],
  },
} as const;

function Arrow() {
  return (
    <svg className={s.ar} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

interface AudiencesProps {
  twoSided: TwoSidedCopy;
  lang: string;
  isAr: boolean;
}

export default function RedesignAudiences({ twoSided, lang, isAr }: AudiencesProps) {
  const explore = EXPLORE[isAr ? 'ar' : 'en'];
  const buyerHref = `/${lang}/find-training#request-form`;
  const providerHref = `/${lang}/for-providers#provider-application-form`;

  return (
    <section className={`${s.section} ${s.audiences}`} style={{ paddingTop: 20 }}>
      <div className={s.wrap}>
        <div className={s.two}>
          <div className={s.aud}>
            <span className={s.audBg} aria-hidden="true">
              01
            </span>
            <div className={s.mono}>{isAr ? 'للشركات' : 'For companies'}</div>
            <h2>{twoSided.buyerHeading}</h2>
            <p>{twoSided.buyerBody}</p>
            <Link href={buyerHref} className={`${s.btn} ${s.btnP}`}>
              {twoSided.buyerCta} <Arrow />
            </Link>
          </div>

          <div className={`${s.aud} ${s.audDk}`}>
            <span className={s.audBg} aria-hidden="true">
              02
            </span>
            <div className={s.mono}>{isAr ? 'لمزودي التدريب' : 'For providers'}</div>
            <h2>{twoSided.providerHeading}</h2>
            <p>{twoSided.providerBody}</p>
            <Link href={providerHref} className={`${s.btn} ${s.btnP}`}>
              {twoSided.providerCta} <Arrow />
            </Link>
          </div>
        </div>

        <div className={s.head} style={{ marginTop: 100 }}>
          <div className={s.h2}>{explore.title}</div>
        </div>

        <div className={s.ex}>
          {explore.items.map((item) => (
            <Link key={item.path} href={`/${lang}/${item.path}`}>
              {item.label}
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
