import s from './WhoRedesign.module.css';
import { Paths, type LocaleProps, type AboutCopy } from './shared';

export default function Fees({
  isAr,
  lang,
  heading,
  copy,
}: LocaleProps & { heading: string; copy: AboutCopy['cta'] }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const flows = [
    [
      t('PontLook', 'بونت لوك'),
      t('Company', 'الشركة'),
      t('Free matching', 'مطابقة مجانية'),
      t(
        'Companies pay us nothing for defining the brief, finding providers, reviewing fit or arranging introductions.',
        'لا تدفع الشركات لنا أي رسوم مقابل تحديد الاحتياج أو البحث أو تقييم المزوّدين أو ترتيب اللقاءات.'
      ),
    ],
    [
      t('Company', 'الشركة'),
      t('Provider', 'المزوّد'),
      t('Training fee', 'تكلفة التدريب'),
      t(
        'The company signs directly with its chosen provider and pays that provider for the programme.',
        'تتعاقد الشركة مباشرةً مع المزوّد الذي تختاره وتدفع له تكلفة البرنامج.'
      ),
    ],
    [
      t('Provider', 'المزوّد'),
      t('PontLook', 'بونت لوك'),
      t('After a closed deal', 'بعد إتمام الصفقة'),
      t(
        'Providers pay us an agreed fee only when they close a deal with a company we introduced. There’s no joining fee or monthly retainer.',
        'يدفع لنا المزوّد الرسوم المتفق عليها فقط عند إتمام صفقة مع شركة عرّفناه بها. لا رسوم انضمام ولا اشتراك شهري.'
      ),
    ],
  ];
  return (
    <>
      <section className={s.fees} id="fees">
        <div className={s.wrap}>
          <p data-rv="" className={s.label}>
            {t('Our business model', 'نموذج عملنا')}
          </p>
          <h2 data-rv="">{heading}</h2>
          <ol>
            {flows.map(([from, to, title, body]) => (
              <li key={title} data-rv="">
                <div className={s.fromTo}>
                  <span>{from}</span>
                  <i aria-hidden />
                  <span className="sr-only">{t('to', 'إلى')}</span>
                  <span>{to}</span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={s.end} data-rv="">
        <div className={s.wrap}>
          <h2>{t('Let’s make the introduction.', 'لنرتّب اللقاء الأول.')}</h2>
          <Paths lang={lang} company={copy.companyCta} provider={copy.providerCta} section="who_we_are_next" />
        </div>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {Array.from({ length: 29 }, (_, i) => (
            <path
              key={i}
              d={`M-12 ${30 + i * 7}C310 ${240 - i * 4} 365 ${-32 + i * 7} 720 ${114 + i * 3}S1110 ${190 - i * 5} 1452 ${18 + i * 7}`}
            />
          ))}
        </svg>
      </section>
    </>
  );
}
