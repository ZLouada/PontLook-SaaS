'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Clock, Layers, ChevronDown } from '@/components/icons';
import type { ArticleHeading } from './RichText';

interface BlogTableOfContentsProps {
  headings: ArticleHeading[];
  isAr?: boolean;
  readTime?: string;
  summary?: string;
  className?: string;
}

export function BlogTableOfContents({
  headings,
  isAr = false,
  readTime,
  summary,
  className = '',
}: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [isOpenMobile, setIsOpenMobile] = useState<boolean>(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current = elements[0];
      for (const element of elements) {
        if (element.getBoundingClientRect().top > 152) break;
        current = element;
      }
      setActiveId(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [headings]);

  // Scroll only the contents list, never the article itself.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !link || !list.clientHeight) return;
    const item = link.getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (item.top < bounds.top || item.bottom > bounds.bottom) {
      list.scrollTop += item.top - bounds.top - (bounds.height - item.height) / 2;
    }
  }, [activeId, isOpenMobile]);

  if (!headings.length) {
    return null;
  }

  const handleHeadingClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const topOffset = targetElement.getBoundingClientRect().top + window.pageYOffset - 144;
      window.scrollTo({ top: topOffset, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      setActiveId(id);
      window.history.replaceState(null, '', `#${id}`);
      setIsOpenMobile(false);
    }
  };

  return (
    <nav
      aria-label={isAr ? 'جدول محتويات المقال' : 'Table of Contents'}
      className={`flex flex-col rounded-2xl border border-neutral-200/90 bg-white shadow-xs px-4 py-2 lg:p-5 max-h-[calc(100dvh-9rem)] ${className}`}
    >
      {/* Top Header */}
      <div className="mb-4 hidden flex-wrap items-center justify-between gap-2 lg:flex">
        <div className="flex items-center gap-2 font-heading text-sm font-bold tracking-tight text-neutral-900">
          <Layers size={16} className="shrink-0 text-[#FF5C00]" />
          <span>{isAr ? 'المحتوى' : 'Contents'}</span>
        </div>

        {readTime && (
          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-50 px-2.5 py-1 font-mono text-[10px] text-neutral-500">
            <Clock size={11} />
            <span className="whitespace-nowrap">{readTime}</span>
          </div>
        )}
      </div>

      {summary && (
        <section className="mb-4 hidden max-h-[24dvh] overflow-y-auto lg:block rounded-xl lg:[@media(max-height:700px)]:hidden bg-[#F7F8FA] p-3.5" aria-label={isAr ? 'ملخص سريع' : 'Quick overview'}>
          <h2 className="mb-1.5 font-heading text-xs font-bold text-[#172B3F]">
            {isAr ? 'ملخص سريع' : 'Quick Overview'}
          </h2>
          <p className="text-[11px] leading-relaxed text-[#596675]">{summary}</p>
        </section>
      )}

      {headings.length > 0 && (
        <>
          <h3 className="mb-2 hidden lg:block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            {isAr ? 'أقسام المقال' : 'Article sections'}
          </h3>

          {/* Mobile Accordion Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-expanded={isOpenMobile}
              onClick={() => setIsOpenMobile(!isOpenMobile)}
              className="flex w-full items-center justify-between gap-2 py-2 text-xs font-semibold text-neutral-700 hover:text-black"
            >
              <Layers size={16} className="shrink-0 text-[#FF5C00]" />
              <span className="min-w-0 flex-1 truncate text-start">
                {isOpenMobile
                  ? (isAr ? 'إخفاء الأقسام' : 'Hide sections')
                  : headings.find(heading => heading.id === activeId)?.text || (isAr ? 'المحتوى' : 'Contents')}
              </span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${isOpenMobile ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* List of Headings */}
          <ul ref={listRef} className={`min-h-0 space-y-1.5 overflow-y-auto overscroll-contain max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[55dvh] max-lg:rounded-xl max-lg:border max-lg:bg-white max-lg:p-3 max-lg:shadow-lg ${isOpenMobile ? 'block' : 'hidden lg:block'}`}>
            {headings.map((heading) => {
              const isActive = activeId === heading.id;
              const isH3 = heading.level === 3;

              return (
                <li key={heading.id} className={isH3 ? (isAr ? 'pr-4' : 'pl-4') : ''}>
                  <a
                    aria-current={isActive ? 'location' : undefined}
                    href={`#${heading.id}`}
                    onClick={(e) => handleHeadingClick(e, heading.id)}
                    className={`group flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs leading-snug transition-all duration-150 ${
                      isActive
                        ? 'border-l-2 border-[#FF5C00] bg-[#FF5C00]/10 font-semibold text-neutral-950 rtl:border-l-0 rtl:border-r-2'
                        : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                    }`}
                  >
                    <span
                      className={`mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                        isActive ? 'bg-[#FF5C00]' : 'bg-neutral-300 group-hover:bg-neutral-400'
                      }`}
                    />
                    <span className="break-words">{heading.text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </nav>
  );
}
