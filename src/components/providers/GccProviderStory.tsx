'use client';

import React, { useRef, useEffect, useState } from 'react';

interface GccProviderStoryProps {
  isAr?: boolean;
}

interface StoryChapter {
  id: string;
  num: string;
  title: string;
  h: string;
  s: string;
  t: string;
  r: [string, string][];
}

const CH_EN: StoryChapter[] = [
  {
    id: 'demand',
    num: '01',
    title: 'Verified Demand',
    h: 'Start with a defined need',
    s: 'Companies with active training requirements',
    t: 'CORPORATE TRAINING REQUIREMENT',
    r: [
      ['Retail group · Riyadh', 'Leadership programme'],
      ['Hospitality group · Dubai', 'Customer service cohort'],
      ['Logistics firm · Doha', 'Compliance training'],
    ],
  },
  {
    id: 'pain',
    num: '02',
    title: 'Understood Need',
    h: 'Understand the requirement first',
    s: 'We clarify the objective, audience, and scope',
    t: 'REQUIREMENT REVIEWED',
    r: [
      ['Training objective', 'Clarified'],
      ['Audience and cohort', 'Confirmed'],
      ['Format and location', 'Reviewed'],
    ],
  },
  {
    id: 'decision-maker',
    num: '03',
    title: 'Decision-Maker',
    h: 'Talk to the relevant people',
    s: 'The people who own or influence the decision',
    t: 'DECISION-MAKER INVOLVEMENT',
    r: [
      ['HR or L&D contact', 'Identified'],
      ['Scope and timeline', 'Shared'],
      ['Next step', 'Direct introduction'],
    ],
  },
  {
    id: 'qualified-leads',
    num: '04',
    title: 'Commercial Terms',
    h: 'Pay only after a deal is closed',
    s: 'No upfront fees, no retainers, no charges for introductions',
    t: 'SUCCESS-BASED TERMS',
    r: [
      ['Upfront fee', 'None'],
      ['Monthly retainer', 'None'],
      ['Provider fee', 'After a closed deal'],
    ],
  },
];

const CH_AR: StoryChapter[] = [
  {
    id: 'demand',
    num: '٠١',
    title: 'الطلب الموثق',
    h: 'ابدأ باحتياج محدد',
    s: 'شركات لديها احتياجات تدريب فعلية',
    t: 'احتياج تدريب مؤسسي',
    r: [
      ['مجموعة تجزئة كبرى · الرياض', 'برنامج تطوير القيادات'],
      ['مجموعة ضيافة وفنادق · دبي', 'مجموعة خدمة العملاء'],
      ['شركة لوجستية · الدوحة', 'تدريب الامتثال'],
    ],
  },
  {
    id: 'pain',
    num: '٠٢',
    title: 'الاحتياج المفهوم',
    h: 'نفهم الاحتياج أولاً',
    s: 'نوضح الهدف والجمهور والنطاق',
    t: 'تمت مراجعة الاحتياج',
    r: [
      ['هدف التدريب', 'موضح'],
      ['الجمهور والمجموعة', 'مؤكد'],
      ['الأسلوب والموقع', 'تمت مراجعته'],
    ],
  },
  {
    id: 'decision-maker',
    num: '٠٣',
    title: 'صانع القرار',
    h: 'تحدث مع الأشخاص المعنيين',
    s: 'الأشخاص الذين يملكون القرار أو يؤثرون فيه',
    t: 'مشاركة صانع القرار',
    r: [
      ['جهة الموارد البشرية أو التطوير', 'محددة'],
      ['النطاق والجدول', 'مشتركان'],
      ['الخطوة التالية', 'تقديم مباشر'],
    ],
  },
  {
    id: 'qualified-leads',
    num: '٠٤',
    title: 'الشروط التجارية',
    h: 'ادفع فقط بعد إغلاق الصفقة',
    s: 'بدون رسوم مسبقة أو اشتراكات أو رسوم مقابل البيانات',
    t: 'شروط مبنية على النجاح',
    r: [
      ['رسوم مسبقة', 'لا توجد'],
      ['اشتراك شهري', 'لا يوجد'],
      ['رسوم المزود', 'بعد إغلاق الصفقة'],
    ],
  },
];

