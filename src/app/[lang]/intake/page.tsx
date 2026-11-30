import React from 'react';
import type { Metadata } from 'next';
import { Locale, locales, getDictionary } from '@/i18n';
import { isArabicLocale, getCountryCode } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import LocalizedIntakeForm from '@/components/funnel/LocalizedIntakeForm';
import { ShieldCheck, Sparkles, Clock, CheckCircle2 } from '@/components/icons';

export async function generateStaticParams() {
  return (locales as readonly string[]).map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const country = getCountryCode(lang);

  const title =
    country === 'sa'
      ? isAr
        ? 'طلب مطابقة التدريب المؤسسي في السعودية | PontLook'
        : 'Corporate Training Matchmaking Request in Saudi Arabia | PontLook'
      : country === 'ae'
      ? isAr
        ? 'طلب مطابقة التدريب المؤسسي في الإمارات | PontLook'
        : 'Corporate Training Matchmaking Request in the UAE | PontLook'
      : isAr
      ? 'طلب مطابقة التدريب المؤسسي | PontLook'
      : 'Request Corporate Training Matches | PontLook';

  const description =
    country === 'sa'
      ? isAr
        ? 'أخبر PontLook بما يحتاجه فريقك في السعودية. نشخّص احتياجك ونقيّم مزودي تدريب مؤسسي موثوقين ونرتّب تقديمات مركزة مجاناً للشركات. يستغرق النموذج نحو دقيقتين.'
        : 'Tell PontLook what your workforce needs in Saudi Arabia. We diagnose your requirement, evaluate vetted corporate training providers, and arrange curated introductions free for companies. The form takes about two minutes.'
      : country === 'ae'
      ? isAr
        ? 'أخبر PontLook بما يحتاجه فريقك في الإمارات. نشخّص احتياجك ونقيّم مزودي تدريب مؤسسي موثوقين ونرتّب تقديمات مركزة مجاناً للشركات. يستغرق النموذج نحو دقيقتين.'
        : 'Tell PontLook what your workforce needs in the UAE. We diagnose your requirement, evaluate vetted corporate training providers, and arrange curated introductions free for companies. The form takes about two minutes.'
      : isAr
      ? 'أخبر PontLook بما يحتاجه فريقك. نشخّص احتياجك ونقيّم مزودي تدريب مؤسسي موثوقين ونرتّب تقديمات مركزة مجاناً للشركات. يستغرق النموذج نحو دقيقتين.'
      : 'Tell PontLook what your workforce needs. We diagnose your requirement, evaluate vetted corporate training providers, and arrange curated introductions free for companies. The form takes about two minutes.';

  const ogLocale = isAr
    ? country === 'ae'
      ? 'ar_AE'
      : 'ar_SA'
    : country === 'ae'
    ? 'en_AE'
    : country === 'sa'
    ? 'en_SA'
    : 'en_US';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'intake'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/intake`,
      siteName: 'PontLook',
      locale: ogLocale,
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
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://pontlook.com/images/brand/og-main.png'],
    },
  };
}

export default async function IntakePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ role?: string }>;
}) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const role = resolvedSearch?.role === 'provider' ? 'provider' : 'buyer';
  const isAr = isArabicLocale(lang);
  const country = getCountryCode(lang);
  const tokens = {
    countryName: country === 'sa'
      ? (isAr ? 'المملكة العربية السعودية' : 'Saudi Arabia')
      : country === 'ae'
      ? (isAr ? 'الإمارات العربية المتحدة' : 'United Arab Emirates')
      : (isAr ? 'منطقة الخليج' : 'GCC Region'),
    countryCode: country ?? 'gcc',
    hubCities: country === 'sa'
      ? (isAr ? 'الرياض، جدة، الدمام' : 'Riyadh, Jeddah, Dammam')
      : country === 'ae'
      ? (isAr ? 'دبي، أبوظبي، الشارقة' : 'Dubai, Abu Dhabi, Sharjah')
      : (isAr ? 'الرياض، دبي، أبوظبي' : 'Riyadh, Dubai, Abu Dhabi'),
    mandatoryRegulators: country === 'sa'
      ? 'TVTC, HRDF (Hadaf) & SCE'
      : country === 'ae'
      ? 'KHDA (Dubai) & ACTVET / OSHAD (Abu Dhabi)'
      : 'TVTC, HRDF, KHDA, ACTVET',
    buyerCurrency: country === 'sa' ? 'SAR' : country === 'ae' ? 'AED' : 'USD',
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black font-sans pt-24 pb-28 px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FF5C00]/5 blur-[160px] rounded-full" />
      </div>

      <div className="relative max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF5C00]/30 bg-[#FF5C00]/10 text-[#FF5C00] font-mono text-[11px] sm:text-xs font-semibold tracking-[0.06em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {tokens?.countryName || 'GCC'} • {isAr ? 'بوابة التوفيق والاعتماد' : 'Verification & Matchmaking Desk'}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            {isAr ? 'اطلب مطابقة التدريب المؤسسي' : 'Request Corporate Training Matches'}
          </h1>

          <p className="font-sans text-base sm:text-lg font-normal leading-relaxed text-slate-400 max-w-2xl mx-auto">
            {isAr
              ? 'أخبرنا بما يحتاجه فريقك. يستغرق النموذج نحو دقيقتين، ويراجع فريقنا كل طلب قبل المتابعة عبر البريد الإلكتروني أو واتساب. خدمة المطابقة مجانية للشركات.'
              : 'Tell us what your workforce needs. The form takes about two minutes, and our team reviews each submission before following up by email or WhatsApp. The matching service is free for companies.'}
          </p>
        </div>

        {/* Localized Intake Form Client Island */}
        <LocalizedIntakeForm
          lang={lang}
          initialRole={role}
          marketTokens={tokens}
        />

        {/* Verification Guarantee & Trust Points */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 max-w-4xl mx-auto border-t border-white/10 text-xs font-mono text-neutral-400">
          <div className="flex items-start gap-3 p-4 rounded-xl border border-white/5 bg-neutral-900/30">
            <ShieldCheck className="w-5 h-5 text-[#FF5C00] shrink-0" />
            <div>
              <span className="text-white font-bold block">{isAr ? 'مزودون تمت مراجعتهم' : 'Providers Reviewed'}</span>
              <span>{isAr ? 'السجل التجاري والاعتماد ومؤهلات المدربين' : 'Registration, accreditation & trainer credentials'}</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl border border-white/5 bg-neutral-900/30">
            <Clock className="w-5 h-5 text-[#FF5C00] shrink-0" />
            <div>
              <span className="text-white font-bold block">{isAr ? 'نحو دقيقتين' : 'About Two Minutes'}</span>
              <span>{isAr ? 'متابعة عبر البريد الإلكتروني أو واتساب' : 'Follow-up by email or WhatsApp'}</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl border border-white/5 bg-neutral-900/30">
            <CheckCircle2 className="w-5 h-5 text-[#FF5C00] shrink-0" />
            <div>
              <span className="text-white font-bold block">{isAr ? 'مجاني للشركات' : 'Free for Companies'}</span>
              <span>{isAr ? 'تتعاقد مع المزود وتدفع له مباشرة' : 'Contract and pay the provider directly'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
