import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2, FileText, Handshake } from '@/components/icons';
import MultiStepFunnel from '@/components/funnel/MultiStepFunnel';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('find-training/request', lang);

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates: constructAlternates(lang, 'find-training/request'),
    robots: getPageRobots('find-training/request'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://pontlook.com/${lang}/find-training/request`,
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
          alt: seo.title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

function FunnelLoadingFallback() {
  return (
    <div className="w-full space-y-4">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="flex animate-pulse flex-col space-y-3">
          <div className="h-4 w-40 rounded-full bg-neutral-200" />
          <div className="h-5 w-64 rounded-full bg-neutral-100" />
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex animate-pulse flex-col space-y-4">
          <div className="h-6 w-48 rounded-full bg-neutral-200" />
          <div className="h-4 w-72 rounded-full bg-neutral-100" />
          <div className="mt-4 h-40 w-full rounded-2xl bg-neutral-100" />
        </div>
      </div>
    </div>
  );
}

export default async function FindTrainingRequestPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.findTraining;
  const seo = getSeoCopy('find-training/request', lang);

  const needs = isAr
    ? [
        'هدف التدريب والنتيجة المطلوبة',
        'الفئة المستهدفة وحجم المشاركين',
        'أسلوب التنفيذ والموقع والجدول الزمني',
        'مجال التدريب أو الشهادة المطلوبة إن وجدت',
      ]
    : [
        'The training objective and outcome you need',
        'The audience and expected number of participants',
        'Preferred format, location and timeline',
        'Training area or certification if required',
      ];

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      className="relative min-h-screen overflow-x-clip bg-[#F8F7F4] pb-16 pt-24 text-[#0B0B0C] sm:pt-28"
    >
      <div
        className="pointer-events-none absolute -top-24 start-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF5C00]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="container-site mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
          <Link
            href={`/${lang}/find-training`}
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-600 transition-colors hover:text-[#0B0B0C]"
          >
            <ArrowLeft size={15} className="rtl:-scale-x-100" />
            <span>{isAr ? 'العودة إلى صفحة العثور على التدريب' : 'Back to Find Training'}</span>
          </Link>

          <span className="rounded-full border border-neutral-200 bg-white px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-600 sm:text-xs">
            {isAr ? 'طلب مطابقة تدريبية' : 'Training match request'}
          </span>
        </div>

        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-3.5 py-1.5 font-sans text-xs font-semibold text-[#C2410C]">
            <Building2 size={14} />
            <span>{isAr ? 'للشركات' : 'For companies'}</span>
          </span>

          <h1 className="text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-4xl md:text-5xl">
            {seo.h1}
          </h1>

          <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {copy.intro}
          </p>
        </header>

        {/* H2 1: What we need from you */}
        <section className="mb-8 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF1E8] text-[#FF5C00]">
              <FileText size={21} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
                {seo.h2[0]}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'شاركنا المعلومات الأساسية عن منشأتك واحتياجها التدريبي. أي تفاصيل إضافية تساعدنا على فهم النطاق يمكن إضافتها في الخطوة الأخيرة.'
                  : 'Share the basics about your organisation and its training need. You can add any extra context in the final step.'}
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {needs.map((need) => (
                  <li key={need} className="flex items-start gap-2.5 font-sans text-sm text-neutral-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5C00]" aria-hidden="true" />
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Form */}
        <Suspense fallback={<FunnelLoadingFallback />}>
          <MultiStepFunnel initialLang={lang} />
        </Suspense>

        {/* H2 2: What happens after you submit */}
        <section className="mt-12 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
            {seo.h2[1]}
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {copy.after.intro}
          </p>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {copy.after.steps.map((step, index) => (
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

        {/* H2 3: Free for companies */}
        <section className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF1E8] text-[#FF5C00]">
              <Handshake size={21} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
                {seo.h2[2]}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {copy.gcc.body}
              </p>
              <Link
                href={`/${lang}/faq`}
                className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#FF5C00] transition-colors hover:text-[#E65200]"
              >
                <span>{copy.faqLink}</span>
                <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
