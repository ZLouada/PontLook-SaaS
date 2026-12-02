import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import GccProviderHero from '@/components/providers/GccProviderHero';
import GccProviderStory from '@/components/providers/GccProviderStory';
import GccProviderReveal from '@/components/providers/GccProviderReveal';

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
    ? 'انضم إلى شبكة مزودي PontLook وتواصل مع شركات تبحث عن تدريب مؤسسي في السعودية والإمارات ودول الخليج. بدون اشتراكات شهرية — ادفع فقط بعد إغلاق الصفقة.'
    : 'Join the PontLook provider network and connect with companies seeking corporate training in KSA, the UAE, and the GCC. Zero monthly retainers—pay only after a deal is closed.';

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
    <div className="bg-[#05070D] min-h-screen text-[#E6ECF8] font-sans selection:bg-[#3D7BFF] selection:text-white touch-pan-y">
      {/* Search Engine & Rich Snippets Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(providerSchema) }}
      />

      {/* 1. HERO PINNED 3D CANVAS & LEAD REVEAL */}
      <GccProviderHero isAr={isAr} />

      {/* 2. PINNED ABCD STORY NARRATIVE & MORPHING BLUEPRINT PANEL */}
      <GccProviderStory isAr={isAr} />

      {/* 3. WHITE CONTRAST CHARACTER-BY-CHARACTER REVEAL & PIPELINE TOGGLE */}
      <GccProviderReveal isAr={isAr} />

      {/* 4. PROVIDER APPLICATION CTA */}
      <section
        data-nav-light="true"
        data-nav-theme="light"
        className="relative z-10 border-t border-slate-200 bg-[#F8F7F4] px-5 py-16 text-center text-[#0F172A] sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF5C00]">
            {isAr ? 'الخطوة التالية' : 'The next step'}
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {isAr
              ? 'هل أنت مستعد للتقديم إلى شبكة مزودي PontLook؟'
              : 'Ready to apply to the PontLook provider network?'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {isAr
              ? 'شاركنا مجالات تدريب مؤسستك ومؤهلاتها وقدراتها على التنفيذ. نراجع الطلبات لمدى ملاءمتها للاحتياجات التدريبية التي ندعمها.'
              : 'Share your organisation’s training focus, credentials, and delivery capabilities. We review applications for relevance to the training needs we support.'}
          </p>
          <Link
            href={`/${lang}/for-providers/apply`}
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#FF5C00] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-[#E65200]"
          >
            {isAr ? 'قدّم كمزود تدريب' : 'Apply as a provider'}
          </Link>
        </div>
      </section>
    </div>
  );
}
