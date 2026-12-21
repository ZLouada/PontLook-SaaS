import ProviderFeeTimeline from './ProviderFeeTimeline';
import styles from './ProvidersPage.module.css';

export default function ProvidersModel({ isAr, heading }: { isAr: boolean; heading: string }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const stages = isAr
    ? ['التقديم', 'التعارف', 'العرض', 'إتمام الصفقة', 'استحقاق الرسوم']
    : ['Application', 'Introduction', 'Proposal', 'Deal closes', 'Fee due'];
  return (
    <section id="model" className={`${styles.wrap} ${styles.model}`} data-reveal="">
      <div className={styles.priceGrid}>
        <div>
          <p className={styles.eyebrow}>{t('Provider fees', 'رسوم المزوّد')}</p>
          <h2>{heading}</h2>
        </div>
        <div>
          <p className={styles.lead}>
            {t(
              'There’s no fee to join and no monthly retainer. You owe PontLook a fee only when you close a deal with a company we introduced.',
              'لا رسوم للانضمام ولا اشتراك شهري. تستحق رسوم بونت لوك فقط عند إتمام صفقة مع شركة عرّفناك بها.'
            )}
          </p>
          <p>
            {t(
              'The company contracts with you and pays you directly for the training.',
              'تتعاقد الشركة معك وتدفع لك مقابل التدريب مباشرةً.'
            )}
          </p>
        </div>
      </div>
      <div id="fee">
        <ProviderFeeTimeline stages={stages} label={t('When a fee applies', 'متى تستحق الرسوم')} />
      </div>
    </section>
  );
}
