import { getSeoCopy } from '@/lib/seo/pages';
import styles from './ProvidersPage.module.css';

const modelCopy = {
  en: {
    eyebrow: 'The model',
    terms: [
      ['No upfront or monthly fees', 'There is no joining fee and no monthly retainer to remain in the network.'],
      ['Pay only after a deal is closed', 'PontLook’s provider-side fee is due only when you close a deal with a company we introduced.'],
      ['Built for the GCC', 'Focused on Saudi Arabia and the UAE, with wider GCC requests reviewed based on provider availability.'],
    ],
    feeLabel: 'Where the fee applies',
    feeTitle: 'Nothing is charged until the deal closes.',
    stages: ['Apply', 'Introduction', 'Proposal', 'Deal closed', 'Fee'],
  },
  ar: {
    eyebrow: 'نموذج العمل',
    terms: [
      ['لا رسوم مقدمة أو شهرية', 'لا رسوم للانضمام ولا اشتراك شهري للبقاء في الشبكة.'],
      ['الدفع بعد إتمام الصفقة فقط', 'تُستحق رسوم PontLook على المزود عند إتمام صفقة مع شركة عرّفناك بها.'],
      ['مصمم لدول الخليج', 'نركز على السعودية والإمارات، ونراجع طلبات بقية دول الخليج حسب توفر المزودين.'],
    ],
    feeLabel: 'متى تُستحق الرسوم؟',
    feeTitle: 'لا تُستحق أي رسوم إلا بعد إتمام الصفقة.',
    stages: ['التقديم', 'التعريف', 'العرض', 'إتمام الصفقة', 'الرسوم'],
  },
};

export default function ProvidersModel({ isAr }: { isAr: boolean }) {
  const copy = isAr ? modelCopy.ar : modelCopy.en;
  const { h2 } = getSeoCopy('for-providers', isAr ? 'ar' : 'en');

  return (
    <section id="model" className={styles.section}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 className={styles.heading}>{h2[1]}</h2>
        <ol className={styles.terms}>
          {copy.terms.map(([title, description], index) => (
            <li key={title}>
              <span className={styles.index} aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div id="fee" className={styles.fee}>
          <p className={styles.eyebrow}>{copy.feeLabel}</p>
          <h3>{copy.feeTitle}</h3>
          <ol className={styles.timeline} aria-label={copy.feeLabel}>
            {copy.stages.map((stage) => <li key={stage}>{stage}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
