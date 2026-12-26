import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from '@/components/icons';
import { isArabicLocale } from '@/i18n/config';
import { downloadPath, downloadPreview } from '@/lib/downloads';
import type { AdaptedDownload } from '@/lib/payload/resources';
import { ResourceImage } from './ResourceImage';

export function DownloadBreadcrumbs({ lang, detail = false }: { lang: string; detail?: boolean }) {
  const ar = isArabicLocale(lang);
  const downloads = ar ? 'التحميلات' : 'Downloads';
  return (
    <nav aria-label={ar ? 'مسار التنقل' : 'Breadcrumb'} className="flex items-center gap-2 text-sm font-semibold text-neutral-600">
      <span aria-hidden className="me-1 h-0.5 w-8 bg-[#FF5C00]" />
      <Link href={`/${lang}/resources`} className="hover:underline">{ar ? 'الموارد' : 'Resources'}</Link>
      <ChevronRight aria-hidden size={14} className="rtl:rotate-180" />
      {detail ? (
        <Link href={`/${lang}/resources/downloads`} className="hover:underline">{downloads}</Link>
      ) : <span aria-current="page" className="text-neutral-950">{downloads}</span>}
    </nav>
  );
}

export function DownloadCover({ image, priority = false }: { image: string | null; priority?: boolean }) {
  const local = image?.startsWith('/payload-media/');
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F8F7F4] ring-1 ring-inset ring-black/5">
      <ResourceImage
        src={local ? `${image}${image?.includes('?') ? '&' : '?'}cover=3` : image}
        alt=""
        fill
        priority={priority}
        unoptimized={local}
        sizes="(max-width: 767px) 100vw, (max-width: 1280px) 48vw, 592px"
        className="object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
      />
    </div>
  );
}

export function DownloadGrid({ items, lang, nested = false }: {
  items: AdaptedDownload[];
  lang: string;
  nested?: boolean;
}) {
  const ar = isArabicLocale(lang);
  const Heading = nested ? 'h3' : 'h2';
  if (!items.length) {
    return <p className="text-neutral-600">{ar ? 'لا توجد تحميلات متاحة حالياً.' : 'No downloads are available yet.'}</p>;
  }
  return (
    <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-y-14">
      {items.map((item, index) => {
        const { title, description } = downloadPreview(item, lang);
        return (
          <Link
            key={item.id}
            href={`/${lang}/${downloadPath(item.slug)}`}
            aria-label={title}
            className="group min-w-0 rounded-2xl outline-offset-4 focus-visible:outline-[#FF5C00]"
          >
            <DownloadCover image={item.image} priority={!nested && index < 2} />
            <div className="mt-5 flex items-start justify-between gap-3">
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-600">
                  {item.category}
                  <span aria-hidden className="h-1 w-1 rounded-full bg-[#FF5C00]" />
                  <bdi dir="ltr">{[item.format, item.fileSize].filter(Boolean).join(' · ')}</bdi>
                </div>
                <Heading className="mt-2 font-heading text-xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-2xl rtl:leading-relaxed">
                  {title}
                </Heading>
                {description && <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-neutral-600">{description}</p>}
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-neutral-300 text-neutral-950 transition-colors group-hover:border-[#FF5C00] group-hover:bg-[#FF5C00] group-focus-visible:bg-[#FF5C00]">
                <ArrowUpRight aria-hidden size={20} className="rtl:-scale-x-100" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
