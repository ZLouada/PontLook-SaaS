import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import ProvidersHero from '@/components/providers/ProvidersHero';
import ProvidersDna from '@/components/providers/ProvidersDna';
import ProvidersModel from '@/components/providers/ProvidersModel';
import ProvidersFit from '@/components/providers/ProvidersFit';
import styles from '@/components/providers/ProvidersPage.module.css';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const seo = getSeoCopy('for-providers', lang);
  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'for-providers');
  return {
    title: {
      absolute: title,
    },
    description,
    icons: providerIcons,
    alternates,
    robots: getPageRobots('for-providers'),
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-providers.png',
          secureUrl: 'https://pontlook.com/images/brand/og-providers.png',
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://pontlook.com/images/brand/og-providers.png'],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function ForProvidersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('for-providers', lang);

  const providerSchema = buildProviderNetworkSchema({
    lang: isAr ? 'ar' : 'en',
    canonicalUrl: constructAlternates(lang, 'for-providers').canonical,
  });

  return (
    <div className={styles.page} data-nav-theme="light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(providerSchema) }}
      />

      <ProvidersHero isAr={isAr} lang={lang} />
      <ProvidersDna isAr={isAr} />
      <ProvidersModel isAr={isAr} />
      <ProvidersFit isAr={isAr} lang={lang} />

      <section id="provider-application-form" className={styles.wrap}>
        <div className={styles.next}>
          <p className={styles.eyebrow}>{isAr ? 'الخطوة التالية' : 'The next step'}</p>
          <h2 className={styles.heading}>{seo.h2[3]}</h2>
          <p className={styles.lead}>
            {isAr
              ? 'شاركنا مجالات تدريب مؤسستك وقدرتها على التنفيذ. نراجع الطلبات لمدى ملاءمتها للاحتياجات التدريبية التي ندعمها.'
              : 'Share your organisation’s training focus and delivery capabilities. We review applications for relevance to the training needs we support.'}
          </p>
          <Link className={styles.button} href={`/${lang}/for-providers/apply`}>
            {isAr ? 'قدّم كمزود تدريب' : 'Apply as a provider'}
            <span aria-hidden="true">{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </section>

      <section className={styles.contact} data-nav-theme="dark">
        <div className={styles.wrap}>
          <h2>{isAr ? 'مستعد لمناقشة أهدافك التدريبية؟' : 'Ready to discuss your training objectives?'}</h2>
          <p className={styles.lead}>
            {isAr
              ? 'تحدث مع فريق PontLook للتعرّف على آلية ربط الشركات بمزودي التدريب أو للانضمام إلى شبكة المزودين.'
              : 'Speak with the PontLook team about finding a training provider or joining the provider network.'}
          </p>
          <Link className={styles.button} href={`/${lang}/contact`}>
            {isAr ? 'احجز موعداً للتحدث' : 'Book a conversation'}
          </Link>
        </div>
      </section>
    </div>
  );
}
