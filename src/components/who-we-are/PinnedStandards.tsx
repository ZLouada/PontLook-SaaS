'use client';

import React, { useEffect, useRef, useState } from 'react';

interface PinnedStandardsProps {
  isAr?: boolean;
}

const STANDARDS_EN = [
  {
    code: 'Standard 01 · Commercial registration',
    title: 'A legally registered training business',
    description: 'The provider must be able to contract and invoice corporates as a registered training business.',
  },
  {
    code: 'Standard 02 · Relevant accreditation',
    title: 'Applicable local accreditation',
    description: 'We look for relevant regulatory accreditation, such as TVTC or HRDF in KSA and KHDA or ACTVET in the UAE where applicable.',
  },
  {
    code: 'Standard 03 · Trainer credentials',
    title: 'Recognised trainer credentials',
    description: 'Facilitators are reviewed for subject expertise, recognised certifications, and relevant delivery history.',
  },
  {
    code: 'Standard 04 · Corporate capacity',
    title: 'Corporate delivery capacity',
    description: 'We assess whether the provider can deliver to corporate cohorts at the required scale, format, and location.',
  },
];

const STANDARDS_AR = [
  {
    code: 'المعيار 01 · السجل التجاري',
    title: 'شركة تدريب مسجلة قانونياً',
    description: 'يجب أن يكون المزود قادراً على التعاقد وإصدار الفواتير للشركات كشركة تدريب مسجلة.',
  },
  {
    code: 'المعيار 02 · الاعتماد ذي الصلة',
    title: 'اعتماد محلي منطبق',
    description: 'نبحث عن الاعتماد التنظيمي ذي الصلة، مثل TVTC أو HRDF في السعودية وKHDA أو ACTVET في الإمارات حيث ينطبق.',
  },
  {
    code: 'المعيار 03 · مؤهلات المدربين',
    title: 'مؤهلات مدربين معترف بها',
    description: 'تتم مراجعة الميسّرين من حيث الخبرة الموضوعية والاعتمادات المعترف بها وسجل التنفيذ ذي الصلة.',
  },
  {
    code: 'المعيار 04 · القدرة المؤسسية',
    title: 'القدرة على التنفيذ المؤسسي',
    description: 'نقيّم قدرة المزود على تقديم التدريب لمجموعات مؤسسية بالحجم والأسلوب والموقع المطلوبين.',
  },
];

export default function PinnedStandards({ isAr = false }: PinnedStandardsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const standards = isAr ? STANDARDS_AR : STANDARDS_EN;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (window.innerWidth < 1024) {
        setActive(0);
        return;
      }

      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.getBoundingClientRect().height - window.innerHeight);
      const progress = Math.max(0, Math.min(0.999, -rect.top / travel));
      setActive(Math.min(3, Math.floor(progress * 4)));
    };

    const onScroll = () => {
      if (reducedMotion) return;
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-auto py-16 sm:py-20 lg:h-[440vh] lg:py-0">
      <div className="lg:sticky lg:top-0 lg:h-[100svh] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:h-full lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <div
              aria-label={isAr ? `المعيار ${active + 1} من 4` : `Standard ${active + 1} of 4`}
              className="font-heading text-[clamp(110px,19vw,280px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)]"
            >
              0{active + 1}
            </div>
            <h2 className="mt-6 max-w-[11em] font-heading text-[clamp(26px,3.2vw,40px)] font-semibold leading-[1.1] tracking-tight text-white">
              {isAr ? 'أربعة معايير قبل أي تقديم.' : 'Four standards before any introduction.'}
            </h2>
            <div className="mt-7 flex max-w-[360px] gap-2" aria-hidden="true">
              {standards.map((_, index) => (
                <span
                  key={index}
                  className={`h-[3px] flex-1 rounded-full ${index <= active ? 'bg-white' : 'bg-white/[0.12]'}`}
                />
              ))}
            </div>
            <p className="mt-5 text-sm">
              {isAr ? 'تابع للتمرير' : 'Keep scrolling'}
            </p>
          </div>

          <div className="grid gap-4 lg:relative lg:h-[min(420px,52vh)] lg:min-h-[290px] lg:gap-0">
            {standards.map((standard, index) => (
              <article
                key={standard.code}
                aria-hidden={undefined}
                className={`relative flex min-h-[260px] flex-col rounded-[32px] border border-white/[0.22] bg-[#0B0B0D] p-7 sm:p-10 lg:pointer-events-none lg:absolute lg:inset-0 lg:min-h-0 lg:will-change-transform lg:will-change-opacity lg:transition-[opacity,transform] lg:duration-250 lg:ease-out ${
                  index === active
                    ? 'lg:translate-y-0 lg:scale-100 lg:opacity-100'
                    : index < active
                      ? 'lg:-translate-y-10 lg:scale-[0.98] lg:opacity-0'
                      : 'lg:translate-y-10 lg:scale-[0.98] lg:opacity-0'
                }`}
              >
                <small className="text-xs text-neutral-400">{standard.code}</small>
                <h3 className="mt-5 font-heading text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.1] tracking-tight text-white">
                  {standard.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-300">{standard.description}</p>
                <span className="mt-auto self-start rounded-full border border-white/[0.12] px-3.5 py-1.5 text-xs text-white">
                  {isAr ? 'مراجعة · فحص' : 'Reviewed · Screening'}
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className="sr-only">
          {standards.map((standard) => (
            <article key={standard.code}>
              <h3>{standard.title}</h3>
              <p>{standard.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
