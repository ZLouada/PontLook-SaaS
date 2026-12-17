import Link from 'next/link';
import styles from './ProvidersPage.module.css';

const heroCopy = {
  en: {
    eyebrow: 'For training providers',
    heading: 'Connect with companies looking for',
    emphasis: 'training services',
    lead: 'Corporate training matchmaking across Saudi Arabia, the UAE, and the GCC. We introduce you to companies whose training needs fit your expertise.',
    apply: 'Apply as a provider',
    learn: 'See how it works',
    requirements: 'Incoming requirements',
    illustrative: 'Illustrative',
    status: 'Defined demand',
    decision: 'Decision maker involved',
    caption: 'You see this before you engage.',
    stamp: 'No joining fee',
    rows: [
      ['Digital skills', 'Cross-functional teams', 'Blended', 'Riyadh'],
      ['Onboarding programme', 'New joiners', 'In person', 'Abu Dhabi'],
      ['Compliance training', 'Operations staff', 'Virtual', 'Jeddah'],
      ['Customer service training', 'Frontline teams', 'Blended', 'Dubai'],
    ],
    facts: [
      ['No upfront fees', 'There is no joining fee.'],
      ['No monthly retainer', 'Nothing to pay to stay in the network.'],
      ['Paid only after a deal closes', 'PontLook’s fee is triggered by a closed deal.'],
    ],
  },
  ar: {
    eyebrow: 'لمزودي التدريب',
    heading: 'تواصل مع شركات تبحث عن',
    emphasis: 'خدمات التدريب',
    lead: 'نربط الشركات بمزودي التدريب في السعودية والإمارات ودول الخليج. نعرّفك بشركات تتوافق احتياجاتها التدريبية مع خبراتك.',
    apply: 'قدّم كمزود تدريب',
    learn: 'تعرّف على آلية العمل',
    requirements: 'الاحتياجات الواردة',
    illustrative: 'أمثلة توضيحية',
    status: 'طلب واضح',
    decision: 'صانع القرار مشارك',
    caption: 'تطّلع على هذه التفاصيل قبل بدء التواصل.',
    stamp: 'بلا رسوم انضمام',
    rows: [
      ['المهارات الرقمية', 'فرق متعددة التخصصات', 'مدمج', 'الرياض'],
      ['برنامج تأهيل الموظفين', 'الموظفون الجدد', 'حضوري', 'أبوظبي'],
      ['التدريب على الامتثال', 'فرق العمليات', 'افتراضي', 'جدة'],
      ['التدريب على خدمة العملاء', 'فرق الخطوط الأمامية', 'مدمج', 'دبي'],
    ],
    facts: [
      ['لا رسوم مقدمة', 'الانضمام إلى الشبكة مجاني.'],
      ['لا اشتراك شهري', 'البقاء في الشبكة مجاني.'],
      ['الدفع بعد إتمام الصفقة فقط', 'تُستحق رسوم PontLook عند إتمام الصفقة.'],
    ],
  },
};

interface ProvidersHeroProps {
  isAr: boolean;
  lang: string;
}

export default function ProvidersHero({ isAr, lang }: ProvidersHeroProps) {
  const copy = isAr ? heroCopy.ar : heroCopy.en;

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.wrap}>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1 className={styles.heroTitle}>{copy.heading}{' '}<span>{copy.emphasis}</span></h1>
            <p className={styles.lead}>{copy.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={`/${lang}/for-providers/apply`}>
                {copy.apply}<span aria-hidden="true">{isAr ? '←' : '→'}</span>
              </Link>
              <a className={styles.textLink} href="#dna">{copy.learn}</a>
            </div>
          </div>
          <div className={styles.ledger}>
            <div className={styles.ledgerHeader}>
              <h2>{copy.requirements}</h2>
              <span className={styles.badge}>{copy.illustrative}</span>
            </div>
            <ul className={styles.requirements}>
              {copy.rows.map(([title, audience, format, location]) => (
                <li key={title} className={styles.requirement}>
                  <div className={styles.requirementTop}>
                    <h3>{title}</h3>
                    <span className={styles.badge}>{copy.status}</span>
                  </div>
                  <ul className={styles.tags}>
                    {[audience, format, location].map((item) => <li key={item}>{item}</li>)}
                    <li className={styles.decision}>{copy.decision}</li>
                  </ul>
                </li>
              ))}
            </ul>
            <p className={styles.ledgerCaption}>{copy.caption}</p>
            <span className={styles.stamp} aria-hidden="true">{copy.stamp}</span>
          </div>
        </div>
        <dl className={styles.facts}>
          {copy.facts.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