export default function GccProviderStory({ isAr = false }: GccProviderStoryProps) {
  const storyRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const chapters = isAr ? CH_AR : CH_EN;
  const currentChapter = chapters[activeIdx] || chapters[0];

  useEffect(() => {
    const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    let activeIdxCurrent = -1;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const storyEl = storyRef.current;
        if (!storyEl) return;

        const r = storyEl.getBoundingClientRect();
        // Skip calculations if completely offscreen
        if (r.bottom < 0 || r.top > window.innerHeight) return;

        const scrollableHeight = r.height - window.innerHeight;
        if (scrollableHeight <= 0) return;

        const q = cl(-r.top / scrollableHeight);
        const n = chapters.length;
        const i = Math.min(n - 1, Math.floor(q * n));

        // Only trigger React state change when index actually flips (4 times total instead of hundreds)
        if (i !== activeIdxCurrent) {
          activeIdxCurrent = i;
          setActiveIdx(i);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [chapters.length]);

  return (
    <section ref={storyRef} id="story" className="relative h-[240vh] md:h-[480vh] bg-black select-none touch-pan-y">
      {/* Sticky 100vh Viewport */}
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black text-white flex items-center touch-pan-y">
        {/* Ambient Subtle Background Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#FF5C00]/5 rounded-full blur-[150px] pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            
            {/* LEFT SIDE: Stepper + Headline + Subtitle */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Stepper Titles */}
              <div className="flex flex-wrap lg:flex-col gap-2.5 sm:gap-3.5 mb-5 sm:mb-7 font-mono text-xs">
                {chapters.map((ch, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <div
                      key={ch.id}
                      className={`flex items-center gap-2.5 transition-all duration-300 ${
                        isActive
                          ? 'text-white font-semibold lg:translate-x-1.5 rtl:lg:-translate-x-1.5'
                          : 'text-neutral-500 font-normal hover:text-neutral-300'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-all duration-300 shrink-0 ${
                          isActive
                            ? 'bg-[#FF5C00] shadow-[0_0_10px_#FF5C00] scale-125'
                            : 'bg-white/20'
                        }`}
                      />
                      <span className="text-[11px] sm:text-xs tracking-wide">
                        {ch.num} · {ch.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Main Headline */}
              <h2 className="font-heading font-bold text-[clamp(2rem,4.4vw,4.2rem)] leading-[1.08] tracking-tight text-white transition-opacity duration-200">
                {currentChapter.h}
              </h2>

              {/* Subtitle */}
              <p className="mt-4 sm:mt-5 font-sans text-sm sm:text-base md:text-lg text-neutral-400 leading-relaxed font-normal">
                {isAr ? 'مطابقة التدريب المؤسسي في' : 'Corporate training matchmaking across'}{' '}
                <b className="text-neutral-100 font-medium block sm:inline mt-1 sm:mt-0">
                  {currentChapter.s}
                </b>
              </p>
            </div>

            {/* RIGHT SIDE: Content Facing the Title (En Face, No Black Window Box) */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Category Tag & Live Telemetry Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/15">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5C00] shadow-[0_0_8px_#FF5C00]" />
                  <span className="text-[#FF5C00] font-mono text-[11px] sm:text-xs uppercase tracking-[0.06em] font-semibold">
                    {currentChapter.t}
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-neutral-500">
                  {isAr ? `المرحلة ${activeIdx + 1} من 4` : `PHASE 0${activeIdx + 1} / 04`}
                </span>
              </div>

              {/* Open, Clean Content Rows directly on black canvas */}
              <div className="divide-y divide-white/10">
                {currentChapter.r.map(([col1, col2], idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center gap-4 py-4 sm:py-5.5 transition-all duration-200 group"
                  >
                    <span className="font-normal text-white text-sm sm:text-base lg:text-lg group-hover:text-[#FFA048] transition-colors">
                      {col1}
                    </span>
                    <span className="text-neutral-400 text-end font-light font-mono text-xs sm:text-sm lg:text-base shrink-0">
                      {col2}
                    </span>
                  </div>
                ))}
              </div>

              {/* Live Telemetry Status Bar */}
              <div className="pt-4 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-500 border-t border-white/10">
                <span className="flex items-center gap-2 text-neutral-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_#10B981]" />
                  {isAr ? 'بيانات مؤكدة ومعتمدة' : 'VERIFIED INTAKE SIGNAL'}
                </span>
                <span>{isAr ? 'الخطوة التالية: تقديم مباشر' : 'NEXT: DIRECT INTRODUCTION'}</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
