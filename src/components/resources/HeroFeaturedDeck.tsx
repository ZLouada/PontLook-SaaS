'use client';

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { getBaseLanguage } from '@/i18n/config';
import type { HeroDeckCard } from './hero-deck.types';

const ORANGE = '#FF5500';

interface HeroFeaturedDeckProps {
  cards: HeroDeckCard[];
  lang: Locale;
  children: ReactNode;
}

/**
 * Minimal client island for deck navigation and search. Hero copy/CTAs/KPIs
 * are passed through as server-rendered children and remain Server Components.
 */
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

  if (total === 0) return null;

  const safeIndex = Math.min(activeIndex, total - 1);
  const active = cards[safeIndex] ?? cards[0];
  const sign = isAr ? -1 : 1;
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

  const stackStyle = (offset: number): React.CSSProperties => {
    if (offset === 1) {
      return {
        transform: `translate3d(${sign * 18}px, 16px, 0) scale(0.965) rotate(${sign * 1.1}deg)`,
        zIndex: 30,
      };
    }
    return {
      transform: `translate3d(${sign * 34}px, 32px, 0) scale(0.93) rotate(${sign * -1.2}deg)`,
      zIndex: 20,
    };
  };

  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <style jsx global>{`
        @keyframes heroDeckEnter {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.992);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .hero-deck-enter {
          animation: heroDeckEnter 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-deck-enter {
            animation: none;
          }
        }
      `}</style>

      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-6">{children}</div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
            {/* Index watermark: behind the deck on smaller screens */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 end-0 z-0 select-none font-heading text-[clamp(130px,18vw,220px)] font-extrabold leading-none tracking-[-0.06em] text-white/[0.08] xl:hidden"
            >
              {active.indexLabel}
            </span>

            {/* Index watermark: fully visible beside the deck on wide screens */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute start-full top-1/2 z-0 hidden -translate-y-1/2 select-none ps-3 font-heading text-[clamp(96px,8vw,112px)] font-extrabold leading-none tracking-[-0.06em] text-white/[0.14] xl:block"
            >
              {active.indexLabel}
            </span>

            <div
              ref={deckRef}
              className="relative z-10 touch-pan-y overscroll-x-contain select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {[1, 2].map((offset) => {
                if (total <= offset) return null;
                const stackIndex = (safeIndex + offset) % total;
                const stackCard = cards[stackIndex];
                return (
                  <button
                    key={`stack-${stackCard.id}-${offset}`}
                    type="button"
                    onClick={() => setActiveIndex(stackIndex)}
                    aria-label={
                      isAr ? `عرض الملخص: ${stackCard.title}` : `View brief: ${stackCard.title}`
                    }
                    className="absolute inset-x-0 top-0 h-full rounded-2xl border border-white/10 bg-[#0F172A] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
                    style={stackStyle(offset)}
                  >
                    <span className="sr-only">{stackCard.title}</span>
                  </button>
                );
              })}

              <article className="relative z-40 min-h-[340px] overflow-hidden rounded-2xl bg-white text-slate-950 shadow-2xl ring-1 ring-black/5">
                <div className="h-1 w-full shrink-0" style={{ backgroundColor: ORANGE }} />
                <div key={active.id} className="hero-deck-enter flex min-h-[336px] flex-col p-6 sm:p-8">
                  <div
                    className={`flex items-center justify-between gap-3 border-b border-slate-200 pb-3.5 text-[10px] uppercase tracking-[0.14em] text-slate-500 sm:text-[11px] ${metaFont}`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                      <span className="truncate">
                        {active.statusBadge}
                        <span aria-hidden="true"> • </span>
                        {active.readingTimeLabel}
                      </span>
                    </span>
                    <span className="shrink-0 tabular-nums">{active.docCode}</span>
                  </div>

                  <div className="mt-6 flex min-h-0 flex-1 items-start gap-4">
                    <span className="font-heading text-[52px] font-extrabold leading-[0.9] tracking-[-0.05em] tabular-nums text-[#FF5500] ltr:-translate-x-2 rtl:translate-x-2 sm:text-[64px]">
                      {active.indexLabel}
                    </span>
                    <div className="min-w-0 pt-1">
                      <h2 className="line-clamp-2 font-heading text-[21px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[26px]">
                        {active.title}
                      </h2>
                      <p className="mt-3 line-clamp-3 text-[13px] leading-[1.65] text-slate-600 sm:text-[14px]">
                        {active.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <Link
                      href={active.href}
                      className="group/link inline-flex items-center gap-2 text-[13px] font-semibold text-slate-950 transition-colors hover:text-[#FF5500]"
                    >
                      <span>{active.ctaLabel}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1"
                      >
                        {isAr ? '←' : '→'}
                      </span>
                    </Link>
                    <span className={`shrink-0 text-[10px] uppercase tracking-[0.14em] text-slate-500 ${metaFont}`}>
                      {active.footerTag}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 lg:grid-cols-12">
        <div className="flex items-center gap-4 lg:col-start-7 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono text-sm tracking-widest text-slate-500">
            <span className="font-bold text-white tabular-nums">{active.indexLabel}</span>
            <span>/</span>
            <span className="tabular-nums">{String(total).padStart(2, '0')}</span>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(-1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all hover:border-white/40 hover:text-white active:scale-90"
                aria-label={isAr ? 'الملخص السابق' : 'Previous brief'}
              >
                <svg className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all hover:border-white/40 hover:text-white active:scale-90"
                aria-label={isAr ? 'الملخص التالي' : 'Next brief'}
              >
                <svg className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}

          <details className="group/search ms-2">
            <summary
              className="flex cursor-pointer list-none items-center gap-2 rounded-full px-2 py-1.5 text-xs text-slate-400 transition-colors hover:text-white [&::-webkit-details-marker]:hidden"
              aria-label={isAr ? 'ابحث في الموارد' : 'Search resources'}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="hidden sm:inline">{isAr ? 'بحث' : 'Search'}</span>
            </summary>
            <form action={`/${lang}/resources/blog`} method="get" className="mt-2 flex items-center gap-1.5">
              <input
                type="search"
                name="q"
                placeholder={isAr ? 'ابحث في الموارد...' : 'Search resources...'}
                className="w-40 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white outline-none transition-colors placeholder:text-slate-500 focus:border-[#FF5500] sm:w-56"
              />
              <button
                type="submit"
                className="rounded-full px-2 py-1.5 text-xs text-slate-300 hover:text-white"
              >
                {isAr ? 'بحث' : 'Go'}
              </button>
            </form>
          </details>
        </div>
      </div>

      <span aria-live="polite" className="sr-only">
        {active.indexLabel} / {String(total).padStart(2, '0')}: {active.title}
      </span>
    </div>
  );
}
