import s from './WhoRedesign.module.css';
import type { LocaleProps } from './shared';
import TrackedLink from '@/components/home/TrackedLink';
import { ArrowRight } from '@/components/icons';

export default function Role({ heading, lang, isAr }: LocaleProps & { heading: string }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const entries = [
    [
      t('PontLook', 'بونت لوك'),
      t('Finds the right people to talk to', 'نبحث عن الشركاء المناسبين'),
      t(
        'We clarify the brief, research providers and review their credentials and delivery capacity. We arrange introductions directly. We never sell lists of contacts.',
        'نوضّح الطلب ونبحث عن المزوّدين ونراجع مؤهلاتهم وقدرتهم على التنفيذ. نرتّب التواصل المباشر ولا نبيع قوائم جهات الاتصال.'
      ),
    ],
    [
      t('Your company', 'شركتك'),
      t('Chooses the training partner', 'تختار شريك التدريب'),
      t(
        'You compare proposals, meet the trainers and make the final choice. You agree on the scope, pricing and contract directly with your chosen provider.',
        'تقارن العروض وتقابل المدرّبين وتتخذ القرار النهائي. تتفق على نطاق العمل والسعر والعقد مباشرةً مع المزوّد الذي تختاره.'
      ),
    ],
    [
      t('The provider', 'مزوّد التدريب'),
      t('Designs and delivers the programme', 'يصمّم البرنامج ويقدّمه'),
      t(
        'The training firm proposes the approach, assigns the trainers and delivers the sessions. Our role ends at the introduction.',
        'تقترح جهة التدريب المنهج وتختار المدرّبين وتقدّم الجلسات. وينتهي دورنا عند ترتيب التعارف.'
      ),
    ],
  ];
  return (
    <section className={s.role} id="our-role">
      <div className={`${s.wrap} ${s.roleGrid}`}>
        <div data-rv="">
          <p className={s.label}>{t('Our role', 'دورنا')}</p>
          <h2>{heading}</h2>
          <p>
            {t(
              'We’re a corporate training matchmaking agency. Our team manages the search and the introduction for both sides.',
              'نحن وكالة متخصصة في الربط بين الشركات ومزوّدي التدريب المؤسسي. يدير فريقنا عملية البحث والتعارف للطرفين.'
            )}
          </p>
          <TrackedLink
            section="who_we_are_role"
            label={t('Talk to us', 'تواصل معنا')}
            href={`/${lang}/contact`}
            locale={lang}
            className={s.inline}
          >
            {t('Talk to us', 'تواصل معنا')}
            <ArrowRight size={18} aria-hidden />
          </TrackedLink>
        </div>
        <ol className={s.roles}>
          {entries.map(([name, title, desc], i) => (
            <li data-rv="" key={title}>
              <span className={s.number} aria-hidden>
                0{i + 1}
              </span>
              <div>
                <p>{name}</p>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
