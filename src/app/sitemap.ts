import { MetadataRoute } from 'next';
import { getSitemapArticles } from '@/lib/payload/resources';
import { getMarketContent } from '@/i18n/markets';
import { isIndexablePath } from '@/lib/seo/pages';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://pontlook.com';
  const now = new Date();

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
    const sub = item.path ? '/' + item.path : '';

    if (!item.path) {
      // Localized home pages with real country-specific content.
      const homeLanguages: Record<string, string> = {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        'en-SA': `${baseUrl}/en-sa`,
        'ar-SA': `${baseUrl}/ar-sa`,
        'en-AE': `${baseUrl}/en-ae`,
        'ar-AE': `${baseUrl}/ar-ae`,
        'x-default': `${baseUrl}/en`,
      };

      for (const locale of ['en', 'ar', 'en-sa', 'ar-sa', 'en-ae', 'ar-ae'] as const) {
        const market = getMarketContent(locale);
        routes.push({
          url: `${baseUrl}/${locale}`,
          lastModified: new Date(market.updatedAt),
          changeFrequency: item.changeFrequency,
          priority: item.priority,
          alternates: { languages: homeLanguages },
        });
      }
      continue;
    }

    // Non-home country variants canonicalise to /en or /ar, so only index the
    // primary language URLs and pair them with two-way alternates.
    const languages: Record<string, string> = {
      en: `${baseUrl}/en${sub}`,
      ar: `${baseUrl}/ar${sub}`,
      'x-default': `${baseUrl}/en${sub}`,
    };

    for (const locale of ['en', 'ar'] as const) {
      routes.push({
        url: `${baseUrl}/${locale}${sub}`,
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: { languages },
      });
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
