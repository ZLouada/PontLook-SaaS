import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import Reveal from '@/components/shared/Reveal';
import { getEvents, type AdaptedEvent } from '@/lib/payload/resources';
import {
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  Headphones,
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
  const seo = getSeoCopy('resources/events', lang);

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates: constructAlternates(lang, 'resources/events'),
    robots: getPageRobots('resources/events'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://pontlook.com/${lang}/resources/events`,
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

export default async function EventsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/events', lang);

  const dynamicEvents = await getEvents(lang);
  const now = Date.now();
  const upcomingEvents = dynamicEvents.filter((evt) => {
    if (!evt.isoDate) return true;
    const time = new Date(evt.isoDate).getTime();
    return Number.isNaN(time) || time >= now;
  });
  const pastEvents = dynamicEvents.filter((evt) => {
    if (!evt.isoDate) return false;
    const time = new Date(evt.isoDate).getTime();
    return !Number.isNaN(time) && time < now;
  });

  const eventTopics = isAr
    ? [
        {
          title: 'تحليل الاحتياجات التدريبية',
          desc: 'كيف تحدد فرق الموارد البشرية والتطوير الفجوة في القدرات قبل البحث عن مزودي التدريب.',
        },
        {
          title: 'القيادة وتنمية القوى العاملة',
          desc: 'موضوعات حول بناء القدرات الإدارية ومهارات القوى العاملة.',
        },
        {
          title: 'تقييم مزودي التدريب',
          desc: 'ما الذي يمكن مقارنته عند مراجعة عروض المزودين وقدرتهم على التنفيذ.',
        },
      ]
    : [
        {
          title: 'Training needs analysis',
          desc: 'How HR and L&D teams define the capability gap before searching for providers.',
        },
        {
          title: 'Leadership and workforce development',
          desc: 'Topics around building management capability and workforce skills.',
        },
        {
          title: 'Evaluating training providers',
          desc: 'What to compare when reviewing provider proposals and delivery capacity.',
        },
      ];

  const relatedResources = isAr
    ? [
        { title: 'مقالات التدريب والتطوير', href: `/${lang}/resources/blog`, icon: BookOpen },
        { title: 'النماذج والتحميلات', href: `/${lang}/resources/downloads`, icon: Download },
        { title: 'البودكاست', href: `/${lang}/resources/podcasts`, icon: Headphones },
        { title: 'اعثر على مزودي التدريب', href: `/${lang}/find-training`, icon: ArrowRight },
      ]
    : [
        { title: 'Corporate training articles', href: `/${lang}/resources/blog`, icon: BookOpen },
        { title: 'Templates and downloads', href: `/${lang}/resources/downloads`, icon: Download },
        { title: 'Podcasts', href: `/${lang}/resources/podcasts`, icon: Headphones },
        { title: 'Find training providers', href: `/${lang}/find-training`, icon: ArrowRight },
      ];

  const renderEventCard = (evt: AdaptedEvent) => {
    const isExternal = evt.link?.startsWith('http');
    return (
      <div
        key={evt.id}
        className="flex flex-col justify-between gap-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:shadow-md sm:p-8 lg:flex-row lg:items-center"
      >
        <div className="flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs text-neutral-500">
            {evt.type && (
              <span className="rounded-full border border-[#FF5C00]/20 bg-[#FF5C00]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF5C00] sm:text-[11px]">
                {evt.type}
              </span>
            )}
            {evt.spotsLeft && (
              <span className="font-mono text-[11px] font-semibold tabular-nums text-neutral-700">
                {evt.spotsLeft}
              </span>
            )}
          </div>

          <h3 className="mb-3 font-heading text-xl font-semibold leading-[1.3] tracking-tight text-neutral-950 sm:text-2xl">
            {evt.title}
          </h3>

          <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-neutral-600">
            {evt.date && (
              <div className="flex items-center gap-1.5 font-mono font-medium tabular-nums text-neutral-800">
                <Calendar size={13} className="text-[#FF5C00]" />
                <span>{evt.date}</span>
              </div>
            )}
            {evt.time && (
              <div className="flex items-center gap-1.5 font-mono font-medium tabular-nums">
                <Clock size={13} />
                <span>{evt.time}</span>
              </div>
            )}
            {evt.location && (
              <div className="flex items-center gap-1.5 font-sans font-medium">
                <MapPin size={13} />
                <span>{evt.location}</span>
              </div>
            )}
          </div>

          {evt.desc && (
            <p className="max-w-3xl font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {evt.desc}
            </p>
          )}
        </div>

        <div className="w-full shrink-0 lg:w-auto">
          <Link
            href={evt.link || `/${lang}/resources/events`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3 font-sans text-sm font-semibold tracking-tight text-white shadow-sm transition-all hover:bg-black active:scale-95 lg:w-auto"
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
          >
            <span>{isExternal ? (isAr ? 'صفحة الفعالية' : 'View event') : (isAr ? 'تفاصيل الفعالية' : 'Event details')}</span>
            {isExternal ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowRight size={14} className="rtl:-scale-x-100" />
            )}
          </Link>
        </div>
      </div>
    );
  };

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
              <span className="font-semibold text-neutral-950">{isAr ? 'الفعاليات' : 'Events'}</span>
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
                ? 'استعرض الفعاليات والندوات واللقاءات ذات الصلة بالتدريب المؤسسي والموارد البشرية والتطوير. راجع كل قائمة للتفاصيل والمنظم.'
                : 'Browse events, briefings and sessions relevant to corporate training, HR and L&D. Check each listing for current details and organiser information.'}
            </p>
          </Reveal>
        </div>

        {/* Upcoming events */}
        <section className="mb-16" aria-labelledby="events-upcoming">
          <h2
            id="events-upcoming"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[0]}
          </h2>
          <div className="space-y-6">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map(renderEventCard)
            ) : (
              <p className="rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center font-sans text-sm text-neutral-600 sm:text-base">
                {isAr
                  ? 'لا توجد فعاليات قادمة مدرجة حالياً. يرجى المراجعة لاحقاً.'
                  : 'No upcoming events are listed at the moment. Please check back soon.'}
              </p>
            )}
          </div>
        </section>

        {/* Past events */}
        <section className="mb-16" aria-labelledby="events-past">
          <h2
            id="events-past"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[1]}
          </h2>
          <div className="space-y-6">
            {pastEvents.length > 0 ? (
              pastEvents.map(renderEventCard)
            ) : (
              <p className="rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center font-sans text-sm text-neutral-600 sm:text-base">
                {isAr
                  ? 'لا توجد فعاليات سابقة مدرجة حالياً.'
                  : 'No past events are listed at the moment.'}
              </p>
            )}
          </div>
        </section>

        {/* Event topics */}
        <section className="mb-16" aria-labelledby="event-topics">
          <h2
            id="event-topics"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[2]}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {eventTopics.map((topic) => (
              <div key={topic.title} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold tracking-tight text-neutral-950">
                  {topic.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">{topic.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related resources */}
        <section aria-labelledby="events-related">
          <h2
            id="events-related"
            className="mb-6 border-b border-neutral-200 pb-4 font-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
          >
            {seo.h2[3]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedResources.map((item) => {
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
