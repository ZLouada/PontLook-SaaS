'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface KineticStageMatrixProps {
  isAr?: boolean;
  lang?: string;
  dict?: any;
}

interface DeliverableItem {
  prefix: string;
  text: string;
}

interface StageItem {
  eyebrow: string;
  headline: string;
  copy: string;
  deliverables: DeliverableItem[];
  meta: string;
  label: string;
}

const STAGES_EN: StageItem[] = [
  {
    eyebrow: 'STAGE 01 · SCOPING & DIAGNOSTIC',
    headline: 'Define Your Training Brief',
    copy: 'Submit your team size, skill gaps, timeline, and budget parameters in under three minutes—structured for enterprise clarity.',
    deliverables: [
      { prefix: '01 /', text: 'Role & skill gap matrix' },
      { prefix: '02 /', text: 'Verified budget & timeline scope' },
      { prefix: '03 /', text: 'Dedicated scoping advisor' },
    ],
    meta: 'STAGE // 01',
    label: '01 / Tell Us',
  },
  {
    eyebrow: 'STAGE 02 · CURATED SHORTLIST',
    headline: 'Review Pre-Vetted Specialists',
    copy: 'Compare three handpicked corporate training providers matched to your exact industry, regional compliance needs, and delivery format.',
    deliverables: [
      { prefix: '01 /', text: 'Audited enterprise track records' },
      { prefix: '02 /', text: 'Side-by-side curriculum proposals' },
      { prefix: '03 /', text: 'Transparent facilitator credentials' },
    ],
    meta: 'STAGE // 02',
    label: '02 / Review Matches',
  },
  {
    eyebrow: 'STAGE 03 · SEAMLESS · EXECUTIVE ACCESS & ROLLOUT',
    headline: 'Direct Partnership & Delivery',
    copy: 'Contract directly with your chosen specialist. Free for companies; providers succeed when you succeed.',
    deliverables: [
      {
        prefix: 'DELIVERABLE 01 /',
        text: 'Executive bridge: Direct calendar access with decision makers and lead facilitators',
      },
      {
        prefix: 'DELIVERABLE 02 /',
        text: 'Zero buyer fees: 100% free with zero platform fees, retainers, or hidden margins',
      },
      {
        prefix: 'DELIVERABLE 03 /',
        text: 'Quality SLA guarantee: 100% 5-day lead and provider replacement assurance',
      },
    ],
    meta: 'STAGE // 03',
    label: '03 / Direct Connection',
  },
];

const STAGES_AR: StageItem[] = [
  {
    eyebrow: 'المرحلة 01 · دقيقتان · تشخيص الفجوات المهارية',
    headline: 'حدد احتياجك ومستهدفات التدريب',
    copy: 'حدد تحدي فريقك، الجدول الزمني، وعدد الموظفين في أقل من ثلاث دقائق—بشكل منظم ومصمم لمتطلبات المؤسسات.',
    deliverables: [
      { prefix: '01 /', text: 'مصفوفة الأدوار والفجوات المهارية' },
      { prefix: '02 /', text: 'نطاق موثق للميزانية والجدول الزمني' },
      { prefix: '03 /', text: 'مستشار مخصص لتحديد النطاق' },
    ],
    meta: 'المرحلة // 01',
    label: '01 / أخبرنا باحتياجك',
  },
  {
    eyebrow: 'المرحلة 02 · 48 ساعة · قائمة الخبراء المختارة',
    headline: 'راجع عروض الخبراء المعتمدين',
    copy: 'قارن بين ثلاثة مزودين للتدريب تم اختيارهم بعناية ومطابقتهم مع قطاعك، متطلبات الامتثال الإقليمية، ونموذج التدريب المناسب.',
    deliverables: [
      { prefix: '01 /', text: 'سجل أعمال مؤسسي موثق ومدقق' },
      { prefix: '02 /', text: 'عروض ومناهج تدريبية مفصلة للمقارنة' },
      { prefix: '03 /', text: 'مؤهلات واعتمادات المدربين بشفافية' },
    ],
    meta: 'المرحلة // 02',
    label: '02 / مراجعة الخبراء',
  },
  {
    eyebrow: 'المرحلة 03 · مباشرة وسلسة · تواصل تنفيذي وتدشين التدريب',
    headline: 'شراكة وتعاقد مباشر وبدء التدريب',
    copy: 'تعاقد مباشرة مع جهة التدريب المختارة. مجاناً 100% للشركات؛ ونجاح المزود مرتبط بنجاحكم.',
    deliverables: [
      {
        prefix: 'المخرج 01 /',
        text: 'ربط تنفيذي: وصول مباشر لتقويم صناع القرار والمدربين المعتمدين',
      },
      {
        prefix: 'المخرج 02 /',
        text: 'مجاني تماماً: صفر رسوم منصة أو اشتراكات شهرية أو هوامش خفية',
      },
      {
        prefix: 'المخرج 03 /',
        text: 'ضمان الجودة: التزام باستبدال الفرصة أو المزود بنسبة 100% خلال 5 أيام عمل',
      },
    ],
    meta: 'المرحلة // 03',
    label: '03 / الربط المباشر',
  },
];

