import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import Reveal from '@/components/shared/Reveal';
import { getPodcasts } from '@/lib/payload/resources';
import {
  Headphones,
  ArrowRight,
  Clock,
  BookOpen,
  Download,
  Calendar,
} from '@/components/icons';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/podcasts', lang);

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates: constructAlternates(lang, 'resources/podcasts'),
    robots: getPageRobots('resources/podcasts'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://pontlook.com/${lang}/resources/podcasts`,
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

export default async function PodcastsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/podcasts', lang);

  const dynamicEpisodes = await getPodcasts(lang);

  const topics = isAr
    ? [
        { title: 'تطوير القيادات', desc: 'موضوعات حول إعداد القادة وبناء القدرات الإدارية.' },
        { title: 'التعلم والتطوير', desc: 'أفكار عملية لتصميم برامج تدريب مؤسسي وتقييمها.' },
        { title: 'تخطيط القوى العاملة', desc: 'نقاشات حول المهارات والاحتياجات الحالية والمستقبلية.' },
        { title: 'الموارد البشرية', desc: 'موضوعات تتصل بتجربة الموظف وتطوير الأداء.' },
      ]
    : [
        { title: 'Leadership development', desc: 'Topics on preparing managers and building leadership capability.' },
        { title: 'Learning and development', desc: 'Practical ideas for designing and evaluating corporate training.' },
        { title: 'Workforce planning', desc: 'Conversations on current and future workforce skills.' },
        { title: 'HR and people operations', desc: 'Topics connected to employee experience and performance development.' },
      ];

  const relatedLinks = isAr
    ? [
        { title: 'مقالات التدريب والتطوير', href: `/${lang}/resources/blog`, icon: BookOpen },
        { title: 'النماذج والتحميلات', href: `/${lang}/resources/downloads`, icon: Download },
        { title: 'الفعاليات', href: `/${lang}/resources/events`, icon: Calendar },
        { title: 'اعثر على مزودي التدريب', href: `/${lang}/find-training`, icon: ArrowRight },
      ]
    : [
        { title: 'Corporate training articles', href: `/${lang}/resources/blog`, icon: BookOpen },
        { title: 'Templates and downloads', href: `/${lang}/resources/downloads`, icon: Download },
        { title: 'Events', href: `/${lang}/resources/events`, icon: Calendar },
        { title: 'Find training providers', href: `/${lang}/find-training`, icon: ArrowRight },
      ];

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      className="min-h-screen bg-white text-neutral-900 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-700 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5C00]" />
              <Link href={`/${lang}/resources`} className="font-medium transition-colors hover:text-black">
                {isAr ? 'الموارد' : 'Resources'}
              </Link>
              <span className="text-neutral-400">/</span>
              <span className="font-semibold text-neutral-950">{isAr ? 'البودكاست' : 'Podcasts'}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mb-4 font-heading text-3xl font-bold leading-[1.1] tracking-tight text-neutral-950 sm:text-4xl md:text-5xl">
              {seo.h1}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
              {isAr
                ? 'استكشف حلقات بودكاست مختارة حول التعلم المؤسسي وتطوير القيادات والموارد البشرية لفرق التطوير والأعمال.'
                : 'Explore featured podcast episodes on corporate learning, leadership development and HR for L&D and business teams.'}
            </p>
          </Reveal>
        </div>

        {/* Featured episodes */}
        <section className="mb-16" aria-labelledby="podcasts-featured">
          <h2
            id="podcasts-featured"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[0]}
          </h2>

          <div className="space-y-6">
            {dynamicEpisodes.length > 0 ? (
              dynamicEpisodes.map((ep) => (
                <div
                  key={ep.id}
                  className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:shadow-md sm:p-8 md:flex-row md:items-center"
                >
                  <div className="flex flex-1 items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FF5C00]/20 bg-[#FF5C00]/10 text-[#FF5C00]">
                      <Headphones size={24} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2.5 text-xs text-neutral-500">
                        {ep.tag && (
                          <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-700 sm:text-[11px]">
                            {ep.tag}
                          </span>
                        )}
                        {ep.duration && (
                          <span className="flex items-center gap-1 font-mono text-[11px] font-semibold tabular-nums text-neutral-500">
                            <Clock size={11} />
                            {ep.duration}
                          </span>
                        )}
                        {ep.date && (
                          <>
                            <span className="text-neutral-300">•</span>
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-neutral-500">
                              {ep.date}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="mb-1.5 font-heading text-lg font-semibold leading-[1.3] tracking-tight text-neutral-950 sm:text-xl">
                        {ep.title}
                      </h3>

                      {ep.guest && (
                        <p className="mb-2 font-sans text-xs font-semibold text-[#FF5C00]">
                          {isAr ? `الضيف: ${ep.guest}` : `Guest: ${ep.guest}`}
                        </p>
                      )}

                      {ep.desc && (
                        <p className="max-w-2xl font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                          {ep.desc}
                        </p>
                      )}
                    </div>
                  </div>

                  {ep.audioUrl && (
                    <div className="flex w-full shrink-0 items-center gap-3 md:w-auto">
                      <a
                        href={ep.audioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 font-sans text-sm font-semibold tracking-tight text-white shadow-sm transition-all hover:bg-black active:scale-95 md:w-auto"
                      >
                        <Headphones size={14} />
                        <span>{isAr ? 'استمع للحلقة' : 'Listen episode'}</span>
                      </a>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center font-sans text-sm text-neutral-600 sm:text-base">
                {isAr
                  ? 'لا توجد حلقات بودكاست مدرجة حالياً.'
                  : 'No podcast episodes are listed at the moment.'}
              </p>
            )}
          </div>
        </section>

        {/* Topics */}
        <section className="mb-16" aria-labelledby="podcasts-topics">
          <h2
            id="podcasts-topics"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[1]}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <div key={topic.title} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold tracking-tight text-neutral-950">
                  {topic.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">{topic.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hosts and sources */}
        <section className="mb-16" aria-labelledby="podcasts-hosts">
          <h2
            id="podcasts-hosts"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[2]}
          </h2>
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
            <p className="max-w-3xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
              {isAr
                ? 'قد تتضمن القوائم في هذه الصفحة حلقات مختارة أو مواد من جهات خارجية. راجع كل حلقة لمعرفة مضيفها ومصدرها، ولا تُعرض أي حلقة على أنها من إنتاج PontLook ما لم يُذكر ذلك بوضوح.'
                : 'Listings on this page may include curated or featured episodes from third-party sources. Check each episode for its host and source; an episode is not presented as produced by PontLook unless clearly stated.'}
            </p>
          </div>
        </section>

        {/* Related articles */}
        <section aria-labelledby="podcasts-related">
          <h2
            id="podcasts-related"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[3]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 font-sans text-sm font-semibold text-neutral-900 shadow-sm transition-all hover:border-neutral-400 hover:text-[#FF5C00]"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={17} className="text-[#FF5C00]" aria-hidden="true" />
                    {item.title}
                  </span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
