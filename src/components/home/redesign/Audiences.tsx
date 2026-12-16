import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './HomeRedesign.module.css';

type TwoSidedCopy = Dictionary['twoSided'];

const EXPLORE = {
  en: {
    title: 'Explore PontLook',
    items: [
      { label: 'Find corporate training providers in the GCC', path: 'find-training' },
      { label: 'Join the corporate training provider network', path: 'for-providers' },
      { label: 'Learn who we are and how we operate', path: 'who-we-are' },
      { label: 'Read frequently asked questions', path: 'faq' },
      { label: 'Browse corporate training resources', path: 'resources' },
    ],
  },
  ar: {
    title: 'استكشف PontLook',
    items: [
      { label: 'ابحث عن مزودي تدريب مؤسسي في الخليج', path: 'find-training' },
      { label: 'انضم إلى شبكة مزودي التدريب المؤسسي', path: 'for-providers' },
      { label: 'تعرف من نحن وكيف نعمل', path: 'who-we-are' },
      { label: 'اقرأ الأسئلة الشائعة', path: 'faq' },
      { label: 'تصفح موارد التدريب المؤسسي', path: 'resources' },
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
    <section className={s.section} style={{ paddingTop: 20 }}>
      <div className={s.wrap}>
        <div className={s.two}>
          <div className={s.aud}>
            <span className={s.audBg} aria-hidden="true">
              01
            </span>
            <div className={s.mono}>{isAr ? 'للشركات' : 'For companies'}</div>
            <h3>{twoSided.buyerHeading}</h3>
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
            <h3>{twoSided.providerHeading}</h3>
            <p>{twoSided.providerBody}</p>
            <Link href={providerHref} className={`${s.btn} ${s.btnP}`}>
              {twoSided.providerCta} <Arrow />
            </Link>
          </div>
        </div>

        <div className={s.head} style={{ marginTop: 100 }}>
          <h2 className={s.h2}>{explore.title}</h2>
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