export default function KineticStageMatrix({
  isAr = false,
}: KineticStageMatrixProps) {
  const AUTO_CYCLE_MS = 5500;
  const stages = isAr ? STAGES_AR : STAGES_EN;

  // Default to Stage 03 active
  const [activeIndex, setActiveIndex] = useState(2);
  const [isResetting, setIsResetting] = useState(false);

  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const isPausedRef = useRef(false);
  const accumulatedMsRef = useRef(0);
  const lastTickTimeRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const activateStage = useCallback(
    (index: number, resetTimer = true) => {
      if (index === activeIndexRef.current && !resetTimer) return;

      setIsResetting(true);

      requestAnimationFrame(() => {
        setActiveIndex(index);
        requestAnimationFrame(() => {
          setIsResetting(false);
        });
      });

      if (resetTimer) {
        accumulatedMsRef.current = 0;
        lastTickTimeRef.current = performance.now();
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = 'scaleX(0)';
        }
      }
    },
    []
  );

  useEffect(() => {
    const loopAutoAdvance = (now: number) => {
      if (!lastTickTimeRef.current) {
        lastTickTimeRef.current = now;
      }

      if (!isPausedRef.current) {
        accumulatedMsRef.current += now - lastTickTimeRef.current;
        const progress = Math.min(accumulatedMsRef.current / AUTO_CYCLE_MS, 1);

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
        }

        if (progress >= 1) {
          const nextIndex = (activeIndexRef.current + 1) % stages.length;
          activateStage(nextIndex, true);
        }
      }

      lastTickTimeRef.current = now;
      rafIdRef.current = requestAnimationFrame(loopAutoAdvance);
    };

    lastTickTimeRef.current = performance.now();
    rafIdRef.current = requestAnimationFrame(loopAutoAdvance);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [stages.length, activateStage]);

  const handlePause = () => {
    isPausedRef.current = true;
  };

  const handleResume = () => {
    isPausedRef.current = false;
    lastTickTimeRef.current = performance.now();
  };

  const currentStage = stages[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="stage-matrix-section kinetic-swiss-container"
      id="stageMatrixSection"
      aria-label="Execution Stages"
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onFocus={handlePause}
      onBlur={handleResume}
    >
      <div className="stage-matrix-grid">
        {/* LEFT STAGE RAIL (36% WIDTH) */}
        <div
          className="stage-rail"
          id="stageRail"
          role="tablist"
          aria-label="Execution Process"
          style={
            {
              '--active-stage': activeIndex,
            } as React.CSSProperties
          }
        >
          {/* Gliding #FFFFFF Active Indicator Block */}
          <div className="stage-active-block" aria-hidden="true">
            <div className="stage-progress-track">
              <div
                className="stage-progress-bar"
                id="stageProgressBar"
                ref={progressBarRef}
              />
            </div>
          </div>

          {stages.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                className={`stage-row-btn ${isSelected ? 'is-active' : ''}`}
                role="tab"
                aria-selected={isSelected}
                data-stage={idx}
                onClick={() => activateStage(idx, true)}
              >
                <span className="stage-row-meta">
                  <span>{stage.meta}</span>
                  <span className="stage-row-arrow" aria-hidden="true">
                    {isAr ? '↖' : '↗'}
                  </span>
                </span>
                <span className="stage-row-label">{stage.label}</span>
              </button>
            );
          })}
        </div>

        {/* RIGHT STAGE CANVAS (64% WIDTH) */}
        <div
          className={`stage-canvas ${isResetting ? 'is-resetting' : ''}`}
          id="stageCanvas"
          role="tabpanel"
        >
          <div className="stage-canvas-body">
            <div className="reveal-mask">
              <div className="reveal-item stage-eyebrow">
                {currentStage.eyebrow}
              </div>
            </div>

            <div className="reveal-mask stage-headline-mask">
              <h2 className="reveal-item stage-headline">
                {currentStage.headline}
              </h2>
            </div>

            <div className="reveal-mask stage-copy-mask">
              <p className="reveal-item stage-copy">{currentStage.copy}</p>
            </div>
          </div>

          {/* 3-Column Bottom Deliverables Grid */}
          <div className="stage-deliverables" id="stageDeliverables">
            {currentStage.deliverables.map((deliv, dIdx) => (
              <div key={dIdx} className="deliverable-cell">
                <div className="reveal-mask">
                  <div className="reveal-item deliverable-prefix">
                    {deliv.prefix}
                  </div>
                </div>
                <div className="reveal-mask">
                  <p className="reveal-item deliverable-text">{deliv.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
