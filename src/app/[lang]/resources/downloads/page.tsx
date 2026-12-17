import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import Reveal from '@/components/shared/Reveal';
import { getDownloads } from '@/lib/payload/resources';
import { DownloadsLibraryClient } from '@/components/resources/DownloadsLibraryClient';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/downloads', lang);

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates: constructAlternates(lang, 'resources/downloads'),
    robots: getPageRobots('resources/downloads'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://pontlook.com/${lang}/resources/downloads`,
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

export default async function DownloadsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/downloads', lang);

  const dynamicToolkits = await getDownloads(lang);
  const sectionHeadings = seo.h2 as [string, string, string, string];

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
              <Link href={`/${lang}/resources`} className="transition-colors hover:text-black">
                {isAr ? 'الموارد' : 'Resources'}
              </Link>
              <span className="text-neutral-400">/</span>
              <span className="font-semibold text-neutral-950">
                {isAr ? 'التحميلات' : 'Downloads'}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mb-4 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
              {seo.h1}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-sans text-base font-normal leading-relaxed text-neutral-600 sm:text-lg">
              {isAr
                ? 'تصفح النماذج والأدلة ودفاتر العمل لفرق الموارد البشرية والتدريب. تظهر شروط الوصول لكل مورد قبل التحميل.'
                : 'Browse templates, guides and workbooks for HR and training teams. Access conditions for each resource are shown before you download.'}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <DownloadsLibraryClient
            initialToolkits={dynamicToolkits}
            isAr={isAr}
            lang={lang}
            sectionHeadings={sectionHeadings}
          />
        </Reveal>
      </div>
    </div>
  );
}
