'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackPontLookEvent } from '@/lib/analytics';

interface TrackedLinkProps {
  href: string;
  locale: string;
  label: string;
  section: string;
  className?: string;
  children: ReactNode;
}

/**
 * Small client island for CTA analytics. Keeps the surrounding homepage
 * sections as React Server Components while preserving click tracking.
 */
export default function TrackedLink({
  href,
  locale,
  label,
  section,
  className,
  children,
}: TrackedLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={className}
      onClick={() =>
        trackPontLookEvent({
          action: 'cta_clicked',
          locale,
          cta_label: label,
          destination: href,
          source_section: section,
        })
      }
    >
      {children}
    </Link>
  );
}
