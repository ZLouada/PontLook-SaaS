import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Building2, BadgeCheck, BadgeDollarSign, Clock } from '@/components/icons';
import MultiStepFunnel from '@/components/funnel/MultiStepFunnel';
import TextReveal from '@/components/shared/TextReveal';
import IconFrame from '@/components/shared/IconFrame';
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
    ? 'طلب عروض تدريبية مخصصة للشركات | PontLook'
    : 'Request Corporate Training Proposals | PontLook';
  const description = isAr
    ? 'اطرح متطلبات تدريب فريقك، وستشخّص PontLook احتياجك وتقيّم مزودي تدريب مؤسسي موثوقين وترتّب تقديمات مركزة مجاناً للشركات. يستغرق النموذج نحو دقيقتين.'
    : 'Submit your corporate training requirement. PontLook diagnoses the need, evaluates vetted corporate training providers, and arranges curated introductions free for companies. The form takes about two minutes.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'find-training/request'),
    openGraph: {
      title,
      description,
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
          alt: title,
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

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      className="relative min-h-screen overflow-x-clip bg-[#F8F7F4] pb-16 pt-24 text-[#0B0B0C] sm:pt-28"
    >
      {/* Soft warm ambient accents */}
      <div
        className="pointer-events-none absolute -top-24 start-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF5C00]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="container-site mx-auto max-w-4xl px-4 sm:px-6">
        {/* Top Navigation Bar */}
        <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
          <Link
            href={`/${lang}/find-training`}
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-600 transition-colors hover:text-[#0B0B0C]"
          >
            <ArrowLeft size={15} className="rtl:-scale-x-100" />
            <span>{isAr ? 'العودة لنظرة عامة' : 'Back to Training Overview'}</span>
          </Link>

          <span className="rounded-full border border-neutral-200 bg-white px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-600 sm:text-xs">
            {isAr ? 'طلب تدريب مؤسسي' : 'Enterprise Intake'}
          </span>
        </div>

        {/* Header Intro */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-3.5 py-1.5 font-sans text-xs font-semibold text-[#C2410C]">
            <Building2 size={14} />
            <span>{isAr ? 'خدمة مجانية 100% للشركات' : '100% Free for Enterprises'}</span>
          </span>

          <TextReveal
            as="h1"
            text={isAr ? 'حدد متطلبات التدريب المؤسسي' : 'Define Your Workforce Training Scope'}
            onScroll={false}
            className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-4xl md:text-5xl"
          />

          <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {isAr
              ? 'أكمل النموذج في نحو دقيقتين. نشخّص احتياجك، ونقيّم مزودي تدريب مؤسسي موثوقين، ونرتّب تقديمات مركزة.'
              : 'Complete this short questionnaire in about two minutes. We diagnose your requirement, evaluate vetted providers, and arrange curated introductions.'}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 font-sans text-xs font-medium text-neutral-700">
            <span className="inline-flex items-center gap-2">
              <IconFrame variant="brand" size="xs">
                <BadgeDollarSign size={14} strokeWidth={1.75} />
              </IconFrame>
              <span>{isAr ? 'صفر تكلفة للشركات' : '$0 Cost for Buyers'}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <IconFrame variant="brand" size="xs">
                <Clock size={14} strokeWidth={1.75} />
              </IconFrame>
              <span>{isAr ? 'نحو دقيقتين' : 'About two minutes'}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <IconFrame variant="brand" size="xs">
                <BadgeCheck size={14} strokeWidth={1.75} />
              </IconFrame>
              <span>{isAr ? 'سرية تامة ومضمونة' : 'Strict Confidentiality'}</span>
            </span>
          </div>
        </div>

        {/* Multi-Step Intake Funnel */}
        <Suspense fallback={<FunnelLoadingFallback />}>
          <MultiStepFunnel initialLang={lang} />
        </Suspense>

        {/* Trust Footnotes */}
        <div className="mt-6 grid grid-cols-1 gap-3 text-center sm:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-sm">
            <div className="font-sans text-xs font-semibold text-neutral-700">
              {isAr ? 'مزودون تمت مراجعتهم' : 'Providers Reviewed'}
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-sm">
            <div className="font-sans text-xs font-semibold text-neutral-700">
              {isAr ? 'بدون أي التزام بالشراء' : 'No obligation to buy'}
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-sm">
            <div className="font-sans text-xs font-semibold text-neutral-700">
              {isAr ? 'متوافق مع حماية البيانات' : 'KSA PDPL Aligned'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
