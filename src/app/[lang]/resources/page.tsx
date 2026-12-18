import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, getBaseLanguage } from '@/i18n/config';
import { splitEvents } from '@/lib/seo/resources';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import {
  getResourcesHubHero,
  getResourcesFeatured,
  getArticles,
  getDownloads,
  getEvents,
  getPodcasts,
} from '@/lib/payload/resources';
import { ResourceImage } from '@/components/resources/ResourceImage';
import { DownloadsLibraryClient } from '@/components/resources/DownloadsLibraryClient';
import HeroFeaturedDeck from '@/components/resources/HeroFeaturedDeck';
import NewsletterSubscribeForm from '@/components/resources/NewsletterSubscribeForm';
import {
  Headphones,
  Download,
  Calendar,
  ArrowRight,
  ArrowUpRight,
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
  const seo = getSeoCopy('resources', lang);

  const alternates = constructAlternates(lang, 'resources');
  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates,
    robots: getPageRobots('resources'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: alternates.canonical,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-main.png',
          width: 1200,
          height: 630,
          alt: seo.title,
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
  const seo = getSeoCopy('resources', lang);

  const [hubHero, featured, dynamicArticles, downloadsList, eventsList, podcastsList] =
    await Promise.all([
      getResourcesHubHero(lang),
      getResourcesFeatured(lang),
      getArticles(lang),
      getDownloads(lang),
      getEvents(lang),
      getPodcasts(lang),
    ]);

  const spotlight = featured.spotlight;
  const previewArticles = dynamicArticles.slice(0, 3);
  const previewEvents = splitEvents(eventsList).upcomingEvents.slice(0, 3);
  const previewPodcasts = podcastsList.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-200">
      {/* 1. Resources hub hero */}
      <section className="relative w-full overflow-hidden rounded-b-[2.5rem] border-b border-neutral-900 bg-[#070707] pt-20 pb-10 text-white shadow-2xl selection:bg-[#FF5500]/30 selection:text-white sm:rounded-b-[3.5rem] sm:pt-24 sm:pb-12 lg:rounded-b-[48px] lg:pt-32 lg:pb-8">
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 70% at 72% 20%, rgba(255, 85, 0, 0.13) 0%, rgba(255, 85, 0, 0.03) 45%, transparent 75%)',
          }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroFeaturedDeck cards={hubHero.deck} lang={lang}>
            <>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 sm:text-[11px]">
                <span className="flex items-center gap-2 text-[#FF5500]">
                  <span className="inline-block h-1.5 w-1.5 bg-[#FF5500]" />
                  {isAr ? 'الموارد' : 'Resources'}
                </span>
              </div>

              <h1 className="mt-5 max-w-[14em] text-balance font-heading text-[clamp(36px,6.6vw,66px)] font-extrabold leading-[1.04] tracking-[-0.035em] rtl:leading-[1.3] text-white">
                {seo.h1}
              </h1>

              <p className="mt-5 max-w-[32em] text-[15px] leading-[1.7] text-slate-300 sm:text-[17px]">
                {isAr
                  ? 'مقالات ونماذج وفعاليات وحلقات بودكاست لفرق الموارد البشرية والتطوير العاملين على التدريب المؤسسي وتنمية القوى العاملة.'
                  : 'Articles, downloads, events and podcasts for HR and L&D teams working on corporate training and workforce development.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 [&>a]:justify-center max-sm:[&>a]:w-full">
                <Link
                  href={`/${lang}/resources/blog`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF5500] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(255,85,0,0.8)] transition-all hover:bg-white hover:text-[#0A0A0B]"
                >
                  <span>{isAr ? 'تصفح المقالات' : 'Browse articles'}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  >
                    {isAr ? '←' : '→'}
                  </span>
                </Link>
                <Link
                  href={`/${lang}/find-training`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50"
                >
                  {isAr ? 'اطلب مطابقة تدريبية' : 'Request a training match'}
                </Link>
              </div>
            </>
          </HeroFeaturedDeck>
        </div>
      </section>

      {/* 2. Hub content sections in approved H2 order */}
      <div
        data-nav-light="true"
        data-nav-theme="light"
        className="relative mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16 lg:px-8"
      >
        {/* Blog articles */}
        <section id="browse-blog-articles" className="mb-20 scroll-mt-28 sm:mb-24" aria-labelledby="hub-blog-articles">
          <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="hub-blog-articles"
                className="font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
              >
                {seo.h2[0]}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'مقالات عملية حول التدريب المؤسسي والتطوير المهني وتنمية القوى العاملة.'
                  : 'Practical articles on corporate training, L&D and workforce development.'}
              </p>
            </div>
            <Link
              href={`/${lang}/resources/blog`}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#FF5C00] hover:text-[#C2410C]"
            >
              <span>{isAr ? 'كافة المقالات' : 'View all articles'}</span>
              <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          {spotlight ? (
            <Link
              href={spotlight.link}
              className="group mb-8 grid overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-all hover:border-neutral-400 hover:shadow-xl lg:grid-cols-12"
            >
              {spotlight.image && (
                <div className="relative min-h-[220px] bg-neutral-100 lg:col-span-6">
                  <ResourceImage
                    src={spotlight.image}
                    alt={spotlight.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              <div
                className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                  spotlight.image ? 'lg:col-span-6' : 'lg:col-span-12'
                }`}
              >
                <div>
                  <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    <span className="rounded-full bg-[#FFF1E8] px-3 py-1 text-[#C2410C]">
                      {spotlight.category}
                    </span>
                    {spotlight.date && <span>{spotlight.date}</span>}
                  </div>
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-neutral-950 group-hover:text-[#FF5C00] sm:text-3xl">
                    {spotlight.title}
                  </h3>
                  {spotlight.excerpt && (
                    <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {spotlight.excerpt}
                    </p>
                  )}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-neutral-900 group-hover:text-[#FF5C00]">
                  {spotlight.cta || (isAr ? 'قراءة المقال' : 'Read article')}
                  <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ) : null}

          {previewArticles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {previewArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/${lang}/resources/blog/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-all hover:border-neutral-400 hover:shadow-lg"
                >
                  {article.image && (
                    <div className="relative aspect-[16/9] bg-neutral-100">
                      <ResourceImage
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#FF5C00]">
                      {article.category || (isAr ? 'مقال' : 'Article')}
                    </span>
                    <h3 className="font-heading text-lg font-bold leading-snug tracking-tight text-neutral-950 group-hover:text-[#FF5C00]">
                      {article.title}
                    </h3>
                    {article.excerpt && (
                      <p className="mt-2 line-clamp-3 font-sans text-sm leading-relaxed text-neutral-600">
                        {article.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : !spotlight ? (
            <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center font-sans text-sm text-neutral-600">
              {isAr
                ? 'ستُنشر المقالات هنا عند توفرها.'
                : 'Articles will be listed here when published.'}
            </p>
          ) : null}
        </section>

        {/* Downloads */}
        <section id="browse-downloads" className="mb-20 scroll-mt-28 sm:mb-24" aria-labelledby="hub-downloads">
          <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="hub-downloads"
                className="font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
              >
                {seo.h2[1]}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'نماذج وأدلة ودفاتر عمل لفرق الموارد البشرية والتدريب. تظهر شروط الوصول قبل التحميل.'
                  : 'Templates, guides and workbooks for HR and training teams. Access conditions are shown before you download.'}
              </p>
            </div>
            <Link
              href={`/${lang}/resources/downloads`}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#FF5C00] hover:text-[#C2410C]"
            >
              <span>{isAr ? 'كافة التحميلات' : 'View all downloads'}</span>
              <Download size={14} aria-hidden="true" />
            </Link>
          </div>
          <DownloadsLibraryClient initialToolkits={downloadsList} isAr={isAr} lang={lang} />
        </section>

        {/* Events */}
        <section id="browse-events" className="mb-20 scroll-mt-28 sm:mb-24" aria-labelledby="hub-events">
          <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="hub-events"
                className="font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
              >
                {seo.h2[2]}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'فعاليات وموائد مستديرة وندوات ذات صلة بالتدريب المؤسسي والموارد البشرية والتطوير.'
                  : 'Events, roundtables and briefings relevant to corporate training, HR and L&D.'}
              </p>
            </div>
            <Link
              href={`/${lang}/resources/events`}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#FF5C00] hover:text-[#C2410C]"
            >
              <span>{isAr ? 'كافة الفعاليات' : 'View all events'}</span>
              <Calendar size={14} aria-hidden="true" />
            </Link>
          </div>

          {previewEvents.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {previewEvents.map((evt) => {
                const isExternal = evt.link?.startsWith('http');
                return (
                  <div
                    key={evt.id}
                    className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-neutral-500">
                        {evt.type && (
                          <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-semibold uppercase tracking-wider text-neutral-700">
                            {evt.type}
                          </span>
                        )}
                        {evt.date && <span className="text-[#FF5C00]">{evt.date}</span>}
                      </div>
                      <h3 className="font-heading text-lg font-bold leading-snug tracking-tight text-neutral-950">
                        {evt.title}
                      </h3>
                      {evt.desc && (
                        <p className="mt-2 line-clamp-3 font-sans text-sm leading-relaxed text-neutral-600">
                          {evt.desc}
                        </p>
                      )}
                    </div>
                    <Link
                      href={evt.link || `/${lang}/resources/events`}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-neutral-900 hover:text-[#FF5C00]"
                    >
                      <span>{isExternal ? (isAr ? 'صفحة الفعالية' : 'View event') : (isAr ? 'تفاصيل الفعالية' : 'Event details')}</span>
                      {isExternal ? (
                        <ArrowUpRight size={14} aria-hidden="true" />
                      ) : (
                        <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
                      )}
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center font-sans text-sm text-neutral-600">
              {isAr
                ? 'لا توجد فعاليات قادمة مدرجة حالياً. راجع صفحة الفعاليات للتفاصيل الحالية.'
                : 'No upcoming events are listed at the moment. Check the events page for current details.'}
            </p>
          )}
        </section>

        {/* Podcasts */}
        <section id="browse-podcasts" className="mb-20 scroll-mt-28 sm:mb-24" aria-labelledby="hub-podcasts">
          <div className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="hub-podcasts"
                className="font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
              >
                {seo.h2[3]}
              </h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'حلقات بودكاست مختارة ومواد صوتية حول التعلم المؤسسي وتطوير القيادات والموارد البشرية.'
                  : 'Featured episodes and audio resources on corporate learning, leadership development and HR.'}
              </p>
            </div>
            <Link
              href={`/${lang}/resources/podcasts`}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#FF5C00] hover:text-[#C2410C]"
            >
              <span>{isAr ? 'كافة الحلقات' : 'View all podcasts'}</span>
              <Headphones size={14} aria-hidden="true" />
            </Link>
          </div>

          {previewPodcasts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {previewPodcasts.map((ep) => (
                <Link
                  key={ep.id}
                  href={`/${lang}/resources/podcasts`}
                  className="group flex flex-col rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-neutral-400 hover:shadow-lg"
                >
                  <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    {ep.tag && (
                      <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-semibold text-neutral-700">
                        {ep.tag}
                      </span>
                    )}
                    {ep.duration && <span>{ep.duration}</span>}
                  </div>
                  <h3 className="font-heading text-lg font-bold leading-snug tracking-tight text-neutral-950 group-hover:text-[#FF5C00]">
                    {ep.title}
                  </h3>
                  {ep.desc && (
                    <p className="mt-2 line-clamp-3 font-sans text-sm leading-relaxed text-neutral-600">
                      {ep.desc}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center font-sans text-sm text-neutral-600">
              {isAr
                ? 'ستُدرج الحلقات هنا عند نشرها.'
                : 'Podcast episodes will be listed here when published.'}
            </p>
          )}
        </section>

        {/* Find training for your company */}
        <section
          className="mb-16 rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-center sm:p-12"
          aria-labelledby="hub-find-training"
        >
          <h2
            id="hub-find-training"
            className="mx-auto max-w-[18em] font-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl"
          >
            {seo.h2[4]}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {isAr
              ? 'تساعد PontLook الشركات على توضيح احتياجها التدريبي والبحث عن مزودين مناسبين وتقييمهم وترتيب التواصل معهم. خدمة المطابقة مجانية للشركات.'
              : 'PontLook helps companies clarify their training need, search for and evaluate suitable providers, and arrange introductions. The matching service is free for companies.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/${lang}/find-training`}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#FF5C00] hover:text-neutral-950"
            >
              <span>{isAr ? 'اعثر على مزودي التدريب' : 'Find training providers'}</span>
              <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href={`/${lang}/for-providers`}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 font-sans text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-500"
            >
              {isAr ? 'لمزودي التدريب' : 'For training providers'}
            </Link>
          </div>
        </section>

        {/* Newsletter updates */}
        <section className="mx-auto max-w-4xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <h3 className="font-heading text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
            {isAr ? 'تحديثات الموارد' : 'Resources updates'}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600">
            {isAr
              ? 'رسائل دورية عند إضافة مقالات أو نماذج أو فعاليات أو حلقات بودكاست جديدة.'
              : 'Occasional email updates when new articles, downloads, events and podcasts are added.'}
          </p>
          <div className="mt-6">
            <NewsletterSubscribeForm locale={lang} isAr={isAr} />
          </div>
          <p className="mt-4 text-[11px] text-neutral-500">
            {isAr
              ? 'يمكنك إلغاء الاشتراك في أي وقت.'
              : 'You can unsubscribe at any time.'}
          </p>
        </section>
      </div>
    </div>
  );
}
