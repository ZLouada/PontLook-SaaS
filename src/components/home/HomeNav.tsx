'use client';

import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { getOppositeLanguageLocale, isArabicLocale } from '@/i18n/config';
import { trackPontLookEvent } from '@/lib/analytics';

interface HomeNavProps {
  lang: Locale;
}

const LABELS = {
  en: {
    solutions: 'Solutions',
    about: 'About',
    resources: 'Resources',
    language: 'العربية',
    talk: 'Let’s talk',
  },
  ar: {
    solutions: 'الحلول',
    about: 'من نحن',
    resources: 'الموارد',
    language: 'English',
    talk: 'لنتحدث',
  },
} as const;

export default function HomeNav({ lang }: HomeNavProps) {
  const isAr = isArabicLocale(lang);
  const copy = LABELS[isAr ? 'ar' : 'en'];
  const oppositeLang = getOppositeLanguageLocale(lang);
  const locale = String(lang);
  const contactHref = `/${lang}/contact`;

  return (
    <header className="fixed inset-x-0 top-0 z-30 pt-3.5">
      <div className="mx-auto max-w-[1120px] px-6">
        <nav className="flex items-center justify-between gap-4 rounded-full border border-white/10 bg-[rgba(12,12,13,0.72)] py-[9px] pe-[10px] ps-[22px] backdrop-blur-[18px]">
          <Link
            href={`/${lang}`}
            className="shrink-0 whitespace-nowrap font-heading text-[19px] font-bold tracking-tight text-white"
          >
            PontLook
          </Link>

          <div className="hidden items-center gap-[30px] text-sm font-medium text-[#8C8C96] md:flex">
            <Link
              href={`/${lang}/find-training`}
              prefetch={false}
              className="transition-colors hover:text-white"
            >
              {copy.solutions}
            </Link>
            <Link
              href={`/${lang}/who-we-are`}
              prefetch={false}
              className="transition-colors hover:text-white"
            >
              {copy.about}
            </Link>
            <Link
              href={`/${lang}/resources`}
              prefetch={false}
              className="transition-colors hover:text-white"
            >
              {copy.resources}
            </Link>
          </div>

          <div className="flex items-center gap-4 text-sm font-medium">
            <Link
              href={`/${oppositeLang}`}
              prefetch={false}
              className="shrink-0 whitespace-nowrap text-[#8C8C96] transition-colors hover:text-white"
            >
              {copy.language}
            </Link>

            <Link
              href={contactHref}
              prefetch={false}
              onClick={() =>
                trackPontLookEvent({
                  action: 'cta_clicked',
                  locale,
                  cta_label: copy.talk,
                  destination: contactHref,
                  source_section: 'navbar',
                })
              }
              className="shrink-0 whitespace-nowrap rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#d8d8dc]"
            >
              {copy.talk}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
