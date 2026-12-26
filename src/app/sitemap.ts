import { MetadataRoute } from 'next';
import { downloadPath } from '@/lib/downloads';
import { getDownloads, getSitemapArticles } from '@/lib/payload/resources';
import { constructAlternates, SITE_URL } from '@/lib/seo/metadata';
import { getResourceSearchMetadata } from '@/lib/seo/resources';
import { getMarketContent } from '@/i18n/markets';
import { isIndexablePath } from '@/lib/seo/pages';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  // Core routes. Noindex utility forms and retired /returns-faq are excluded.
  const corePaths = [
    { path: '', changeFrequency: 'weekly' as const, priority: 1.0 },
    { path: 'who-we-are', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: 'find-training', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: 'find-training/request', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: 'for-providers', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: 'contact', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: 'faq', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: 'resources', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: 'resources/blog', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: 'resources/podcasts', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: 'resources/downloads', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: 'resources/events', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: 'terms-of-service', changeFrequency: 'yearly' as const, priority: 0.5 },
    { path: 'privacy-policy', changeFrequency: 'yearly' as const, priority: 0.5 },
  ];

  const routes: MetadataRoute.Sitemap = [];

  for (const item of corePaths) {
    if (!isIndexablePath(item.path)) continue;
    const locales = ['en', 'ar'] as const;
    const metadata = await Promise.all(locales.map((locale) => getResourceSearchMetadata(item.path, locale)));
    for (const [index, locale] of locales.entries()) {
      const { alternates: { canonical, languages }, robots } = metadata[index];
      if (!robots.index) continue;
      routes.push({
        url: canonical,
        lastModified: item.path ? undefined : new Date(getMarketContent(locale).updatedAt),
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: languages ? { languages } : undefined,
      });
    }
  }

  // Use the same published, file-backed collection as the download pages.
  for (const lang of ['en', 'ar'] as const) {
    for (const item of await getDownloads(lang)) {
      const { canonical, languages } = constructAlternates(lang, downloadPath(item.slug));
      routes.push({ url: canonical, alternates: { languages } });
    }
  }

  // Fetch published articles dynamically from Payload CMS
  const articles = await getSitemapArticles();

  for (const article of articles) {
    const enUrl = `${baseUrl}/en/resources/blog/${article.slug}`;
    const arUrl = `${baseUrl}/ar/resources/blog/${article.slug}`;

    const rawDate = article.updatedAt || article.publishedAt;
    const lastModDate = rawDate ? new Date(rawDate) : undefined;
    const validLastMod = lastModDate && !isNaN(lastModDate.getTime()) ? lastModDate : undefined;

    const languages: Record<string, string> = {};
    if (article.hasEn) languages.en = enUrl;
    if (article.hasAr) languages.ar = arUrl;
    if (article.hasEn) {
      languages['x-default'] = enUrl;
    } else if (article.hasAr) {
      languages['x-default'] = arUrl;
    }

    const hasMultipleLangs = Object.keys(languages).filter((k) => k !== 'x-default').length > 1;
    const alternates = hasMultipleLangs ? { languages } : undefined;

    if (article.hasEn) {
      routes.push({
        url: enUrl,
        lastModified: validLastMod,
        alternates,
      });
    }

    if (article.hasAr) {
      routes.push({
        url: arUrl,
        lastModified: validLastMod,
        alternates,
      });
    }
  }

  return routes;
}
