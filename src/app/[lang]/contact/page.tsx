import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import s from '@/components/contact/Contact.module.css';
import { getDictionary } from '@/i18n';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';

import { constructAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'تواصل مع PontLook | وكالة مطابقة التدريب المؤسسي'
    : 'Contact PontLook | Corporate Training Matchmaking Agency';
  const description = isAr
    ? 'تواصل مع فريق PontLook بخصوص احتياج تدريبي لشركتك، أو تسجيل مزود تدريب، أو أي سؤال حول خدمة المطابقة.'
    : 'Contact PontLook about a training need for your company, registering as a training provider, or any question about the matching service.';

  const alternates = constructAlternates(lang, 'contact');
  return {
    title: {
      absolute: title,
    },
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-main.png',
          secureUrl: 'https://pontlook.com/images/brand/og-main.png',
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const { contact } = await getDictionary(lang);

  return (
    <section className={s.contact} aria-labelledby="contact-title">
      <div className={s.layout}>
        <div className={s.intro}>
          <div className={s.eyebrow}>{contact.chip}</div>
          <h1 id="contact-title">
            {contact.title} <em>{contact.accent}</em>
          </h1>
          <p>{contact.subtitle}</p>
          <a href={`mailto:${contact.emailLabel}`} dir="ltr">
            {contact.emailLabel}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 19 19 5M6 5h13v13" />
            </svg>
          </a>
          <svg className={s.flight} viewBox="0 0 530 195" fill="none" aria-hidden="true">
            {Array.from({ length: 32 }, (_, i) => (
              <path
                key={i}
                stroke="#ff7429"
                strokeWidth=".9"
                d={`M-350 ${175 - i * 6} C-40 ${-190 + i * 8} 148 ${345 - i * 6} 385 ${68 + i * 0.42}`}
              />
            ))}
            <g className={s.plane}>
              <path fill="#fff9eb" d="M346 56 487 7 423 118 398 78Z" />
              <path fill="#ff7225" d="M398 78 487 7 382 71 382 102Z" />
              <path fill="#c84500" d="M382 102 398 78 405 89Z" />
            </g>
          </svg>
        </div>
        <ContactForm isAr={isArabicLocale(lang)} />
      </div>
    </section>
  );
}
