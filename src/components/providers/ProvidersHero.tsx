import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from '@/components/icons';
import styles from './ProvidersPage.module.css';

export default function ProvidersHero({ isAr, lang }: { isAr: boolean; lang: string }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  return (
    <section id="hero">
      <div className={styles.scene}>
        <picture className={styles.art}>
          <source
            type="image/webp"
            srcSet="/images/providers/gateway-640.webp 640w, /images/providers/gateway-960.webp 960w, /images/providers/gateway.webp 1254w"
            sizes="(max-width: 800px) 100vw, (max-width: 1020px) 50vw, 54vw"
          />
          <Image src="/images/providers/gateway.webp" width={1254} height={1254} loading="eager" fetchPriority="high" unoptimized alt="" />
        </picture>
        <div className={styles.wrap}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>{t('For training providers', 'لمزودي التدريب')}</p>
            <h1>
              {t('Connect with companies looking for ', 'تواصل مع شركات تبحث عن ')}
              <span>
                {t('training services', 'خدمات التدريب')}
                <i>.</i>
              </span>
            </h1>
            <p className={styles.lead}>
              {t(
                'Meet companies across the Gulf looking for the skills you teach. See the training brief before you decide to get involved.',
                'تعرّف على شركات خليجية تبحث عن خبرتك التدريبية. اطّلع على تفاصيل الطلب قبل أن تقرّر المشاركة.'
              )}
            </p>
            <div className={styles.actions}>
              <Link className={styles.button} href={`/${lang}/for-providers/apply`}>
                {t('Apply as a provider', 'قدّم كمزود تدريب')} <ArrowRight aria-hidden size={19} />
              </Link>
              <a className={styles.learn} href="#dna">
                {t('See how it works', 'تعرّف على آلية العمل')} <ArrowRight aria-hidden size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <ul className={styles.facts}>
        {[
          t('No joining fee', 'بلا رسوم انضمام'),
          t('No monthly retainer', 'بلا اشتراك شهري'),
          t('Fee only on closed deals', 'الرسوم عند إتمام الصفقة فقط'),
        ].map((label) => (
          <li key={label}>
            <Check size={20} aria-hidden />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
