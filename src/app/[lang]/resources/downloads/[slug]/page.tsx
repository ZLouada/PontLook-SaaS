import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DownloadAction } from '@/components/resources/DownloadAction';
import { DownloadBreadcrumbs, DownloadCover, DownloadGrid } from '@/components/resources/DownloadLibrary';
import { getBaseLanguage, isArabicLocale, type Locale } from '@/i18n/config';
import { downloadPath, downloadPreview } from '@/lib/downloads';
import { getDownloads } from '@/lib/payload/resources';
import { constructAlternates, SITE_URL } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const revalidate = 60;

// Generate and cache a page on first visit, including newly published slugs.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ lang: Locale; slug: string }> };

async function getPage({ params }: Props) {
  const { lang, slug } = await params;
  const items = await getDownloads(lang);
  const item = items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const preview = downloadPreview(item, lang);
  const alternates = constructAlternates(lang, downloadPath(item.slug));
  const summary = preview.description || preview.contents[0] || `${preview.title} · ${item.category} · ${item.format}`;
  const image = new URL(item.image || '/images/brand/og-main.png', SITE_URL).href;
  return { lang, item, items, ...preview, alternates, summary, image, ar: isArabicLocale(lang) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, image, ar, alternates } = await getPage(props);
  const description = summary.length > 160 ? summary.slice(0, 157).replace(/\s+\S*$/, '') + '…' : summary;
  const images = [{ url: image, alt: title }];
  return {
    title: { absolute: `${title} | PontLook` },
    description,
    alternates,
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: 'PontLook',
      locale: ar ? 'ar_SA' : 'en_US',
      url: alternates.canonical,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function DownloadPage(props: Props) {
  const { lang, item, items, ar, title, description, summary, image, contents, pageCount, alternates } = await getPage(props);
  const resources = `${SITE_URL}/${getBaseLanguage(lang)}/resources`;
  const related = items.filter((entry) => entry.id !== item.id).sort((a, b) =>
    Number(b.categorySlug === item.categorySlug) - Number(a.categorySlug === item.categorySlug)
  ).slice(0, 2);
  const schema = [
    buildBreadcrumbSchema([
      { name: ar ? 'الموارد' : 'Resources', url: resources },
      { name: ar ? 'التحميلات' : 'Downloads', url: `${resources}/downloads` },
      { name: title, url: alternates.canonical },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: title,
      description: summary,
      url: alternates.canonical,
      image,
      about: item.category,
      encodingFormat: item.format === 'PDF' ? 'application/pdf' : item.format,
      publisher: { '@type': 'Organization', name: 'PontLook', url: SITE_URL },
    },
  ];

  return (
    <div data-nav-light="true" data-nav-theme="light" className="min-h-screen bg-white text-neutral-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <article>
        <header className="bg-[#F8F7F4]">
          <div className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8 lg:pt-36">
            <DownloadBreadcrumbs lang={lang} detail />
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-neutral-600">
                  <bdi dir="ltr">{[item.format, item.fileSize].filter(Boolean).join(' · ')}</bdi>
                  {pageCount && (
                    <span className="border-s border-neutral-300 ps-3">
                      {ar ? `${pageCount} صفحات باللغة الإنجليزية` : `${pageCount} pages · English`}
                    </span>
                  )}
                </div>
                <h1 className="mt-4 text-balance font-heading text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.035em] rtl:leading-snug">
                  {title}
                </h1>
                {description && <p className="mt-5 max-w-lg whitespace-pre-line text-base leading-relaxed text-neutral-600 sm:text-lg">{description}</p>}
                <div className="mt-7">
                  <DownloadAction
                    lang={lang}
                    resource={{
                      id: item.id,
                      slug: item.slug,
                      title,
                      requireProEmail: item.requireProEmail,
                      downloadButtonLabel: item.downloadButtonLabel,
                    }}
                    directUrl={item.isDownloadable ? undefined : item.fileUrl}
                    category={item.category}
                    format={item.format}
                  />
                  <p className="mt-3 text-xs text-neutral-600 max-sm:text-center">
                    {item.isDownloadable
                      ? item.requireProEmail
                        ? (ar ? 'يتطلب بريداً إلكترونياً للعمل' : 'Work email required')
                        : (ar ? 'يتطلب بريداً إلكترونياً' : 'Email required')
                      : (ar ? 'تحميل مباشر دون تعبئة نموذج' : 'Direct download, no form required')}
                  </p>
                </div>
              </div>
              <div className="rounded-2xl shadow-[0_18px_34px_-18px_rgba(10,20,40,0.35)] ring-1 ring-black/5">
                <DownloadCover image={item.image} priority />
              </div>
            </div>
          </div>
        </header>
        {contents.length > 0 && (
          <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_2fr] lg:px-8">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">{ar ? 'محتويات الملف' : 'What’s inside'}</h2>
            <ol className="divide-y divide-neutral-200 border-y border-neutral-200">
              {contents.map((text, index) => (
                <li key={index} className="flex items-baseline gap-4 py-5 sm:gap-8">
                  <span className="min-w-14 shrink-0 text-sm font-bold tabular-nums text-[#A43C00]">
                    {pageCount ? (ar ? `صفحة ${index + 2}` : `Page ${index + 2}`) : String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="leading-relaxed text-neutral-800 [overflow-wrap:anywhere] sm:text-lg">{text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </article>
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">{ar ? 'تحميلات أخرى' : 'More downloads'}</h2>
            <Link href={`/${lang}/resources/downloads`} className="text-sm font-semibold underline decoration-[#FF5C00] decoration-2 underline-offset-[6px]">
              {ar ? 'كافة التحميلات' : 'View all downloads'}
            </Link>
          </div>
          <DownloadGrid items={related} lang={lang} nested />
        </section>
      )}
    </div>
  );
}
