import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import ProviderApplicationWizard from '@/components/providers/ProviderApplicationWizard';
import { ArrowLeft } from '@/components/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('for-providers/apply', lang);

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    icons: providerIcons,
    alternates: constructAlternates(lang, 'for-providers/apply'),
    robots: getPageRobots('for-providers/apply'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://pontlook.com/${lang}/for-providers/apply`,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-providers.png',
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: ['https://pontlook.com/images/brand/og-providers.png'],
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
  const seo = getSeoCopy('for-providers/apply', lang);

  const providerSchema = buildProviderNetworkSchema({
    lang,
    canonicalUrl: `https://pontlook.com/${lang}/for-providers/apply`,
  });

  const summary = isAr
    ? [
        {
          title: seo.h2[0],
          desc: 'اسم مؤسستكم، وموقعها الإلكتروني، ومسؤول التواصل، وسنوات الخبرة في التدريب المؤسسي.',
        },
        {
          title: seo.h2[1],
          desc: 'مجالات التدريب التي تقدمونها، وطرق التنفيذ، والأسواق التي تغطونها، وأحجام المجموعات.',
        },
      ]
    : [
        {
          title: seo.h2[0],
          desc: 'Your organisation name, website, contact person and years operating in corporate training.',
        },
        {
          title: seo.h2[1],
          desc: 'The training areas you offer, delivery formats, markets covered and typical cohort sizes.',
        },
      ];

  const afterSteps = isAr
    ? [
        {
          title: 'مراجعة الطلب',
          desc: 'نراجع المعلومات التي شاركتموها عن مؤسستكم وخدماتها.',
        },
        {
          title: 'متابعة أولية',
          desc: 'نتواصل معكم لمناقشة مجالات التدريب وقدرة التنفيذ.',
        },
        {
          title: 'الخطوات التالية',
          desc: 'إذا كان هناك توافق مع طلبات الشركات، نوضح كيفية التواصل والرسوم.',
        },
      ]
    : [
        {
          title: 'Application review',
          desc: 'We review the information you shared about your organisation and services.',
        },
        {
          title: 'Follow-up conversation',
          desc: 'We contact you to discuss your training areas and delivery capacity.',
        },
        {
          title: 'Next steps',
          desc: 'If there is a fit with company requests, we explain how introductions and fees work.',
        },
      ];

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
      <div
        className="pointer-events-none absolute -top-24 start-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF5C00]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
          <Link
            href={`/${lang}/for-providers`}
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-600 transition-colors hover:text-[#0B0B0C]"
          >
            <ArrowLeft size={15} className="rtl:-scale-x-100" />
            <span>{isAr ? 'العودة إلى صفحة مزودي التدريب' : 'Back to For Providers'}</span>
          </Link>
        </div>

        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-3.5 py-1.5 font-sans text-xs font-semibold text-[#C2410C]">
            <span>{isAr ? 'لمزودي التدريب' : 'For training providers'}</span>
          </span>

          <h1 className="text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-4xl md:text-5xl">
            {seo.h1}
          </h1>

          <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {isAr
              ? 'شاركنا معلومات مؤسستكم ومجالات التدريب التي تقدمونها. لا توجد رسوم مسبقة، وتُستحق رسوم PontLook على المزود فقط بعد إتمام صفقة.'
              : 'Share your organisation’s details and the training areas you deliver. There are no upfront fees; PontLook’s provider-side fee applies only after a deal closes.'}
          </p>
        </header>

        {/* Approved H2 sections covering the form */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          {summary.map((item) => (
            <section
              key={item.title}
              className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <h2 className="font-heading text-lg font-bold tracking-tight text-[#0B0B0C] sm:text-xl">
                {item.title}
              </h2>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-600">{item.desc}</p>
            </section>
          ))}
        </div>

        <ProviderApplicationWizard lang={lang} isAr={isAr} />

        <section className="mt-12 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
            {seo.h2[2]}
          </h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {afterSteps.map((step, index) => (
              <li key={step.title} className="rounded-2xl bg-[#F8F7F4] p-5">
                <span className="font-mono text-xs font-bold text-[#FF5C00]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-heading text-base font-semibold tracking-tight text-[#0B0B0C]">
                  {step.title}
                </h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-600">{step.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
            {seo.h2[3]}
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {isAr
              ? 'لا توجد رسوم انضمام أو اشتراك شهري. تُستحق رسوم PontLook على المزود فقط عند إغلاق صفقة مع شركة تم التقديم إليها. تتعاقد الشركة مع المزود وتدفع له مباشرة مقابل التدريب.'
              : 'There is no joining fee and no monthly retainer. PontLook’s provider-side fee is charged only when a deal with an introduced company is closed. The company contracts with and pays the provider directly for the training.'}
          </p>
        </section>
      </div>
    </div>
  );
}
