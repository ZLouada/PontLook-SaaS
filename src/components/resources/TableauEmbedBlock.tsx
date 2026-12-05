'use client';

import React from 'react';
import { Download, ExternalLink } from '@/components/icons';
import { normalizeTableauViewUrl } from '@/lib/tableau';

interface TableauWorkbook {
  id?: number | string;
  url?: string | null;
  filename?: string | null;
}

interface TableauEmbedBlockProps {
  viewUrl?: string | null;
  caption?: string | null;
  workbook?: TableauWorkbook | number | string | null;
  isAr?: boolean;
}

export function TableauEmbedBlock({
  viewUrl,
  caption,
  workbook,
  isAr = false,
}: TableauEmbedBlockProps) {
  const safeViewUrl = normalizeTableauViewUrl(viewUrl);
  const workbookData = typeof workbook === 'object' && workbook ? workbook : null;
  const workbookUrl = workbookData?.url || null;
  const workbookName = workbookData?.filename || 'Tableau workbook';

  if (!safeViewUrl && !workbookUrl) return null;

  return (
    <figure className="my-10 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
      {safeViewUrl ? (
        <div className="relative aspect-video w-full bg-[#0F172A]">
          <iframe
            src={safeViewUrl}
            title={caption || 'Interactive Tableau visualization'}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="fullscreen"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="flex aspect-video items-center justify-center bg-slate-50 text-sm text-slate-500">
          Tableau visualization unavailable
        </div>
      )}

      {(caption || workbookUrl) && (
        <figcaption className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          {caption && <span className="text-sm leading-relaxed text-slate-600">{caption}</span>}
          {workbookUrl && (
            <a
              href={workbookUrl}
              download={workbookName}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#C93D07] hover:text-[#FF5500]"
            >
              <Download size={15} />
              <span>{isAr ? 'تحميل ملف Tableau' : 'Download workbook'}</span>
              <ExternalLink size={13} />
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
