import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import RaceBridgeCanvas from '@/components/who-we-are/RaceBridgeCanvas';
import BilateralCables from '@/components/who-we-are/BilateralCables';
import RoadmapTabs from '@/components/who-we-are/RoadmapTabs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'من نحن | PontLook وكالة مطابقة التدريب المؤسسي في الخليج'
    : 'Who We Are | PontLook Corporate Training Matchmaking Agency';
  const description = isAr
    ? 'تعرف على PontLook، وكالة متخصصة في ربط التدريب المؤسسي تربط الشركات في السعودية والإمارات ودول الخليج بمزودي تدريب موثوقين. المطابقة مجانية للشركات، ويدفع المزودون فقط بعد إغلاق الصفقة.'
    : 'Learn who PontLook is: a corporate training matchmaking agency connecting companies in KSA, the UAE, and the GCC with verified training providers. Free for companies; providers pay only after a deal is closed.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'who-we-are'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/who-we-are`,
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

export default async function WhoWeArePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.whoWeAre;

  return (
    <div
      style={
        {
          '--k': '#ffffff',
          '--w': '#000000',
        } as React.CSSProperties
      }
      className="bg-black text-white min-h-screen selection:bg-white selection:text-black font-sans overflow-x-hidden"
    >
      {/* ======================================================== */}
      {/* 1. HERO                                                   */}
      {/* ======================================================== */}
      <section className="pt-28 sm:pt-36 lg:pt-40 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400 mb-3 sm:mb-4">
          {copy.eyebrow}
        </div>
        <h1 className="font-heading font-semibold text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-white max-w-5xl">
          {copy.h1}
        </h1>
        <p className="mt-6 sm:mt-8 text-base sm:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed">
          {copy.intro}
        </p>
      </section>

      {/* Interactive Race Bridge Canvas Box (#cw) */}
      <div className="px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto mt-8 sm:mt-10">
        <div className="border-[1.5px] border-white/20 bg-black overflow-hidden shadow-xs">
          <RaceBridgeCanvas isAr={isAr} darkMode={true} />
        </div>
      </div>

      {/* Hero Footnote & Primary CTA Actions */}
      <div className="px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto py-5 sm:py-6 pb-16 sm:pb-24 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <small className="text-xs sm:text-sm text-neutral-400 max-w-lg leading-relaxed font-normal">
          {isAr
            ? 'رسم توضيحي: مسار المطابقة المنظم مقابل البحث غير المنظم عن مزودين. انقر على الرسم لإعادة تشغيله.'
            : 'An illustration: the structured matching route versus an unstructured provider search. Click the graphic to replay it.'}
        </small>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <Link
            href={`/${lang}/find-training`}
            className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-black text-xs sm:text-sm font-semibold tracking-wide border-[1.5px] border-white hover:bg-black hover:text-white transition-colors duration-200"
          >
            {isAr ? 'ابحث عن شريك تدريب' : 'Find a training partner'}
          </Link>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 bg-transparent text-white text-xs sm:text-sm font-semibold tracking-wide border-[1.5px] border-white hover:bg-white hover:text-black transition-colors duration-200"
          >
            {isAr ? 'تواصل مع الفريق' : 'Talk to our team'}
          </Link>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. WHAT PONTLOOK IS — AND WHAT WE ARE NOT                 */}
      {/* ======================================================== */}
      <section className="border-t border-white/20 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400 mb-3 sm:mb-4">
          {isAr ? 'دورنا' : 'OUR ROLE'}
        </div>
        <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.05] text-white max-w-4xl mb-8 sm:mb-12">
          {copy.isNot.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 border-[1.5px] border-white/20">
          {copy.isNot.rows.map((row, index) => (
            <article
              key={row.label}
              className={`p-6 sm:p-8 ${
                index < copy.isNot.rows.length - 1
                  ? 'border-b md:border-b-0 md:border-e-[1.5px] border-white/20'
                  : ''
              }`}
            >
              <small className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-400 mb-6">
                {String(index + 1).padStart(2, '0')} · {row.label}
              </small>
              <p className="text-sm sm:text-base text-white font-medium leading-relaxed mb-4">
                {row.is}
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed border-t border-white/15 pt-4">
                {row.isNot}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. HOW WE VERIFY & OUR STANDARDS                          */}
      {/* ======================================================== */}
      <section className="border-t border-white/20 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <BilateralCables isAr={isAr} />
      </section>

      {/* ======================================================== */}
      {/* 4. FOUR-STEP MATCHING PROCESS                             */}
      {/* ======================================================== */}
      <section className="border-t border-white/20 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <RoadmapTabs isAr={isAr} />
      </section>

      {/* ======================================================== */}
      {/* 5. REGIONAL FOOTPRINT & OPERATING STANDARDS               */}
      {/* ======================================================== */}
      <section className="border-t border-white/20 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400 mb-3 sm:mb-4">
              {isAr ? 'النطاق الإقليمي' : 'REGIONAL FOOTPRINT'}
            </div>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.05] text-white">
              {copy.footprint.title}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {copy.footprint.body}
            </p>
            <ul className="mt-6 space-y-3">
              {copy.footprint.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-neutral-300">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. CLOSING CTA (White Background)                        */}
      {/* ======================================================== */}
      <section
        data-nav-light="true"
        className="bg-white text-black py-20 sm:py-28 lg:py-36 border-t border-white/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-600 mb-3 sm:mb-4">
            {isAr ? 'الخطوة التالية' : 'NEXT STEP'}
          </div>
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-black mb-4 sm:mb-6">
            {isAr ? 'جاهز للبدء؟' : 'Ready to begin?'}
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 max-w-2xl font-normal leading-relaxed mb-8 sm:mb-12">
            {isAr
              ? 'سواء كنت شركة تبحث عن تدريب أو مزوداً يبحث عن فرص ذات صلة، ابدأ بمحادثة قصيرة.'
              : 'Whether you are a company seeking training or a provider looking for relevant opportunities, start with a short conversation.'}
          </p>

          <p className="font-sans text-sm text-neutral-600 mb-8">{copy.operatedBy}</p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
            <Link
              href={`/${lang}/find-training`}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-black text-white text-xs sm:text-sm font-semibold tracking-wide border-[1.5px] border-black hover:bg-white hover:text-black transition-colors duration-200"
            >
              {isAr ? 'ابحث عن شريك تدريب' : 'Find a Training Partner'}
            </Link>
            <Link
              href={`/${lang}/for-providers`}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent text-black text-xs sm:text-sm font-semibold tracking-wide border-[1.5px] border-black hover:bg-black hover:text-white transition-colors duration-200"
            >
              {isAr ? 'انضم إلى شبكة المزودين' : 'Join the Provider Network'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
