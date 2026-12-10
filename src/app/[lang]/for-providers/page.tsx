import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import ProvidersHero from '@/components/providers/ProvidersHero';
import ProvidersDna from '@/components/providers/ProvidersDna';
import ProvidersModel from '@/components/providers/ProvidersModel';
import RevealObserver from '@/components/who-we-are/RevealObserver';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'فرص التدريب المؤسسي في الخليج | PontLook لمزودي التدريب'
    : 'Corporate Training Opportunities in the GCC | PontLook for Providers';
  const description = isAr
    ? 'انضم إلى شبكة مزودي PontLook وتواصل مع شركات تبحث عن تدريب مؤسسي في السعودية والإمارات ودول الخليج. بدون اشتراكات شهرية - ادفع فقط بعد إغلاق الصفقة.'
    : 'Join the PontLook provider network and connect with companies seeking corporate training in KSA, the UAE, and the GCC. Zero monthly retainers - pay only after a deal is closed.';

  return {
    title: {
      absolute: title,
    },
    description,
    icons: providerIcons,
    alternates: constructAlternates(lang, 'for-providers'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/for-providers`,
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

  const providerSchema = buildProviderNetworkSchema({
    lang: isAr ? 'ar' : 'en',
    canonicalUrl: `https://pontlook.com/${lang}/for-providers`,
  });

  return (
    <div className="providers-page min-h-screen touch-pan-y bg-black font-sans text-[#A8A8B3] selection:bg-[#FF6A1A] selection:text-white">
      {/* Search Engine & Rich Snippets Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(providerSchema) }}
      />

      <RevealObserver rootSelector=".providers-page" />

      {/* 1. LIGHT HERO */}
      <ProvidersHero isAr={isAr} lang={lang} />

      {/* 2. DNA INTRO + PINNED HELIX */}
      <ProvidersDna isAr={isAr} />

      {/* 3. THE MODEL IN PLAIN TERMS */}
      <ProvidersModel isAr={isAr} />

      {/* 4. PROVIDER APPLICATION CTA */}
      <section
        id="provider-application-form"
        className="border-t border-white/[0.12] pb-[70px] pt-[110px] text-center"
      >
        <div className="rv mx-auto w-full max-w-[1120px] px-6">
          <p className="mb-[22px] text-sm font-medium text-[#FF6A1A]">
            {isAr ? 'الخطوة التالية' : 'The next step'}
          </p>
          <h2 className="mx-auto mb-4 max-w-[13em] font-heading text-[clamp(32px,4.6vw,56px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {isAr
              ? 'هل أنت مستعد للتقديم إلى شبكة مزودي PontLook؟'
              : 'Ready to apply to the PontLook provider network?'}
          </h2>
          <p className="mx-auto mb-[30px] max-w-[34em] text-base leading-[1.7]">
            {isAr
              ? 'شاركنا مجالات تدريب مؤسستك ومؤهلاتها وقدراتها على التنفيذ. نراجع الطلبات لمدى ملاءمتها للاحتياجات التدريبية التي ندعمها.'
              : 'Share your organisation’s training focus, credentials, and delivery capabilities. We review applications for relevance to the training needs we support.'}
          </p>
          <Link
            href={`/${lang}/for-providers/apply`}
            className="inline-flex items-center justify-center rounded-full border border-white bg-white px-7 py-[15px] text-[15px] font-semibold text-black transition-colors hover:bg-[#D8D8DC]"
          >
            {isAr ? 'قدّم كمزود تدريب' : 'Apply as a provider'}
          </Link>
        </div>
      </section>
    </div>
  );
}
