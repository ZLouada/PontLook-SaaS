import type { Metadata } from 'next';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getResourceSearchMetadata } from '@/lib/seo/resources';
import { getSeoCopy } from '@/lib/seo/pages';
import { getDownloads } from '@/lib/payload/resources';
import { DownloadBreadcrumbs, DownloadGrid } from '@/components/resources/DownloadLibrary';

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

  const { alternates, robots } = await getResourceSearchMetadata('resources/downloads', lang);
  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates,
    robots,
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

export default async function DownloadsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/downloads', lang);

  const downloads = await getDownloads(lang);

  return (
    <div data-nav-light="true" data-nav-theme="light" className="min-h-screen bg-white text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
        <DownloadBreadcrumbs lang={lang} />
        <header className="mb-9 mt-6 grid gap-5 border-b border-neutral-200 pb-8 lg:grid-cols-2 lg:items-end lg:gap-8">
          <h1 className="font-heading text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.04em] rtl:leading-snug">
            {seo.h1}<span aria-hidden className="text-[#FF5C00]">.</span>
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-neutral-600 sm:text-lg">
            {isAr
              ? 'أدوات عملية لتحديد احتياجات التدريب وإعداد الموجز وتقييم النتائج. اطّلع على محتوى كل ملف قبل تحميله.'
              : 'Plan training, brief providers and evaluate results with practical tools for HR and L&D teams. Preview each resource before you download.'}
          </p>
        </header>
        <DownloadGrid items={downloads} lang={lang} />
      </div>
    </div>
  );
}
