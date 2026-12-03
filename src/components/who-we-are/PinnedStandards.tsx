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

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(0.999, -rect.top / travel));
      setActive(Math.min(3, Math.floor(progress * 4)));
    };

    const onScroll = () => {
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
    <section ref={sectionRef} className="relative h-[440vh]">
      <div className="sticky top-0 h-[100svh] pt-[70px] pb-5">
        <div className="mx-auto grid h-full w-full max-w-[1120px] grid-cols-[0.95fr_1.05fr] items-center gap-14 px-6 max-[860px]:grid-cols-1 max-[860px]:content-center max-[860px]:gap-[18px]">
          <div>
            <div
              aria-label={isAr ? `المعيار ${active + 1} من 4` : `Standard ${active + 1} of 4`}
              className="mb-[18px] font-heading text-[clamp(110px,19vw,280px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)]"
            >
              0{active + 1}
            </div>
            <h2 className="max-w-[11em] font-heading text-[clamp(26px,3.2vw,40px)] font-semibold leading-[1.1] tracking-tight text-white">
              {isAr ? 'أربعة معايير قبل أي تقديم.' : 'Four standards before any introduction.'}
            </h2>
            <div className="mt-[26px] flex max-w-[344px] gap-2" aria-hidden="true">
              {standards.map((_, index) => (
                <span
                  key={index}
                  className={`h-[3px] max-w-[80px] flex-1 rounded-full transition-colors duration-300 ${index <= active ? 'bg-white' : 'bg-white/[0.12]'}`}
                />
              ))}
            </div>
            <p className="mt-5 text-[13px]">
              {isAr ? 'تابع للتمرير' : 'Keep scrolling'}
            </p>
          </div>

          <div className="relative h-[min(420px,52vh)] min-h-[290px]">
            {standards.map((standard, index) => (
              <article
                key={standard.code}
                aria-hidden={index !== active}
                className={`absolute inset-0 flex flex-col gap-[14px] rounded-[32px] border border-white/[0.22] bg-[#0B0B0D] p-[clamp(24px,3.4vw,44px)] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] max-[860px]:p-6 ${
                  index === active
                    ? 'translate-y-0 scale-100 opacity-100'
                    : index < active
                      ? '-translate-y-[60px] scale-[0.96] opacity-0'
                      : 'translate-y-[60px] scale-[0.96] opacity-0'
                }`}
              >
                <small className="text-[13px] text-neutral-400">{standard.code}</small>
                <h3 className="mt-1 font-heading text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.1] tracking-tight text-white">
                  {standard.title}
                </h3>
                <p className="m-0 text-[17px] leading-[1.7] text-neutral-300">{standard.description}</p>
                <em className="mt-auto self-start rounded-full border border-white/[0.12] px-[14px] py-1.5 text-xs not-italic text-white">
                  {isAr ? 'مراجعة · فحص' : 'Reviewed · Screening'}
                </em>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
