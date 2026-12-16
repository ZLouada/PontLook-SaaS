'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import type { NavbarResourcesCardData } from './Navbar';
import type { Locale } from '@/i18n/config';

/**
 * The home page runs its own full-bleed hero, so the global navbar is hidden
 * there only. Every other route keeps the navbar as before.
 */
const HOME_SEGMENTS = new Set([
  'en',
  'ar',
  'en-sa',
  'ar-sa',
  'en-ae',
  'ar-ae',
]);

export default function ConditionalNavbar({
  lang,
  resourcesCard,
}: {
  lang: Locale;
  resourcesCard: NavbarResourcesCardData;
}) {
  const pathname = usePathname() || '';
  const segments = pathname.split('/').filter(Boolean);
  const isHome = segments.length === 1 && HOME_SEGMENTS.has(segments[0]);

  if (isHome) return null;

  return <Navbar lang={lang} resourcesCard={resourcesCard} />;
}
