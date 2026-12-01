'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface GccProviderRevealProps {
  isAr?: boolean;
}

const PIPELINE_STEPS_EN = [
  {
    step: 'PHASE 01',
    title: 'Requirement Review',
    desc: 'We clarify the training objective, audience, format, location, and timeline before any provider is suggested.',
  },
  {
    step: 'PHASE 02',
    title: 'Fit Evaluation',
    desc: 'We compare accreditation, trainer credentials, sector experience, and delivery capacity against the requirement.',
  },
  {
    step: 'PHASE 03',
    title: 'Relevant Introduction',
    desc: 'We introduce providers whose expertise matches the need. The company contracts and pays the provider directly.',
  },
];

const PIPELINE_STEPS_AR = [
  {
    step: 'المرحلة ٠١',
    title: 'مراجعة الاحتياج',
    desc: 'نوضح هدف التدريب والجمهور وأسلوب التنفيذ والموقع والجدول الزمني قبل اقتراح أي مزود.',
  },
  {
    step: 'المرحلة ٠٢',
    title: 'تقييم الملاءمة',
    desc: 'نقارن الاعتماد ومؤهلات المدربين والخبرة القطاعية والقدرة على التنفيذ مع الاحتياج.',
  },
  {
    step: 'المرحلة ٠٣',
    title: 'تقديم ذو صلة',
    desc: 'نقدّم مزودين تتوافق خبراتهم مع الاحتياج. تتعاقد الشركة مع المزود وتدفع له مباشرة.',
  },
];

const LEAD_DETAILS_EN = [
  {
    grade: 'READY',
    badgeColor: 'text-emerald-700 border-emerald-300 bg-emerald-50',
    title: 'Requirement reviewed',
    desc: 'The training need has been reviewed and the relevant decision-maker is engaged.',
  },
  {
    grade: 'DEVELOPING',
    badgeColor: 'text-amber-800 border-amber-300 bg-amber-50',
    title: 'Confirmed need',
    desc: 'A genuine training need is confirmed; scope or timeline is still being clarified.',
  },
  {
    grade: 'EARLY',
    badgeColor: 'text-blue-700 border-blue-300 bg-blue-50',
    title: 'Early-stage need',
    desc: 'A genuine training need has been identified earlier in the process.',
  },
];

const LEAD_DETAILS_AR = [
  {
    grade: 'جاهزة',
    badgeColor: 'text-emerald-700 border-emerald-300 bg-emerald-50',
    title: 'تمت مراجعة الاحتياج',
    desc: 'تمت مراجعة احتياج التدريب وتفاعل صانع القرار المعني.',
  },
  {
    grade: 'قيد التطوير',
    badgeColor: 'text-amber-800 border-amber-300 bg-amber-50',
    title: 'احتياج مؤكد',
    desc: 'احتياج تدريبي حقيقي مؤكد؛ النطاق أو الجدول الزمني قيد التوضيح.',
  },
  {
    grade: 'مبكرة',
    badgeColor: 'text-blue-700 border-blue-300 bg-blue-50',
    title: 'احتياج في مرحلة مبكرة',
    desc: 'تم تحديد احتياج تدريبي حقيقي في مرحلة أبكر من العملية.',
  },
];

const FEATURES_EN = [
  {
    title: 'No upfront or monthly fees',
    desc: 'There is no joining fee and no monthly retainer to remain in the network.',
  },
  {
    title: 'Pay only after a deal is closed',
    desc: 'PontLook’s provider-side fee is triggered only when a deal with an introduced company is closed.',
  },
  {
    title: 'Built for the GCC',
    desc: 'Focused on Saudi Arabia and the UAE, with wider GCC requests reviewed based on verified provider availability.',
  },
];

const FEATURES_AR = [
  {
    title: 'بدون رسوم مسبقة أو شهرية',
    desc: 'لا توجد رسوم انضمام ولا اشتراك شهري للبقاء في الشبكة.',
  },
  {
    title: 'الدفع فقط بعد إغلاق الصفقة',
    desc: 'تستحق رسوم PontLook على المزود فقط عند إغلاق صفقة مع شركة تم التقديم إليها.',
  },
  {
    title: 'مصممة لواقع الخليج',
    desc: 'التركيز على السعودية والإمارات، مع مراجعة طلبات الخليج الأوسع وفق توافر مزودين موثوقين.',
  },
];

