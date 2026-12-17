import { cache } from 'react';
import { getBaseLanguage, type Locale } from '@/i18n/config';
import { getDownloads, getEvents, getPodcasts, type AdaptedEvent } from '@/lib/payload/resources';
import { constructAlternates } from './metadata';

export function splitEvents(events: AdaptedEvent[], now = Date.now()) {
  const upcomingEvents: AdaptedEvent[] = [];
  const pastEvents: AdaptedEvent[] = [];
  // Payload returns dates in ascending order. Skip invalid dates instead of advertising them.
  for (const event of events) {
    const date = Date.parse(event.isoDate || '');
    if (!Number.isFinite(date) || !event.title.trim()) continue;
    (date >= now ? upcomingEvents : pastEvents).push(event);
  }
  return { upcomingEvents, pastEvents: pastEvents.reverse() };
}

// The sitemap and page robots must agree, including when a collection is empty.
// The data layer memoizes these queries for the current render.
const isResourceIndexable = cache(async (path: string, lang: 'en' | 'ar'): Promise<boolean> => {
  switch (path) {
    case 'resources/events':
      return splitEvents(await getEvents(lang)).upcomingEvents.length > 0;
    case 'resources/podcasts':
      return (await getPodcasts(lang)).some((ep) =>
        Boolean(ep.title.trim() && ep.audioUrl.trim() && ep.desc.trim())
      );
    case 'resources/downloads':
      return (await getDownloads(lang)).length > 0;
    default:
      return true;
  }
});

export async function getResourceSearchMetadata(path: string, lang: Locale) {
  const [en, ar] = await Promise.all([
    isResourceIndexable(path, 'en'),
    isResourceIndexable(path, 'ar'),
  ]);
  const { canonical, languages } = constructAlternates(lang, path);
  return {
    alternates: { canonical, languages: en && ar ? languages : undefined },
    robots: { index: getBaseLanguage(lang) === 'ar' ? ar : en, follow: true },
  };
}
