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
    <div className="w-full rounded-2xl border border-[#26282D] bg-[#0F1013] p-8 shadow-sm sm:p-12">
      <div className="flex animate-pulse flex-col items-center space-y-4">
        <div className="h-6 w-48 rounded-full bg-[#16171B]" />
        <div className="h-4 w-72 rounded-full bg-[#16171B]" />
        <div className="mt-8 h-64 w-full rounded-2xl bg-[#16171B]" />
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
    <div className="min-h-screen bg-black pt-24 sm:pt-28 pb-16 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute top-1/4 start-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-white/[0.02] blur-3xl -z-10 rounded-full" />
      <div className="pointer-events-none absolute top-10 start-1/4 w-[350px] h-[350px] bg-white/[0.01] blur-3xl -z-10 rounded-full" />

      <div className="container-site max-w-4xl mx-auto px-4 sm:px-6">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <Link
            href={`/${lang}/find-training`}
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} className="rtl:-scale-x-100" />
            <span>{isAr ? 'العودة لنظرة عامة' : 'Back to Training Overview'}</span>
          </Link>

          <span className="font-mono text-[11px] sm:text-xs text-neutral-300 font-semibold uppercase tracking-wider">
            {isAr ? 'طلب تدريب مؤسسي' : 'Enterprise Intake'}
          </span>
        </div>

        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16171B] border border-[#26282D] text-neutral-300 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] mb-3 shadow-xs">
            <Building2 size={13} className="text-white" />
            <span>{isAr ? 'خدمة مجانية 100% للشركات' : '100% Free for Enterprises'}</span>
          </span>

          <TextReveal
            as="h1"
            text={isAr ? 'حدد متطلبات التدريب المؤسسي' : 'Define Your Workforce Training Scope'}
            onScroll={false}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-heading tracking-tight leading-[1.1]"
          />

          <p className="mt-2 font-sans text-sm sm:text-base text-neutral-400 leading-relaxed">
            {isAr
              ? 'أكمل النموذج في نحو دقيقتين. نشخّص احتياجك، ونقيّم مزودي تدريب مؤسسي موثوقين، ونرتّب تقديمات مركزة.'
              : 'Complete this short questionnaire in about two minutes. We diagnose your requirement, evaluate vetted providers, and arrange curated introductions.'}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-neutral-400">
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
        <div className="bg-[#0F1013] border border-[#26282D] rounded-2xl p-5 sm:p-10 shadow-xl">
          <Suspense fallback={<FunnelLoadingFallback />}>
            <MultiStepFunnel initialLang={lang} />
          </Suspense>
        </div>

        {/* Trust Footnotes */}
        <div className="mt-8 grid grid-cols-3 gap-3 text-center">
          <div className="p-3 bg-[#0F1013] border border-[#26282D] rounded-xl shadow-xs">
            <div className="text-xs text-neutral-400 font-semibold">
              {isAr ? 'مزودون تمت مراجعتهم' : 'Providers Reviewed'}
            </div>
          </div>
          <div className="p-3 bg-[#0F1013] border border-[#26282D] rounded-xl shadow-xs">
            <div className="text-xs text-neutral-400 font-semibold">
              {isAr ? 'بدون أي التزام بالشراء' : 'No obligation to buy'}
            </div>
          </div>
          <div className="p-3 bg-[#0F1013] border border-[#26282D] rounded-xl shadow-xs">
            <div className="text-xs text-neutral-400 font-semibold">
              {isAr ? 'متوافق مع حماية البيانات' : 'KSA PDPL Aligned'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
