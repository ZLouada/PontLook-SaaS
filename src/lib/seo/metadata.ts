import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';
import { getBaseLanguage } from '@/i18n/config';
import { isIndexablePath, normalizeSeoPath } from './pages';

export const SITE_URL = 'https://pontlook.com';

// Regional routes stay usable, but the shared content has one URL per language.
export function constructAlternates(lang: Locale | string, path: string = '') {
  const cleanPath = normalizeSeoPath(path);
  const suffix = cleanPath ? `/${cleanPath}` : '';
  const en = `${SITE_URL}/en${suffix}`;
  const ar = `${SITE_URL}/ar${suffix}`;
  return {
    canonical: getBaseLanguage(lang) === 'ar' ? ar : en,
    languages: { en, ar, 'x-default': en },
  };
}

export function getPageRobots(path: string): Metadata['robots'] {
  return isIndexablePath(path)
    ? { index: true, follow: true }
    : { index: false, follow: true };
}


/**
 * Dedicated icons and favicons for the For Providers section.
 */
export const providerIcons: Metadata['icons'] = {
  icon: [
    { url: '/favicon-providers.ico', sizes: 'any' },
    { url: '/favicon-providers-16x16.png', sizes: '16x16', type: 'image/png' },
    { url: '/favicon-providers-32x32.png', sizes: '32x32', type: 'image/png' },
    { url: '/favicon-providers-48x48.png', sizes: '48x48', type: 'image/png' },
    { url: '/android-chrome-providers-192x192.png', sizes: '192x192', type: 'image/png' },
    { url: '/android-chrome-providers-512x512.png', sizes: '512x512', type: 'image/png' },
  ],
  shortcut: '/favicon-providers.ico',
  apple: [
    { url: '/apple-touch-icon-providers.png', sizes: '180x180', type: 'image/png' },
  ],
};
