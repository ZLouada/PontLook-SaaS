'use client';

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowDown, ChevronRight } from '@/components/icons';
import type { Locale } from '@/i18n/config';
import { getBaseLanguage } from '@/i18n/config';
import type { HeroDeckCard } from './hero-deck.types';

const sections = [
  ['blog-articles', 'Articles', 'المقالات'],
  ['downloads', 'Downloads', 'التنزيلات'],
  ['events', 'Events', 'الفعاليات'],
  ['podcasts', 'Podcasts', 'البودكاست'],
] as const;

interface HeroFeaturedDeckProps {
  cards: HeroDeckCard[];
  lang: Locale;
  children: ReactNode;
}

export default function HeroFeaturedDeck({ cards, lang, children }: HeroFeaturedDeckProps) {
  const isAr = getBaseLanguage(lang) === 'ar';
  const total = cards.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const deckRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (direction: 1 | -1) => {
      if (total < 2) return;
      setActiveIndex((prev) => (prev + direction + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (total < 2) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as Node | null;
      const withinDeck = target ? deckRef.current?.contains(target) : false;
      if (target !== document.body && !withinDeck) return;
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement ||
        (event.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }
      if (event.key === 'ArrowRight') go(isAr ? -1 : 1);
      if (event.key === 'ArrowLeft') go(isAr ? 1 : -1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [go, isAr, total]);

  if (total === 0) return <div className="relative">{children}</div>;

  const safeIndex = Math.min(activeIndex, total - 1);
  const active = cards[safeIndex] ?? cards[0];

  const metaFont = isAr ? 'font-sans' : 'font-mono';

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.changedTouches[0];
    touchStartXRef.current = touch.screenX;
    touchStartYRef.current = touch.screenY;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const touch = event.changedTouches[0];
    const diffX = touch.screenX - touchStartXRef.current;
    const diffY = touch.screenY - touchStartYRef.current;
    if (Math.abs(diffX) < 45 || Math.abs(diffX) < Math.abs(diffY)) return;
    if (diffX > 0) go(isAr ? 1 : -1);
    else go(isAr ? -1 : 1);
  };

  return (
    <div className="relative z-10">
      <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14 xl:gap-20">
        <div className="min-w-0">{children}</div>

        <div
          ref={deckRef}
          role="region"
          aria-label={isAr ? 'موارد مختارة' : 'Featured resources'}
          className="mx-auto w-full min-w-0 max-w-[540px] lg:me-0"
        >
          <div
            className="relative isolate touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div aria-hidden="true" className="absolute inset-x-3 -bottom-2 top-4 -z-10 rounded-3xl bg-[#FF5500]" />
            <article className="rounded-3xl bg-white p-5 text-slate-950 shadow-2xl sm:p-8">
              <Link
                href={active.href}
                className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500]"
              >
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 text-xs uppercase tracking-wider text-slate-600 rtl:tracking-normal ${metaFont}`}>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
                    {active.statusBadge}
                  </span>
                  <span>{active.readingTimeLabel}</span>
                </div>
                <div aria-live="polite" aria-atomic="true">
                  <h2 className="mt-5 break-words font-heading text-2xl font-bold leading-[1.14] tracking-tight sm:text-[32px] rtl:leading-snug">
                    {active.title}
                  </h2>
                  <p className="mt-3 break-words text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {active.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  <span className={`text-[11px] uppercase tracking-wider text-slate-500 rtl:tracking-normal ${metaFont}`}>
                    {active.footerTag}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    {active.ctaLabel}
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FF5500] text-white motion-safe:transition-transform motion-safe:group-hover:translate-x-1 rtl:motion-safe:group-hover:-translate-x-1">
                      <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          </div>

          {total > 1 && (
            <div className="mt-7 flex items-center gap-4">
              <span className="font-mono text-sm tabular-nums text-slate-400" dir="ltr">
                <span className="text-white">{active.indexLabel}</span> / {String(total).padStart(2, '0')}
              </span>
              <div className="flex flex-1 gap-1" aria-hidden="true">
                {cards.map((card, index) => (
                  <span key={card.id} className={`h-0.5 flex-1 rounded-full ${index === safeIndex ? 'bg-[#FF5500]' : 'bg-white/20'}`} />
                ))}
              </div>
              <div className="flex gap-2">
                {([-1, 1] as const).map((direction) => (
                  <button
                    key={direction}
                    type="button"
                    onClick={() => go(direction)}
                    aria-label={direction === -1
                      ? (isAr ? 'المورد السابق' : 'Previous resource')
                      : (isAr ? 'المورد التالي' : 'Next resource')}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-slate-950 focus-visible:outline-[#FF5500]"
                  >
                    <ChevronRight size={18} className={direction === -1 ? 'ltr:rotate-180' : 'rtl:rotate-180'} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <nav aria-label={isAr ? 'أقسام الموارد' : 'Resource sections'} className="mt-10 grid grid-cols-2 gap-x-5 border-t border-white/15 pt-4 sm:grid-cols-4 sm:gap-x-10 lg:mt-14">
        {sections.map(([id, en, ar]) => (
          <a key={id} href={`#browse-${id}`} className="group flex items-center justify-between gap-2 py-3 text-sm font-semibold text-slate-300 hover:text-white">
            {isAr ? ar : en}
            <ArrowDown size={16} aria-hidden="true" className="text-[#FF5500] motion-safe:transition-transform motion-safe:group-hover:translate-y-1" />
          </a>
        ))}
      </nav>
    </div>
  );
}
