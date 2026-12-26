'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Download } from '@/components/icons';
import { isArabicLocale } from '@/i18n/config';
import { trackFileDownload } from '@/lib/analytics';
import type { GateResource } from './DownloadGateModal';

const DownloadGateModal = dynamic(() => import('./DownloadGateModal'), { ssr: false });

type Props = {
  resource: GateResource;
  lang: string;
  directUrl?: string;
  category: string;
  format: string;
};

export function DownloadAction({ resource, lang, directUrl, category, format }: Props) {
  const [open, setOpen] = useState(false);
  const ar = isArabicLocale(lang);
  const style = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#FF5C00] hover:text-neutral-950 focus-visible:outline-offset-4 focus-visible:outline-[#FF5C00] max-sm:w-full';
  const icon = <Download size={18} aria-hidden />;

  if (directUrl) {
    const extension = directUrl.split(/[?#]/)[0].match(/\.([a-z0-9]{1,8})$/i)?.[1] || format.toLowerCase();
    const filename = `${resource.slug}.${extension}`;
    const href = `/api/download?${new URLSearchParams({ url: directUrl, filename })}`;
    return (
      <a className={style} href={href} download={filename} onClick={() => trackFileDownload({
        file_name: filename,
        file_extension: extension,
        link_url: href,
        download_category: category,
        locale: lang,
        resource_category: category,
        resource_slug: resource.slug,
        funnel_side: 'side_a_buyer',
      })}>
        {icon}{ar ? 'تحميل الملف' : 'Download file'}
      </a>
    );
  }

  return (
    <>
      <button type="button" className={style} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {icon}{resource.downloadButtonLabel}
      </button>
      {open && <DownloadGateModal open onClose={() => setOpen(false)} lang={lang} resource={{ ...resource, format }} />}
    </>
  );
}
