import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import BurjSkylineCanvas from '@/components/find-training/BurjSkylineCanvas';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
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
    ? 'ابحث عن مزودي تدريب مؤسسي في الخليج | PontLook'
    : 'Find Corporate Training Providers in the GCC | PontLook';
  const description = isAr
    ? 'أخبر PontLook بما يحتاجه فريقك. تشخّص وكالة المطابقة احتياجك، وتقيّم مزودي تدريب مؤسسي موثوقين في السعودية والإمارات، وتربطك بهم مجاناً.'
    : 'Tell PontLook what your workforce needs. Our matchmaking agency diagnoses your requirement, evaluates vetted corporate training providers in KSA and the UAE, and connects you free of charge.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'find-training'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/find-training`,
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

export default async function FindTrainingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.findTraining;

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black font-sans">
      {/* 1. HERO: Two-column architecture + Dubai skyline canvas */}
      <section className="relative min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 items-stretch pt-[72px] sm:pt-[76px] border-b border-white/20">
        <div className="lg:col-span-6 xl:col-span-5 px-5 sm:px-8 md:px-12 lg:px-14 py-12 sm:py-16 lg:py-24 flex flex-col justify-center text-start z-10">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-neutral-400">
              {copy.eyebrow}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
            {copy.h1}
          </h1>

          <p className="mt-6 sm:mt-8 font-sans text-base sm:text-lg font-normal leading-relaxed text-neutral-300 max-w-xl">
            {copy.intro}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link
              href={`/${lang}/find-training/request`}
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-black font-sans text-sm font-semibold tracking-tight rounded-none border border-white hover:bg-black hover:text-white transition-all duration-200"
            >
              <span>{copy.cta}</span>
            </Link>

            <a
              href="#how"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent text-white font-sans text-sm font-medium tracking-tight rounded-none border border-white/40 hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              <span>{isAr ? 'كيف تعمل المطابقة' : 'How matchmaking works'}</span>
            </a>
          </div>

          <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 font-mono text-xs text-neutral-400">
            <div>
              <span className="text-white font-heading font-bold block text-sm">
                {isAr ? '~دقيقتان' : '~2 min'}
              </span>
              <span>{isAr ? 'لاكمال الطلب' : 'Intake time'}</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <span className="text-white font-heading font-bold block text-sm">
                {isAr ? 'مجانية' : 'Free'}
              </span>
              <span>{isAr ? 'للشركات' : 'For companies'}</span>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <span className="text-white font-heading font-bold block text-sm">
                {isAr ? 'مباشر' : 'Direct'}
              </span>
              <span>{isAr ? 'تعاقد مع المزود' : 'Provider contract'}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-7 relative border-t lg:border-t-0 ltr:lg:border-s rtl:lg:border-e border-white/20 min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] flex items-stretch">
          <BurjSkylineCanvas isAr={isAr} className="w-full h-full" />
        </div>
      </section>

      {/* 2. Why HR & L&D teams use PontLook */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-white/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-white">
              {copy.why.title}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-base sm:text-lg text-neutral-300 leading-relaxed">
              {copy.why.body}
            </p>
            <ul className="mt-6 space-y-3">
              {copy.why.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-neutral-300">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. What you receive */}
      <section id="how" className="py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-white/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-10 sm:mb-14">
            {copy.receive.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {copy.receive.items.map((item, index) => (
              <article
                key={item.title}
                className="border border-white/15 bg-white/[0.02] p-6 sm:p-8 hover:border-white/30 transition-colors"
              >
                <span className="font-mono text-xs text-neutral-500 block mb-4">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What happens after you click Request Training Matches */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-white/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl mb-10 sm:mb-14">
            {copy.after.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {copy.after.steps.map((step, index) => (
              <article key={step.title} className="border-t-[3px] border-white pt-5">
                <span className="font-mono text-xs text-neutral-500 block mb-3">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-semibold tracking-tight text-white mb-2">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-neutral-400 leading-relaxed">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Free matching note + contextual links */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-sans text-base sm:text-lg text-neutral-300 leading-relaxed">
            {copy.freeNote}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/${lang}/find-training/request`}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-sans text-sm font-semibold tracking-tight border border-white hover:bg-black hover:text-white transition-all duration-200"
            >
              {copy.cta}
            </Link>
            <Link
              href={`/${lang}/faq`}
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-sans text-sm font-medium tracking-tight border border-white/40 hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              {copy.faqLink}
            </Link>
            <Link
              href={`/${lang}/resources`}
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-sans text-sm font-medium tracking-tight border border-white/40 hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              {copy.resourcesLink}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
