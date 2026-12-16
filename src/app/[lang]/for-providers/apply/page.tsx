import type { Metadata } from 'next';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import ProviderApplicationWizard from '@/components/providers/ProviderApplicationWizard';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'طلب الانضمام لشبكة مزودي التدريب | PontLook'
    : 'Apply to Join the Training Provider Network | PontLook';
  const description = isAr
    ? 'قدم طلب انضمام مؤسستك التدريبية لشبكة بونت لوك واستقبل فرصاً تدريبية مؤكدة من كبرى الشركات في السعودية والإمارات بدون اشتراكات دورية.'
    : 'Apply to join the PontLook provider network. Receive verified enterprise training demand from decision makers in Saudi Arabia and the UAE with zero retainers.';

  return {
    title: {
      absolute: title,
    },
    description,
    icons: providerIcons,
    alternates: constructAlternates(lang, 'for-providers/apply'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/for-providers/apply`,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: '/images/brand/og-providers.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/brand/og-providers.png'],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function ProviderApplyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const providerSchema = buildProviderNetworkSchema({
    lang,
    canonicalUrl: `https://pontlook.com/${lang}/for-providers/apply`,
  });

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      className="relative min-h-screen overflow-x-clip bg-[#F8F7F4] pb-16 pt-24 text-[#0B0B0C] sm:pt-28"
    >
      {/* Search Engine & Rich Snippets Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(providerSchema) }}
      />
      {/* Soft warm ambient accent */}
      <div
        className="pointer-events-none absolute -top-24 start-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF5C00]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <ProviderApplicationWizard lang={lang} isAr={isAr} />
    </div>
  );
}
