'use client';

import { useEffect, useRef } from 'react';
import { useMotionPaused } from '@/components/home/redesign/useHomeMotion';
import Link from 'next/link';
import type { Locale } from '@/i18n';
import { trackPontLookEvent } from '@/lib/analytics';

function WordmarkLight() {
  const anchor = useRef<HTMLSpanElement>(null);
  const paused = useMotionPaused();

  useEffect(() => {
    const footer = anchor.current?.closest('footer');
    if (!footer || paused) return;
    const word = footer.querySelector<SVGSVGElement>('[data-brand-wordmark]');
    const light = word?.querySelector('#wordmark-light');
    function illuminate(event: PointerEvent) {
      if (!word || !light) return;
      const rect = word.getBoundingClientRect();
      light.setAttribute('cx', String((1000 * (event.clientX - rect.left)) / rect.width));
      light.setAttribute('cy', String((176 * (event.clientY - rect.top)) / rect.height));
    }
    word?.addEventListener('pointermove', illuminate);
    return () => word?.removeEventListener('pointermove', illuminate);
  }, [paused]);

  return <span hidden ref={anchor} />;
}

interface FooterCtaCardProps {
  lang: Locale;
  btnCall: string;
}

export default function FooterCtaCard({ lang, btnCall }: FooterCtaCardProps) {
  const destination = `/${lang}/contact`;
  return (
    <>
      <WordmarkLight />
      <Link
        href={destination}
        onClick={() =>
          trackPontLookEvent({
            action: 'cta_clicked',
            locale: lang,
            cta_label: btnCall,
            destination,
            source_section: 'footer_cta',
          })
        }
      >
        {btnCall}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 19 19 5M5 5h14v14" />
        </svg>
      </Link>
    </>
  );
}
