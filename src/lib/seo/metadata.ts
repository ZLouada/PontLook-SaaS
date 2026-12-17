import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';
import { getBaseLanguage } from '@/i18n/config';
import { isIndexablePath, normalizeSeoPath } from './pages';

export const SITE_URL = 'https://pontlook.com';

/**
 * Construct canonical and hreflang alternates.
 *
 * Home pages for the six locales carry distinct localized content and are
 * self-canonical with six-way alternates. Non-home routes exist in English and
 * Arabic; country-prefixed duplicates canonicalise to /en or /ar.
 */
export function constructAlternates(lang: Locale | string, path: string = ''): Metadata['alternates'] {
  const cleanPath = normalizeSeoPath(path);
  const normalizedPath = cleanPath ? `/${cleanPath}` : '';
  const baseLang = getBaseLanguage(lang);

  if (!cleanPath) {
    return {
      canonical: `${SITE_URL}/${lang}`,
      languages: {
        en: `${SITE_URL}/en`,
        ar: `${SITE_URL}/ar`,
        'en-SA': `${SITE_URL}/en-sa`,
        'ar-SA': `${SITE_URL}/ar-sa`,
        'en-AE': `${SITE_URL}/en-ae`,
        'ar-AE': `${SITE_URL}/ar-ae`,
        'x-default': `${SITE_URL}/en`,
      },
    };
  }

  return {
    canonical: `${SITE_URL}/${baseLang}${normalizedPath}`,
    languages: {
      en: `${SITE_URL}/en${normalizedPath}`,
      ar: `${SITE_URL}/ar${normalizedPath}`,
      'x-default': `${SITE_URL}/en${normalizedPath}`,
    },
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
