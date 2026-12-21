import s from './WhoRedesign.module.css';
import { Paths, type LocaleProps, type AboutCopy } from './shared';

export default function Fees({
  isAr,
  lang,
  heading,
  copy,
}: LocaleProps & { heading: string; copy: AboutCopy['cta'] }) {
  const fees = [
    [
      isAr ? 'الشركات' : 'Companies',
      isAr ? 'مجاناً' : 'Free to use',
      isAr
        ? 'لا توجد رسوم على الشركة مقابل التشخيص والبحث والتقييم والمطابقة.'
        : 'No fee to your organisation for diagnosis, search, evaluation or matching.',
    ],
    [
      isAr ? 'المزودون' : 'Providers',
      isAr ? 'الرسوم بعد إغلاق الصفقة' : 'Fee after a closed deal',
      isAr
        ? 'لا رسوم مسبقة ولا اشتراك شهري. تُستحق رسوم PontLook فقط بعد إغلاق صفقة.'
        : 'No upfront fees and no monthly retainer. PontLook’s fee applies only after a deal is closed.',
    ],
  ];
  return (
    <>
      <section className={s.fees} id="fees">
        <div className={s.wrap}>
          <h2 data-rv="">{heading}</h2>
          <p className={s.note} data-rv="">
            {isAr
              ? 'خدمة المطابقة مجانية للشركات. تتعاقد الشركة مع مزود التدريب المختار وتدفع له مباشرة. يدفع مزودو التدريب PontLook فقط بعد إغلاق صفقة مع شركة تم التقديم إليها.'
              : 'The matching service is free for companies. Your organisation contracts with and pays the selected training provider directly. Training providers pay PontLook only after a deal with an introduced company is closed.'}
          </p>
          <ol>
            {fees.map(([label, title, body]) => (
              <li key={title} data-rv="">
                <div className={s.label}>{label}</div>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={s.end} data-rv="">
        <div className={s.wrap}>
          <h2>{copy.ctaHeading}</h2>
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