export default function GccProviderReveal({ isAr = false }: GccProviderRevealProps) {
  const params = useParams();
  const lang = (params?.lang as string) || 'en';
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [tabIdx, setTabIdx] = useState(0);

  const headlineText = isAr
    ? 'طريق أوضح إلى فرص التدريب المؤسسي'
    : 'A clearer route to corporate training opportunities';

  const pipeline = isAr ? PIPELINE_STEPS_AR : PIPELINE_STEPS_EN;
  const leadDetails = isAr ? LEAD_DETAILS_AR : LEAD_DETAILS_EN;
  const features = isAr ? FEATURES_AR : FEATURES_EN;

  useEffect(() => {
    const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const heading = headlineRef.current;
    if (!heading) return;

    // Cache spans once to eliminate expensive DOM queries on every scroll frame
    const spans = Array.from(heading.querySelectorAll('.rv-char')) as HTMLElement[];
    const total = spans.length;
    let lastActiveCount = -1;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const r = heading.getBoundingClientRect();
        // Skip if completely out of viewport
        if (r.bottom < -100 || r.top > window.innerHeight + 100) return;

        const progress = cl((window.innerHeight * 0.9 - r.top) / (window.innerHeight * 0.7));
        const activeCount = Math.floor(progress * total);

        // Only touch DOM styles when the count actually changes
        if (activeCount !== lastActiveCount) {
          lastActiveCount = activeCount;
          spans.forEach((span, idx) => {
            span.style.opacity = idx < activeCount ? '1' : '0.12';
          });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const words = headlineText.split(' ');

  return (
    <section
      ref={containerRef}
      id="w"
      data-nav-light="true"
      data-nav-theme="light"
      className="bg-white text-[#0F172A] py-[14vh] px-5 sm:px-8 lg:px-12 relative z-10 select-none border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Sub-Navigation Links */}
        <div className="flex gap-6 sm:gap-8 flex-wrap text-xs sm:text-sm mb-12 sm:mb-16 text-slate-500 font-sans">
          <a href="#w" className="hover:text-slate-900 transition-colors">
            {isAr ? 'لماذا ينضم المزودون' : 'Why providers join'}
          </a>
          <a href="#w" className="hover:text-slate-900 transition-colors">
            {isAr ? 'درجات وتصنيف الفرص' : 'Lead grades'}
          </a>
          <a href="#w" className="hover:text-slate-900 transition-colors">
            {isAr ? 'نموذج العمل' : 'The model'}
          </a>
          <Link
            href={`/${lang}/for-providers/apply`}
            className="hover:text-[#E05200] transition-colors font-semibold text-[#FF5C00]"
          >
            {isAr ? 'طلب الانضمام' : 'Apply'}
          </Link>
        </div>

        {/* Massive Scroll-Driven Reveal Headline in Deep Ink Slate */}
        <h2
          ref={headlineRef}
          id="rv"
          className="font-heading font-light text-[clamp(2.4rem,7vw,6.8rem)] leading-[1.03] tracking-[-0.03em] max-w-6xl text-[#0F172A]"
        >
          {isAr
            ? words.map((word, wIdx) => (
                <span
                  key={wIdx}
                  className="rv-char inline-block me-3 opacity-15 transition-opacity duration-200"
                >
                  {word}
                </span>
              ))
            : words.map((word, wIdx) => (
                <span key={wIdx} className="inline-block me-3">
                  {word.split('').map((char, cIdx) => (
                    <span
                      key={cIdx}
                      className="rv-char inline-block opacity-15 transition-opacity duration-200"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
        </h2>

        {/* Dynamic Interactive Panel with Toggle Tabs */}
        <div className="mt-12 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200">
            <p className="text-slate-600 text-sm sm:text-base max-w-xl font-sans leading-relaxed">
              {isAr
                ? 'نراجع كل احتياج تدريبي مؤسسي، ونقيّم المزودين المناسبين، ونرتّب تقديمات ذات صلة. تعرف الموضوع والجمهور والأسلوب والموقع ومشاركة صانع القرار قبل أن تبدأ.'
                : 'We review each corporate training requirement, evaluate suitable providers, and arrange relevant introductions. You see the topic, audience, format, location, and decision-maker involvement before you engage.'}
            </p>

            {/* Toggle Pill Buttons */}
            <div
              className="inline-flex self-start sm:self-auto p-1 rounded-full bg-slate-100 border border-slate-200"
              role="tablist"
            >
              <button
                type="button"
                onClick={() => setTabIdx(0)}
                className={`py-2 px-4 sm:px-6 rounded-full font-mono text-xs font-semibold tracking-wider cursor-pointer whitespace-nowrap transition-all duration-200 ${
                  tabIdx === 0
                    ? 'bg-[#FF5C00] text-white shadow-md shadow-orange-500/20'
                    : 'bg-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {isAr ? 'مسار الربط' : 'PIPELINE FLOW'}
              </button>
              <button
                type="button"
                onClick={() => setTabIdx(1)}
                className={`py-2 px-4 sm:px-6 rounded-full font-mono text-xs font-semibold tracking-wider cursor-pointer whitespace-nowrap transition-all duration-200 ${
                  tabIdx === 1
                    ? 'bg-[#FF5C00] text-white shadow-md shadow-orange-500/20'
                    : 'bg-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {isAr ? 'تصنيف الفرص' : 'LEAD DETAILS'}
              </button>
            </div>
          </div>

          {/* Panel Content Changing dynamically between PIPELINE and LEAD DETAILS */}
          <div className="mt-8 transition-all duration-300">
            {tabIdx === 0 ? (
              /* Pipeline Flow Cards */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {pipeline.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase text-[#FF5C00] tracking-wider block mb-2.5">
                        {item.step}
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-semibold tracking-tight text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Lead Details / Grading Cards */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {leadDetails.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full border font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider mb-3 ${item.badgeColor}`}
                      >
                        {item.grade}
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-semibold tracking-tight text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 3-Column Feature Grid (Light Theme Styled) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16 sm:mt-24 pt-10 border-t border-slate-200">
          {features.map((feat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#FF5C00] mb-2">
                0{idx + 1}
              </span>
              <h3 className="font-heading font-semibold text-lg sm:text-xl tracking-tight mb-2.5 text-slate-900">
                {feat.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
