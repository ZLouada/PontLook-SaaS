import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ResourceImage } from '@/components/resources/ResourceImage';
import { Locale, i18n, getBaseLanguage } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import {
  getResourcesHubHero,
  getResourcesFeatured,
  getArticles,
  getDownloads,
  getEvents,
  AdaptedFeaturedItem,
} from '@/lib/payload/resources';
import ResourcesCategoryTabs, { ResourceTabItem } from '@/components/resources/ResourcesCategoryTabs';
import HeroFeaturedDeck from '@/components/resources/HeroFeaturedDeck';
import {
  BookOpen,
  Headphones,
  Download,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  FileText,
  Clock,
  User,
  CheckCircle2,
  Folder,
  RefreshCw,
} from '@/components/icons';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = getBaseLanguage(lang) === 'ar';

  const title = isAr
    ? 'مركز موارد التدريب والتطوير | PontLook'
    : 'L&D Resource Hub | PontLook';
  const description = isAr
    ? 'استكشف أحدث الرؤى العملية، واتجاهات القطاع، ومستقبل تدريب وتطوير الكفاءات المؤسسية.'
    : 'Explore actionable insights, industry trends, and the future of enterprise training.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'resources'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/resources`,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-main.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = getBaseLanguage(lang) === 'ar';

  // Load published content from Payload CMS Local API
  const [hubHero, featured, dynamicArticles, downloadsList, eventsList] = await Promise.all([
    getResourcesHubHero(lang),
    getResourcesFeatured(lang),
    getArticles(lang),
    getDownloads(lang),
    getEvents(lang),
  ]);

  const spotlight = featured.spotlight;

  // Build unified items for the Featured Resources category tabs
  const resourceTabItems: ResourceTabItem[] = [
    ...dynamicArticles.map((art) => ({
      id: `art-${art.id}`,
      slug: art.slug,
      title: art.title,
      categorySlug: art.categorySlug,
      categoryLabel: art.category,
      type: 'article' as const,
      typeLabel: isAr ? 'مقال' : 'ARTICLE',
      date: art.date,
      readTime: art.readTime,
      excerpt: art.excerpt,
      image: art.image,
      imageAlt: art.imageAlt,
      href: `/${lang}/resources/blog/${art.slug}`,
      ctaText: isAr ? 'قراءة المقال' : 'Read Article',
    })),
    ...downloadsList.map((dl) => ({
      id: `dl-${dl.id}`,
      slug: dl.slug,
      title: dl.title,
      categorySlug: dl.categorySlug,
      categoryLabel: dl.category,
      type: 'download' as const,
      typeLabel: isAr ? 'دليل قابل للتحميل' : 'TOOLKIT',
      format: dl.format,
      readTime: dl.fileSize,
      excerpt: dl.desc,
      image: null,
      href: `/${lang}/resources/downloads`,
      ctaText: isAr ? 'تحميل الأداة' : 'Download Toolkit',
    })),
  ];

  // Build Executive Toolkits & Media cards from Payload CMS
  const mediaCards: AdaptedFeaturedItem[] = [];
  if (featured.editorPickToolkit) mediaCards.push(featured.editorPickToolkit);
  if (featured.editorPickPodcast) mediaCards.push(featured.editorPickPodcast);
  if (featured.editorPickEvent) mediaCards.push(featured.editorPickEvent);

  const hasFeaturedSection = Boolean(spotlight || mediaCards.length > 0);

  const categoryPills = [
    { label: isAr ? 'كافة الموارد' : 'All Resources', href: `/${lang}/resources`, active: true },
    { label: isAr ? 'المدونة' : 'Blog', href: `/${lang}/resources/blog` },
    { label: isAr ? 'الفعاليات' : 'Events', href: `/${lang}/resources/events` },
    { label: isAr ? 'التحميلات' : 'Downloads', href: `/${lang}/resources/downloads` },
    { label: isAr ? 'البودكاست' : 'Podcasts', href: `/${lang}/resources/podcasts` },
  ];

  // Headline accent: underline the final word and tint a trailing period.
  const headlineRaw = hubHero.headline.trim();
  const headlineTrailing = headlineRaw.endsWith('.') ? '.' : '';
  const headlineCore = headlineTrailing ? headlineRaw.slice(0, -1) : headlineRaw;
  const headlineWords = headlineCore.split(/\s+/);
  const headlineLastWord = headlineWords.pop() ?? '';
  const headlineLead = headlineWords.join(' ');

  return (
    <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-200">
      {/* ======================================================== */}
      {/* 1. RESOURCES HUB HERO (CMS-driven, server rendered)       */}
      {/* ======================================================== */}
      <section className="relative w-full overflow-hidden rounded-b-[2.5rem] border-b border-neutral-900 bg-[#070707] pt-20 pb-10 text-white shadow-2xl selection:bg-[#FF5500]/30 selection:text-white sm:rounded-b-[3.5rem] sm:pt-24 sm:pb-12 lg:rounded-b-[48px] lg:pt-28 lg:pb-14">
        {/* Warm spotlight, no grid textures */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 70% at 72% 20%, rgba(255, 85, 0, 0.13) 0%, rgba(255, 85, 0, 0.03) 45%, transparent 75%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left: copy, actions, KPI stats (server rendered) */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 sm:text-[11px]">
                <span className="flex items-center gap-2 text-[#FF5500]">
                  <span className="inline-block h-1.5 w-1.5 bg-[#FF5500]" />
                  {hubHero.eyebrow}
                </span>
                <span className="h-px w-8 bg-white/20" />
              </div>

              <h1 className="mt-6 font-heading text-[clamp(42px,7vw,74px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
                {headlineLead && <>{headlineLead} </>}
                <span className="relative inline-block">
                  {headlineLastWord}
                  <svg
                    aria-hidden="true"
                    className="absolute -bottom-2 start-0 h-[7px] w-full text-[#FF5500]"
                    viewBox="0 0 200 8"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path
                      d="M2 6 C 40 2, 90 2, 128 4 C 156 5.5, 178 5, 198 3"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {headlineTrailing && (
                  <span className="text-[#FF5500]">{headlineTrailing}</span>
                )}
              </h1>

              <div className="mt-6 flex gap-4">
                <span className="mt-1.5 h-[2px] w-10 shrink-0 bg-[#FF5500]" />
                <p className="max-w-[34em] text-[15px] leading-[1.7] text-slate-300 sm:text-[17px]">
                  {hubHero.subtitle}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={`/${lang}/resources/blog`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF5500] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(255,85,0,0.8)] transition-all hover:bg-white hover:text-[#0A0A0B] hover:shadow-[0_14px_40px_-14px_rgba(255,255,255,0.45)]"
                >
                  <span>{hubHero.primaryCtaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  >
                    {isAr ? '←' : '→'}
                  </span>
                </Link>
                <Link
                  href={`/${lang}/resources/downloads`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  <span>{hubHero.secondaryCtaLabel}</span>
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </Link>
              </div>

              {hubHero.stats.length > 0 && (
                <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5 text-xs text-slate-400 sm:gap-8">
                  {hubHero.stats.map((stat, index) => (
                    <div key={`${stat.label}-${index}`} className="flex items-center gap-6 sm:gap-8">
                      {index > 0 && <div className="h-8 w-px bg-white/10" />}
                      <div>
                        <span className="block font-heading text-xl font-bold tracking-tight text-white">
                          {stat.value}
                        </span>
                        <span className="text-[11px]">{stat.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: interactive stacked deck (client island) */}
            <div className="lg:col-span-6">
              <HeroFeaturedDeck cards={hubHero.deck} lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* WHITE CONTENT BODY (Triggers light theme navbar on scroll)*/}
      {/* ======================================================== */}
      <div
        data-nav-light="true"
        data-nav-theme="light"
        className="relative pt-10 sm:pt-14 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        {/* ======================================================== */}
        {/* 2. CATEGORY PILL FILTER NAVIGATION TABS                  */}
        {/* ======================================================== */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 sm:mb-14 border-b border-neutral-200 no-scrollbar">
          {categoryPills.map((pill, idx) => (
            <Link
              key={idx}
              href={pill.href}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap transition-all duration-200 ${
                pill.active
                  ? 'bg-neutral-950 text-white shadow-sm'
                  : 'bg-neutral-100 hover:bg-neutral-200/80 text-neutral-700 hover:text-neutral-950 border border-neutral-200'
              }`}
            >
              {pill.label}
            </Link>
          ))}
        </div>

        {/* ======================================================== */}
        {/* 3. FEATURED SPOTLIGHT GRID (Strictly Payload CMS Driven)  */}
        {/* ======================================================== */}
        {hasFeaturedSection && (
          <section className="mb-20 sm:mb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Main Large Spotlight Card */}
              {spotlight && (
                <div className={mediaCards.length > 0 ? "lg:col-span-7 xl:col-span-8 flex flex-col" : "lg:col-span-12 flex flex-col"}>
                  <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-neutral-500 mb-3 block">
                    {isAr ? 'محتوى مميز' : 'FEATURED'}
                  </span>
                  <Link
                    href={spotlight.link}
                    className="group relative flex flex-col justify-between h-full rounded-3xl bg-white border border-neutral-200 hover:border-neutral-400 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl"
                  >
                    {spotlight.image && (
                      <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/9] w-full shrink-0 min-h-[220px] sm:min-h-[280px] bg-neutral-100 overflow-hidden">
                        <ResourceImage
                          src={spotlight.image}
                          alt={spotlight.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute top-4 start-4 sm:top-6 sm:start-6 flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-white/20 text-white backdrop-blur-md border border-white/30">
                            {spotlight.badge}
                          </span>
                          <span className="px-3 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-[#FF5C00] text-white">
                            {spotlight.category}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 font-mono text-xs text-neutral-500 mb-3">
                          {spotlight.readTime && <span className="tabular-nums">{spotlight.readTime}</span>}
                          {spotlight.readTime && spotlight.date && <span>•</span>}
                          {spotlight.date && <span className="tabular-nums">{spotlight.date}</span>}
                        </div>
                        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 group-hover:text-black transition-colors leading-[1.18] mb-4">
                          {spotlight.title}
                        </h2>
                        {spotlight.excerpt && (
                          <p className="font-sans text-sm sm:text-base leading-relaxed font-normal text-neutral-600">
                            {spotlight.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="mt-8 pt-6 border-t border-neutral-200 flex items-center justify-between font-sans text-sm font-semibold tracking-tight text-neutral-950 group-hover:text-[#FF5C00] transition-colors">
                        <span>{spotlight.cta}</span>
                        <ArrowRight size={18} className="rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {/* Executive Toolkits & Media (Right Stack or Full Grid) */}
              {mediaCards.length > 0 && (
                <div className={spotlight ? "lg:col-span-5 xl:col-span-4 flex flex-col" : "lg:col-span-12 flex flex-col"}>
                  <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-neutral-500 mb-3 block">
                    {isAr ? 'أدوات ومحتوى تنفيذي' : 'EXECUTIVE TOOLKITS & MEDIA'}
                  </span>
                  <div className={spotlight ? "flex flex-col gap-6 sm:gap-8 justify-between flex-1" : "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 flex-1"}>
                    {mediaCards.slice(0, 2).map((card, idx) => (
                      <Link
                        key={idx}
                        href={card.link}
                        target={card.isExternal ? '_blank' : undefined}
                        rel={card.isExternal ? 'noopener noreferrer' : undefined}
                        className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-neutral-50 border border-neutral-200 hover:border-neutral-300 transition-all duration-300 shadow-sm hover:shadow-md flex-1"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider border ${card.badgeColor || 'bg-neutral-200 text-neutral-800 border-neutral-300'}`}>
                              {card.badge}
                            </span>
                            {card.date && (
                              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                                {card.date}
                              </span>
                            )}
                          </div>

                          <h3 className="font-heading text-lg sm:text-xl font-semibold tracking-tight text-neutral-950 group-hover:text-[#FF5C00] transition-colors leading-[1.3] mb-2">
                            {card.title}
                          </h3>
                          {card.desc && (
                            <p className="font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                              {card.desc}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between font-sans text-xs font-semibold tracking-tight text-neutral-950 group-hover:text-[#FF5C00] transition-colors">
                          <span>{card.cta}</span>
                          {card.isExternal ? (
                            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          ) : (
                            <ArrowRight size={15} className="rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ======================================================== */}
        {/* 4. FEATURED RESOURCES CATEGORY TAB FILTER                */}
        {/* ======================================================== */}
        <ResourcesCategoryTabs
          lang={lang}
          items={resourceTabItems}
          viewAllLink={{
            href: `/${lang}/resources/blog`,
            label: isAr ? 'تصفح كافة المقالات' : 'View all blog posts',
          }}
        />

        {/* ======================================================== */}
        {/* 5. EXECUTIVE EVENTS & WEBINARS SECTION                   */}
        {/* ======================================================== */}
        {eventsList && eventsList.length > 0 && (
          <section className="mb-20 sm:mb-28 pt-10 border-t border-neutral-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
              <div>
                <div className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-neutral-500 mb-2">
                  {isAr ? 'الفعاليات وورش العمل' : 'EVENTS & ROUNDTABLES'}
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-950">
                  {isAr ? 'الفعاليات القادمة والجلسات التنفيذية' : 'Upcoming Summits & Masterclasses'}
                </h2>
              </div>
              <Link
                href={`/${lang}/resources/events`}
                className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-semibold tracking-tight text-neutral-600 hover:text-black transition-colors"
              >
                <span>{isAr ? 'جدول الفعاليات بالكامل' : 'View all events'}</span>
                <ArrowRight size={14} className="rtl:-scale-x-100" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {eventsList
                .slice(0, 3)
                .map((evt) => {
                  const title = evt.title || (isAr ? 'فعالية' : 'Event');
                  const date = evt.date || '';
                  const type = evt.type || (isAr ? 'فعالية' : 'Event');
                  const desc = evt.desc || '';
                  return (
                    <div
                      key={evt.id}
                      className="p-6 sm:p-7 rounded-3xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between space-y-6 shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-neutral-200 text-neutral-800 font-bold text-[10px] uppercase">
                            {type}
                          </span>
                          {date && <span className="text-[#FF5C00] font-bold">{date}</span>}
                        </div>
                        <h3 className="text-lg sm:text-xl font-heading font-bold text-neutral-950 leading-snug mb-2">
                          {title}
                        </h3>
                        {desc && (
                          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                            {desc}
                          </p>
                        )}
                      </div>
                      <Link
                        href={evt.link || `/${lang}/resources/events`}
                        target={evt.link?.startsWith('http') ? '_blank' : undefined}
                        rel={evt.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="w-full py-2.5 px-4 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-950 text-neutral-900 hover:text-white font-semibold text-xs text-center transition-all shadow-xs inline-flex items-center justify-center gap-1.5"
                      >
                        <span>
                          {evt.link?.startsWith('http')
                            ? (isAr ? 'الموقع الرسمي والتسجيل' : 'Official Site & RSVP')
                            : (isAr ? 'تسجيل مقعد مجاني' : 'Register for Free')}
                        </span>
                        {evt.link?.startsWith('http') ? (
                          <ArrowUpRight size={13} />
                        ) : (
                          <ArrowRight size={13} className="rtl:-scale-x-100" />
                        )}
                      </Link>
                    </div>
                  );
                })}
            </div>
          </section>
        )}



        {/* ======================================================== */}
        {/* 7. NEWSLETTER SUBSCRIPTION BLOCK                         */}
        {/* ======================================================== */}
        <section className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-sm relative overflow-hidden text-neutral-900">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#FF5C00]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase bg-white text-neutral-800 border border-neutral-200 mb-4 shadow-2xs">
              <Sparkles size={13} className="text-[#FF5C00]" />
              <span>{isAr ? 'النشرة المعرفية الدورية' : 'MONTHLY L&D INTELLIGENCE'}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-neutral-950 mb-3">
              {isAr
                ? 'ابقَ في الصدارة في مجال تدريب وتطوير الكفاءات المؤسسية'
                : 'Stay Ahead in Corporate Learning & Workforce Development'}
            </h3>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal mb-8">
              {isAr
                ? 'انضم إلى أكثر من ٥,٠٠٠ قائد موارد بشرية يستلمون تقاريرنا الدورية، أحدث قوائم المراجعة، ونماذج التقييم مجاناً.'
                : 'Join 5,000+ GCC HR directors receiving our curated quarterly benchmarks, TVTC compliance guides, and free operational templates.'}
            </p>

            <form
              action="#"
              className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder={isAr ? 'أدخل بريدك الإلكتروني المؤسسي' : 'Enter your corporate email'}
                className="w-full px-5 py-3.5 rounded-full bg-white border border-neutral-300 text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors shadow-2xs"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-neutral-950 text-white font-semibold text-xs sm:text-sm hover:bg-black transition-all shrink-0 cursor-pointer shadow-sm"
              >
                {isAr ? 'اشترك مجاناً' : 'Subscribe Free'}
              </button>
            </form>

            <p className="text-[11px] text-neutral-500 mt-4">
              {isAr
                ? 'نحترم خصوصيتك بالكامل. يمكنك إلغاء الاشتراك في أي وقت بنقرة واحدة.'
                : 'Zero spam. Unsubscribe at any time with one click.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
