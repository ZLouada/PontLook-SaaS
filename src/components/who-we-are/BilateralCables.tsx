'use client';

import React, { useState, useEffect, useRef } from 'react';

interface BilateralCablesProps {
  isAr?: boolean;
}

interface SpecItem {
  code: string;
  badge: string;
  title: string;
  desc: string;
  protocol: string;
}

export default function BilateralCables({ isAr = false }: BilateralCablesProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const specsEn: SpecItem[] = [
    {
      code: 'STANDARD // 01',
      badge: 'Commercial registration',
      title: 'A legally registered training business',
      desc: 'The provider must be able to contract and invoice corporates as a registered training business.',
      protocol: 'REVIEWED · SCREENING',
    },
    {
      code: 'STANDARD // 02',
      badge: 'Relevant accreditation',
      title: 'Applicable local accreditation',
      desc: 'We look for relevant regulatory accreditation, such as TVTC or HRDF in KSA and KHDA or ACTVET in the UAE where applicable.',
      protocol: 'REVIEWED · SCREENING',
    },
    {
      code: 'STANDARD // 03',
      badge: 'Trainer credentials',
      title: 'Recognised trainer credentials',
      desc: 'Facilitators are reviewed for subject expertise, recognised certifications, and relevant delivery history.',
      protocol: 'REVIEWED · SCREENING',
    },
    {
      code: 'STANDARD // 04',
      badge: 'Corporate capacity',
      title: 'Corporate delivery capacity',
      desc: 'We assess whether the provider can deliver to corporate cohorts at the required scale, format, and location.',
      protocol: 'REVIEWED · SCREENING',
    },
  ];

  const specsAr: SpecItem[] = [
    {
      code: 'معيار // 01',
      badge: 'السجل التجاري',
      title: 'شركة تدريب مسجلة قانونياً',
      desc: 'يجب أن يكون المزود قادراً على التعاقد وإصدار الفواتير للشركات كشركة تدريب مسجلة.',
      protocol: 'مراجعة · فحص',
    },
    {
      code: 'معيار // 02',
      badge: 'الاعتماد ذو الصلة',
      title: 'الاعتماد المحلي المنطبق',
      desc: 'نبحث عن الاعتماد التنظيمي المنطبق، مثل TVTC أو HRDF في السعودية وKHDA أو ACTVET في الإمارات حيث ينطبق.',
      protocol: 'مراجعة · فحص',
    },
    {
      code: 'معيار // 03',
      badge: 'مؤهلات المدربين',
      title: 'مؤهلات مدربين معترف بها',
      desc: 'تتم مراجعة الميسّرين من حيث الخبرة الموضوعية والاعتمادات المعترف بها وسجل التنفيذ ذي الصلة.',
      protocol: 'مراجعة · فحص',
    },
    {
      code: 'معيار // 04',
      badge: 'القدرة المؤسسية',
      title: 'القدرة على التنفيذ المؤسسي',
      desc: 'نقيّم قدرة المزود على تقديم التدريب لمجموعات مؤسسية بالحجم والأسلوب والموقع المطلوب.',
      protocol: 'مراجعة · فحص',
    },
  ];

  const specs = isAr ? specsAr : specsEn;

  // X target coordinates for exactly 4 cards in a 1000-width SVG viewbox
  // Card centers: 125, 375, 625, 875 (or reverse in RTL)
  const ax = isAr ? [875, 625, 375, 125] : [125, 375, 625, 875];

  return (
    <div ref={sectionRef} className="w-full">
      {/* Upper Context Header */}
      <div className="mb-16 sm:mb-20">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400 mb-4 sm:mb-5">
          {isAr ? 'كيف نتحقق ومعاييرنا' : 'HOW WE VERIFY & OUR STANDARDS'}
        </div>
        <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white max-w-4xl mb-4 sm:mb-6">
          {isAr
            ? 'ماذا يعني «مزود موثوق» في PontLook؟'
            : 'What “verified provider” means at PontLook'}
        </h2>
        <p className="text-base sm:text-lg text-neutral-400 max-w-2xl font-normal leading-relaxed">
          {isAr
            ? 'نراجع المزودين وفق معايير تشغيل واضحة قبل إدراجهم في قائمة مختارة. التحقق عملية فحص وليس تزكية أو ضماناً للنتائج.'
            : 'We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.'}
        </p>
      </div>

      {/* Header for the four standards */}
      <div className="pt-8 sm:pt-14 mb-8 sm:mb-12">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400 mb-3 sm:mb-4">
          {isAr ? 'معايير التحقق' : 'VERIFICATION STANDARDS'}
        </div>
        <h3 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-white max-w-3xl mb-3 sm:mb-4">
          {isAr ? 'أربعة معايير قبل أي تقديم.' : 'Four standards before any introduction.'}
        </h3>
        <p className="text-base sm:text-lg text-neutral-400 max-w-xl font-normal leading-relaxed">
          {isAr
            ? 'مراجعة السجل التجاري والاعتماد المحلي ومؤهلات المدربين والقدرة على التنفيذ المؤسسي.'
            : 'Commercial registration, local accreditation, trainer credentials, and corporate delivery capacity.'}
        </p>
      </div>

      {/* Suspension Cables SVG: EXACTLY 4 cables for 4 cards, 1 cable per card */}
      <div className="hidden lg:block w-full overflow-hidden select-none mb-[-1px]">
        <svg
          viewBox="0 0 1000 200"
          className="w-full h-auto block"
          aria-hidden="true"
        >
          {/* Main Central Tower Pylon Line */}
          <line
            x1="500"
            y1="0"
            x2="500"
            y2="200"
            stroke="currentColor"
            className="text-white"
            strokeWidth="3"
          />

          {/* Radiating Suspension Cables (1 cable for each of the 4 cards) */}
          {ax.map((a, i) => {
            const isHovered = hoveredCard === i;

            return (
              <path
                key={i}
                d={`M500 6 L${a} 198`}
                fill="none"
                stroke="currentColor"
                strokeWidth={isHovered ? 4.5 : 1.5}
                strokeDasharray={600}
                strokeDashoffset={isVisible ? 0 : 600}
                className={`text-white transition-all duration-300 ease-out ${
                  isHovered ? 'opacity-100' : 'opacity-60'
                }`}
                style={{
                  transitionDelay: `${i * 0.12}s`,
                  transitionProperty: 'stroke-dashoffset, stroke-width, opacity',
                }}
              />
            );
          })}
        </svg>
      </div>

      {/* 4 Specification Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-[1.5px] border-white/20 bg-black">
        {specs.map((item, index) => {
          const isHovered = hoveredCard === index;

          return (
            <article
              key={index}
              tabIndex={0}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onFocus={() => setHoveredCard(index)}
              onBlur={() => setHoveredCard(null)}
              className={`p-6 sm:p-7 min-h-[300px] flex flex-col justify-between cursor-pointer border-b sm:border-b-0 border-white/20 lg:border-b-0 ${
                index < 3 ? 'lg:border-e-[1.5px] lg:border-white/20' : ''
              } ${index % 2 === 0 ? 'sm:border-e-[1.5px] sm:border-white/20' : ''} ${
                index === 2 ? 'sm:border-b-0' : ''
              } transition-colors duration-200 outline-none focus-visible:outline-[2px] focus-visible:outline-white ${
                isHovered ? 'bg-white text-black' : 'bg-black text-white'
              }`}
            >
              <div>
                <small
                  className={`block font-mono text-xs uppercase tracking-wider font-semibold mb-8 sm:mb-10 ${
                    isHovered ? 'text-neutral-600' : 'text-neutral-400'
                  }`}
                >
                  {item.code} · {item.badge.toUpperCase()}
                </small>
                <h3
                  className={`font-heading font-semibold text-2xl tracking-tight leading-snug mb-3 ${
                    isHovered ? 'text-black' : 'text-white'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isHovered ? 'text-neutral-700' : 'text-neutral-300'
                  }`}
                >
                  {item.desc}
                </p>
              </div>

              <em
                className={`block not-italic font-mono text-[11px] uppercase tracking-[0.12em] font-semibold mt-6 pt-4 border-t ${
                  isHovered
                    ? 'border-black/20 text-neutral-600'
                    : 'border-white/20 text-neutral-400'
                }`}
              >
                {item.protocol}
              </em>
            </article>
          );
        })}
      </div>

      <p className="mt-6 text-xs sm:text-sm text-neutral-400 leading-relaxed">
        {isAr
          ? 'PontLook لا تقدم الدورات التدريبية بنفسها. نحن نشخّص الاحتياجات، ونبحث عن مزودين مناسبين، ونقيّم الملاءمة، ونيسّر التقديمات.'
          : 'PontLook does not deliver training courses itself. We diagnose requirements, search for suitable providers, evaluate fit, and facilitate introductions.'}
      </p>
    </div>
  );
}
