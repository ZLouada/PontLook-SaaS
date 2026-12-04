'use client';

import React, { useState, useEffect, useRef, useTransition, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Locale, isArabicLocale } from '@/i18n/config';
import { trackSiteSearch } from '@/lib/analytics';

export interface SlideCard {
  id: number;
  number: string;
  badgeEn: string;
  badgeAr: string;
  docTypeEn: string;
  docTypeAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  href: string;
  ctaEn: string;
  ctaAr: string;
  accentColor: string;
}

export const FALLBACK_CARDS: SlideCard[] = [
  {
    id: 0,
    number: 'DOC // 01',
    badgeEn: 'Featured • 8 min read',
    badgeAr: 'مميز • ٨ دقائق قراءة',
    docTypeEn: 'Q2 REPORT',
    docTypeAr: 'تقرير الربع الثاني',
    titleEn: 'The Future of B2B Training',
    titleAr: 'مستقبل التدريب المؤسسي B2B',
    descEn:
      'How GCC enterprises are shifting from broad catalog subscriptions to verified, outcome-based capability delivery.',
    descAr:
      'كيف تتحول المنشآت في الخليج من الاشتراكات العامة إلى برامج بناء الكفاءات الموجهة بالنتائج وقابلة للقياس.',
    href: '/resources/blog',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
  {
    id: 1,
    number: 'DOC // 02',
    badgeEn: 'Trends • 12 min read',
    badgeAr: 'اتجاهات • ١٢ دقيقة قراءة',
    docTypeEn: 'TREND STUDY',
    docTypeAr: 'دراسة الاتجاهات',
    titleEn: 'L&D Industry Trends',
    titleAr: 'اتجاهات قطاع التدريب والتطوير',
    descEn:
      'Decentralized learning budgets and why AI-assisted simulation cohorts outperform traditional webinar modules.',
    descAr:
      'لامركزية ميزانيات التعلم ولماذا تتفوق مجموعات المحاكاة المدعومة بالذكاء الاصطناعي على الورش التقليدية.',
    href: '/resources/blog',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
  {
    id: 2,
    number: 'DOC // 03',
    badgeEn: 'Guide • Case Study',
    badgeAr: 'دليل • دراسة حالة',
    docTypeEn: 'PLAYBOOK',
    docTypeAr: 'دليل تطبيقي',
    titleEn: 'Interactive Strategies',
    titleAr: 'استراتيجيات تفاعلية',
    descEn:
      'Action blueprints for regional enterprises transitioning teams to high-stakes practical labs and verified outcomes.',
    descAr:
      'أدلة تنفيذية للمنشآت الإقليمية لنقل الفرق إلى معامل تطبيقية عالية الكفاءة ونتائج معتمدة.',
    href: '/resources/blog',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
  {
    id: 3,
    number: 'DOC // 04',
    badgeEn: 'Executive ROI • 5 min',
    badgeAr: 'عائد الاستثمار • ٥ دقائق',
    docTypeEn: 'FINANCE WHITEPAPER',
    docTypeAr: 'ورقة بيضاء مالية',
    titleEn: 'Measuring Capability ROI',
    titleAr: 'قياس العائد على بناء القدرات',
    descEn:
      'Proven audit frameworks to correlate specialized executive training directly with measurable business performance.',
    descAr:
      'أطر تدقيق مثبتة لربط التدريب التنفيذي المتخصص مباشرة بالأداء التشغيلي والمالي للمنشأة.',
    href: '/resources/downloads',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
];

const CARDS = FALLBACK_CARDS;

interface ResourcesHeroDarkProps {
  lang: Locale;
  customTitle?: string;
  customSubtitle?: string;
  cmsCards?: SlideCard[];
}

export default function ResourcesHeroDark({
  lang,
  customTitle,
  customSubtitle,
  cmsCards,
}: ResourcesHeroDarkProps) {
  const isAr = isArabicLocale(lang);
  const router = useRouter();
  const [, startTransition] = useTransition();

  const cards = cmsCards && cmsCards.length > 0 ? cmsCards : CARDS;
  const totalCards = cards.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartXRef = useRef(0);

  const isOldDefaultTitle =
    !customTitle ||
    customTitle.toLowerCase().includes('the pontlook l&d resource hub') ||
    customTitle.toLowerCase().includes('مركز موارد التدريب والتطوير في pontlook');

  const displayTitle = isOldDefaultTitle
    ? isAr
      ? 'مركز موارد التدريب والتطوير'
      : 'L&D Resource Hub'
    : customTitle;

  const isOldDefaultSubtitle =
    !customSubtitle ||
    customSubtitle.toLowerCase().includes('insights, strategies, and resources to help organisations build stronger workforces') ||
    customSubtitle.includes('رؤى واستراتيجيات وموارد لمساعدة المنشآت على بناء كوادر أقوى');

  const displaySubtitle = isOldDefaultSubtitle
    ? isAr
      ? 'استكشف أحدث الرؤى العملية، واتجاهات القطاع، ومستقبل تدريب وتطوير الكفاءات المؤسسية.'
      : 'Explore actionable insights, industry trends, and the future of enterprise training.'
    : customSubtitle;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const nextCard = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const prevCard = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (isAr) prevCard();
        else nextCard();
      } else if (e.key === 'ArrowLeft') {
        if (isAr) nextCard();
        else prevCard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAr, nextCard, prevCard]);

  // Touch swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].screenX - touchStartXRef.current;
    if (diff > 45) {
      if (isAr) nextCard();
      else prevCard();
    } else if (diff < -45) {
      if (isAr) prevCard();
      else nextCard();
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const submittedSearch = searchQuery.trim();
    trackSiteSearch({
      search_term: submittedSearch,
      locale: lang,
    });
    startTransition(() => {
      router.push(`/${lang}/resources/blog?q=${encodeURIComponent(submittedSearch)}`);
    });
  };

  const handleDownloadGuide = () => {
    showToast(
      isAr
        ? 'جاري تجهيز دليل PontLook الشامل للموارد التدريبية...'
        : 'Compiling PontLook Q2 Intelligence PDF Guide...'
    );
    setTimeout(() => {
      router.push(`/${lang}/resources/downloads`);
    }, 900);
  };

  const activeCard = cards[currentIndex] ?? cards[0];
  const activeHref = activeCard.href.startsWith(`/${lang}`)
    ? activeCard.href
    : `/${lang}${activeCard.href.startsWith('/') ? activeCard.href : `/${activeCard.href}`}`;

  return (
    <section className="relative w-full overflow-hidden bg-[#070707] text-white rounded-b-[2.5rem] sm:rounded-b-[3.5rem] lg:rounded-b-[48px] pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 lg:pb-14 border-b border-neutral-900 shadow-2xl selection:bg-[#FF5C00]/30 selection:text-white">
      <style jsx global>{`
        @keyframes sheetIn {
          0% {
            opacity: 0;
            transform: translateY(14px) rotate(-0.8deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
          }
        }
        .animate-sheet-in {
          animation: sheetIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes livePulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.35;
            transform: scale(0.82);
          }
        }
        .animate-live-pulse {
          animation: livePulse 1.8s ease-in-out infinite;
        }
      `}</style>

      {/* Atmosphere: warm spotlight + editorial hairlines */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 72% 20%, rgba(255, 92, 0, 0.13) 0%, rgba(255, 92, 0, 0.03) 45%, transparent 75%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 0.5px, transparent 0.5px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse 70% 80% at 50% 40%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 40%, black 20%, transparent 80%)',
        }}
      />
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.35]">
        <div className="absolute top-0 bottom-0 start-[8%] w-px bg-white/[0.05]" />
        <div className="absolute top-0 bottom-0 start-1/2 w-px bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 end-[8%] w-px bg-white/[0.05]" />
      </div>

      {/* Oversized active index numeral */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-6 top-16 z-0 select-none font-heading text-[clamp(180px,26vw,360px)] font-extrabold leading-none tracking-[-0.06em] text-white/[0.035] lg:top-10"
      >
        {String(currentIndex + 1).padStart(2, '0')}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* ========================================================= */}
          {/* LEFT: Masthead — issue line, headline, pitch, actions      */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Issue line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-slate-400">
              <span className="flex items-center gap-2 text-[#FF5C00]">
                <span className="inline-block h-1.5 w-1.5 bg-[#FF5C00]" />
                {isAr ? 'استخبارات PontLook' : 'PontLook Intelligence'}
              </span>
              <span className="h-px w-8 bg-white/20" />
              <span>{isAr ? 'العدد ٠٤' : 'Issue 04'}</span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <span className="hidden sm:inline">{isAr ? 'مركز الموارد' : 'Resource Hub'}</span>
              <span className="ms-auto hidden items-center gap-2 text-slate-500 lg:flex">
                <span className="inline-block h-1 w-1 rounded-full bg-white/40" />
                {isAr ? 'الرياض · دبي' : 'Riyadh · Dubai'}
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-6 font-heading text-[clamp(42px,7vw,74px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
              {(() => {
                const words = displayTitle.trim().split(/\s+/);
                const last = words.pop() ?? '';
                const lead = words.join(' ');
                return (
                  <>
                    {lead && <>{lead} </>}
                    <span className="relative inline-block">
                      {last}
                      <svg
                        aria-hidden="true"
                        className="absolute -bottom-2 start-0 h-[7px] w-full text-[#FF5C00]"
                        viewBox="0 0 200 8"
                        preserveAspectRatio="none"
                        fill="none"
                      >
                        <path
                          d="M2 6 C 40 2, 90 2, 128 4 C 156 5.5, 178 5, 198 3"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[#FF5C00]">.</span>
                  </>
                );
              })()}
            </h1>

            {/* Orange rule + subtitle */}
            <div className="mt-6 flex gap-4">
              <span className="mt-1.5 h-[2px] w-10 shrink-0 bg-[#FF5C00]" />
              <p className="max-w-[34em] text-[15px] sm:text-[17px] leading-[1.7] text-slate-300">
                {displaySubtitle}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/${lang}/resources/blog`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF5C00] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(255,92,0,0.8)] transition-all hover:bg-white hover:text-[#0A0A0B] hover:shadow-[0_14px_40px_-14px_rgba(255,255,255,0.45)]"
              >
                <span>{isAr ? 'تصفح المكتبة' : 'Browse the library'}</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  {isAr ? '←' : '→'}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleDownloadGuide}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF5C00] hover:text-[#FF5C00] cursor-pointer"
              >
                <span>{isAr ? 'تحميل الدليل (PDF)' : 'Download the guide'}</span>
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </button>
            </div>

            {/* Trust metrics */}
            <div className="mt-10 flex items-center gap-6 sm:gap-8 border-t border-white/10 pt-5 text-xs text-slate-400">
              <div>
                <span className="block font-heading text-xl font-bold tracking-tight text-white">84%</span>
                <span className="text-[11px]">{isAr ? 'معدل تبني التدريب بالخليج' : 'GCC L&D adoption'}</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <span className="block font-heading text-xl font-bold tracking-tight text-white">3.2x</span>
                <span className="text-[11px]">{isAr ? 'مؤشر استبقاء المهارات' : 'Skill retention index'}</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-[#FF5C00] animate-live-pulse" />
                <span className="text-[11px] text-slate-300">
                  {isAr ? 'جلسات الربع الثاني متاحة' : 'Q2 Briefings live'}
                </span>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT: The Brief Sheet — a paper card on the dark desk     */}
          {/* ========================================================= */}
          <div
            className="lg:col-span-6 relative"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="mx-auto w-full max-w-[440px]">
              <div className="relative">
                {/* Stacked sheets behind the active one */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-5 -top-3 h-full rounded-[6px] border border-white/10 bg-[#141414]"
                  style={{ transform: 'rotate(2.2deg)' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 -top-1.5 h-full rounded-[6px] border border-white/15 bg-[#1b1b1b]"
                  style={{ transform: 'rotate(-1.2deg)' }}
                />

                {/* Active brief: white paper */}
                <article
                  key={activeCard.id ?? currentIndex}
                  aria-live="polite"
                  className="relative animate-sheet-in rounded-[6px] bg-[#FBFBF9] text-[#0A0A0B] ring-1 ring-black/5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Orange top rule */}
                  <div className="h-[5px] w-full rounded-t-[6px] bg-[#FF5C00]" />

                  <div className="p-6 sm:p-8">
                    {/* Meta row */}
                    <div className="flex items-center justify-between border-b border-black/10 pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                      <span className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF5C00]" />
                        {isAr ? activeCard.badgeAr : activeCard.badgeEn}
                      </span>
                      <span className="tabular-nums">{activeCard.number}</span>
                    </div>

                    {/* Oversized index + title */}
                    <div className="mt-6 flex items-start gap-4">
                      <span className="font-heading text-[54px] sm:text-[64px] font-extrabold leading-none tracking-[-0.05em] text-[#FF5C00]">
                        {String(currentIndex + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 pt-1">
                        <h2 className="font-heading text-[22px] sm:text-[27px] font-bold leading-[1.12] tracking-[-0.02em]">
                          {isAr ? activeCard.titleAr : activeCard.titleEn}
                        </h2>
                        <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.65] text-neutral-600">
                          {isAr ? activeCard.descAr : activeCard.descEn}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-4">
                      <Link
                        href={activeHref}
                        className="group/link inline-flex items-center gap-2 text-[13px] font-semibold text-[#0A0A0B] transition-colors hover:text-[#FF5C00]"
                      >
                        <span>{isAr ? activeCard.ctaAr : activeCard.ctaEn}</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1"
                        >
                          {isAr ? '←' : '→'}
                        </span>
                      </Link>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                        {isAr ? activeCard.docTypeAr : activeCard.docTypeEn}
                      </span>
                    </div>
                  </div>
                </article>
              </div>

              {/* Sheet selector: the file index */}
              <div className="relative z-10 mt-7">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  <span>{isAr ? 'فهرس الملخصات' : 'Brief index'}</span>
                  <span className="tabular-nums text-slate-400">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(totalCards).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-1.5">
                  {cards.map((card, i) => (
                    <span
                      key={`bar-${card.id ?? i}`}
                      className={`h-[2px] flex-1 transition-colors duration-300 ${
                        i === currentIndex ? 'bg-[#FF5C00]' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-1.5">
                  {cards.map((card, i) => {
                    const isActive = i === currentIndex;
                    return (
                      <button
                        key={card.id ?? i}
                        type="button"
                        onClick={() => setCurrentIndex(i)}
                        aria-current={isActive}
                        className={`group flex items-center gap-3 border-s-2 px-3 py-2 text-start transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'border-[#FF5C00] bg-white/[0.06]'
                            : 'border-white/10 hover:border-white/30 hover:bg-white/[0.03]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isActive ? 'text-[#FF5C00]' : 'text-slate-500 group-hover:text-slate-300'
                          }`}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`flex-1 truncate text-[13px] ${
                            isActive ? 'font-semibold text-white' : 'text-slate-400 group-hover:text-slate-200'
                          }`}
                        >
                          {isAr ? card.titleAr : card.titleEn}
                        </span>
                        <span
                          className={`hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em] ${
                            isActive ? 'text-[#FF5C00]' : 'text-slate-600'
                          }`}
                        >
                          {isAr ? card.docTypeAr : card.docTypeEn}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`text-xs transition-all duration-200 ${
                            isActive
                              ? 'text-[#FF5C00]'
                              : '-translate-x-1 text-slate-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 rtl:translate-x-1 rtl:group-hover:translate-x-0'
                          }`}
                        >
                          {isAr ? '←' : '→'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM BAR: counter, controls, search, PDF action          */}
        {/* ========================================================= */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-sm tracking-widest text-slate-500">
              <span className="font-bold text-white tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span>/</span>
              <span className="tabular-nums">{String(totalCards).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevCard}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all hover:border-white/40 hover:text-white active:scale-90 cursor-pointer"
                aria-label={isAr ? 'الملخص السابق' : 'Previous brief'}
              >
                <svg className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextCard}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all hover:border-white/40 hover:text-white active:scale-90 cursor-pointer"
                aria-label={isAr ? 'الملخص التالي' : 'Next brief'}
              >
                <svg className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Inline search */}
            <div className="ms-2 flex items-center">
              {isSearchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isAr ? 'ابحث في الموارد...' : 'Search resources...'}
                    className="w-40 sm:w-56 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white placeholder:text-slate-500 outline-none transition-colors focus:border-[#FF5C00]"
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="px-1 text-xs text-slate-400 transition-colors hover:text-white cursor-pointer"
                    aria-label={isAr ? 'إغلاق البحث' : 'Close search'}
                  >
                    ✕
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  className="flex items-center gap-2 rounded-full px-2 py-1.5 text-xs text-slate-400 transition-colors hover:text-white cursor-pointer"
                  aria-label={isAr ? 'ابحث في الموارد' : 'Search resources'}
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <span className="hidden sm:inline">{isAr ? 'بحث' : 'Search'}</span>
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadGuide}
            className="group flex items-center gap-2 self-start text-xs font-medium text-slate-300 transition-colors hover:text-white sm:self-auto cursor-pointer"
          >
            <span>{isAr ? 'تحميل دليل التقارير كاملاً (PDF)' : 'Download Complete PDF Guide'}</span>
            <svg
              className="h-4 w-4 text-slate-400 transition-all group-hover:translate-y-0.5 group-hover:text-[#FF5C00]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border border-[#FF5C00]/40 bg-neutral-900/95 px-4 py-2.5 text-xs text-orange-200 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          toastMessage ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg className="h-4 w-4 shrink-0 text-[#FF5C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
        <span>{toastMessage}</span>
      </div>
    </section>
  );
}
