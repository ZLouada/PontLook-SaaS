'use client';

import React, { useCallback, useState } from 'react';
import dynamic from 'next/dynamic';
import type { GateResource } from './DownloadGateModal';

const DownloadGateModal = dynamic(() => import('./DownloadGateModal'), { ssr: false });

interface BlogPdfGateProps {
  articleSlug: string;
  lang: string;
  children: React.ReactNode;
}

export function BlogPdfGate({ articleSlug, lang, children }: BlogPdfGateProps) {
  const [resource, setResource] = useState<GateResource | null>(null);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || event.defaultPrevented) return;

      let url: URL;
      try {
        url = new URL(link.href, window.location.origin);
      } catch {
        return;
      }

      const isSameOrigin = url.origin === window.location.origin;
      // Send a relative path for same-origin files so the server can match the
      // stored Media record URL exactly.
      const linkedFileUrl = url.searchParams.get('url') || (isSameOrigin ? url.pathname : url.href);
      const fileName = url.searchParams.get('filename') || url.pathname.split('/').pop() || '';
      const isPdf = [url.pathname, linkedFileUrl, fileName].some((value) =>
        value.toLowerCase().split('?')[0].endsWith('.pdf')
      );
      // External publications in the bibliography are direct source links.
      if (!isPdf || (!isSameOrigin && link.closest('[data-reference]'))) return;

      event.preventDefault();
      event.stopPropagation();
      setResource({
        slug: articleSlug,
        title: link.textContent?.trim() || fileName || 'PDF resource',
        requireProEmail: true,
        articleSlug,
        fileUrl: linkedFileUrl,
      });
    },
    [articleSlug]
  );

  return (
    <div onClick={handleClick}>
      {children}
      <DownloadGateModal
        open={Boolean(resource)}
        onClose={() => setResource(null)}
        lang={lang}
        resource={resource}
      />
    </div>
  );
}
