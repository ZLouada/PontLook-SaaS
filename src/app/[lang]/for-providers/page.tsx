import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import ProviderMotion from '@/components/providers/ProviderMotion';
import { ArrowRight } from '@/components/icons';
import ProvidersHero from '@/components/providers/ProvidersHero';
import ProvidersDna from '@/components/providers/ProvidersDna';
import ProvidersModel from '@/components/providers/ProvidersModel';
import ProvidersFit from '@/components/providers/ProvidersFit';
import styles from '@/components/providers/ProvidersPage.module.css';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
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

export default async function ForProvidersPage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('for-providers', lang);

  const providerSchema = buildProviderNetworkSchema({
    lang: isAr ? 'ar' : 'en',
    canonicalUrl: constructAlternates(lang, 'for-providers').canonical,
  });

  return (
    <ProviderMotion isAr={isAr}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(providerSchema) }} />

      <ProvidersHero isAr={isAr} lang={lang} />
      <ProvidersDna isAr={isAr} heading={seo.h2[0]} />
      <ProvidersModel isAr={isAr} heading={seo.h2[1]} />
      <ProvidersFit isAr={isAr} heading={seo.h2[2]} />

      <section id="provider-application-form" className={styles.application} data-reveal="">
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true" fill="none">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${i * 14} Q${280 + i * 7} ${i * 9} ${350 + i * 7} 440 M1450 ${i * 14} Q${1160 - i * 7} ${i * 9} ${1090 - i * 7} 440`}
            />
          ))}
        </svg>
        <div className={styles.wrap}>
          <h2>{seo.h2[3]}</h2>
          <p className={styles.lead}>
            {isAr
              ? 'أخبرنا عن برامجك ومدرّبيك والأسواق التي تخدمها. نراجع كل طلب بحسب احتياجات الشركات التدريبية.'
              : 'Tell us what you teach, who delivers it and where you work. We review each application against the training needs of the companies we support.'}
          </p>
          <Link className={styles.button} href={`/${lang}/for-providers/apply`}>
            {isAr ? 'قدّم كمزود تدريب' : 'Apply as a provider'} <ArrowRight size={19} aria-hidden />
          </Link>
        </div>
      </section>
    </ProviderMotion>
  );
}
