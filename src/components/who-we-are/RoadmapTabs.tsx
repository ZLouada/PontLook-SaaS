'use client';

import React, { useState } from 'react';

interface RoadmapTabsProps {
  isAr?: boolean;
}

interface Deliverable {
  label: string;
  desc: string;
}

interface StageData {
  tag: string;
  tabTitle: string;
  headerSmall: string;
  heading: string;
  body: string;
  deliverables: Deliverable[];
}

export default function RoadmapTabs({ isAr = false }: RoadmapTabsProps) {
  const [activeStage, setActiveStage] = useState(0);

  const stagesEn: StageData[] = [
    {
      tag: '01 / UNDERSTAND',
      tabTitle: 'Understand the Need',
      headerSmall: 'STEP 01 · UNDERSTAND THE TRAINING REQUIREMENT',
      heading: 'Understand the need',
      body: 'We clarify the training objective, audience, format, location, timeline, and who is involved in the decision before searching for providers.',
      deliverables: [
        {
          label: 'DETAIL 1',
          desc: 'Training objective: the capability or compliance outcome the company needs',
        },
        {
          label: 'DETAIL 2',
          desc: 'Audience & format: cohort size, delivery mode, and location',
        },
        {
          label: 'DETAIL 3',
          desc: 'Timeline & decision-makers: who owns or influences the decision',
        },
      ],
    },
    {
      tag: '02 / SEARCH',
      tabTitle: 'Search & Shortlist',
      headerSmall: 'STEP 02 · SEARCH THE PROVIDER NETWORK',
      heading: 'Search & shortlist',
      body: 'We search our network and shortlist training providers with relevant accreditation and corporate delivery experience for the requirement.',
      deliverables: [
        {
          label: 'DETAIL 1',
          desc: 'Relevant accreditation: local and international credentials considered',
        },
        {
          label: 'DETAIL 2',
          desc: 'Sector experience: corporate delivery track record reviewed',
        },
        {
          label: 'DETAIL 3',
          desc: 'Delivery capacity: scale, format, and location assessed',
        },
      ],
    },
    {
      tag: '03 / EVALUATE',
      tabTitle: 'Evaluate Fit',
      headerSmall: 'STEP 03 · EVALUATE ALIGNMENT WITH THE REQUIREMENT',
      heading: 'Evaluate fit',
      body: 'We compare trainer credentials, delivery approach, and capacity against your requirement before making any introduction.',
      deliverables: [
        {
          label: 'DETAIL 1',
          desc: 'Trainer credentials: facilitator expertise and certifications reviewed',
        },
        {
          label: 'DETAIL 2',
          desc: 'Scope alignment: objectives, audience, and timeline match',
        },
        {
          label: 'DETAIL 3',
          desc: 'Direct proposals: providers share scope and pricing with you directly',
        },
      ],
    },
    {
      tag: '04 / CONNECT',
      tabTitle: 'Connect & Contract',
      headerSmall: 'STEP 04 · CONNECT & CONTRACT DIRECTLY',
      heading: 'Connect & contract directly',
      body: 'We arrange warm introductions. The company contracts and pays the chosen provider directly for training delivery.',
      deliverables: [
        {
          label: 'DETAIL 1',
          desc: 'Warm introduction: email or WhatsApp introduction to the right contact',
        },
        {
          label: 'DETAIL 2',
          desc: 'Direct relationship: no hidden markups or platform fees for companies',
        },
        {
          label: 'DETAIL 3',
          desc: 'Success-based terms: providers pay only after a deal is closed',
        },
      ],
    },
  ];

  const stagesAr: StageData[] = [
    {
      tag: '01 / الفهم',
      tabTitle: 'فهم الاحتياج',
      headerSmall: 'الخطوة 01 · فهم احتياج التدريب',
      heading: 'فهم الاحتياج',
      body: 'نوضح هدف التدريب والجمهور المستهدف وأسلوب التنفيذ والموقع والجدول الزمني والأشخاص المشاركين في القرار قبل البحث عن المزودين.',
      deliverables: [
        {
          label: 'التفصيل الأول',
          desc: 'هدف التدريب: النتيجة المهارية أو الامتثال التي تحتاجها الشركة',
        },
        {
          label: 'التفصيل الثاني',
          desc: 'الجمهور والأسلوب: حجم المجموعة وأسلوب التنفيذ والموقع',
        },
        {
          label: 'التفصيل الثالث',
          desc: 'الجدول الزمني وصناع القرار: من يملك القرار أو يؤثر فيه',
        },
      ],
    },
    {
      tag: '02 / البحث',
      tabTitle: 'البحث والاختيار',
      headerSmall: 'الخطوة 02 · البحث في شبكة المزودين',
      heading: 'البحث والاختيار المبدئي',
      body: 'نبحث في شبكتنا ونختار مزودي تدريب لديهم اعتماد مناسب وخبرة في التنفيذ المؤسسي تتناسب مع الاحتياج.',
      deliverables: [
        {
          label: 'التفصيل الأول',
          desc: 'الاعتماد ذو الصلة: الاعتمادات المحلية والدولية ذات الصلة',
        },
        {
          label: 'التفصيل الثاني',
          desc: 'الخبرة القطاعية: مراجعة سجل التنفيذ المؤسسي',
        },
        {
          label: 'التفصيل الثالث',
          desc: 'القدرة على التنفيذ: تقييم الحجم والأسلوب والموقع',
        },
      ],
    },
    {
      tag: '03 / التقييم',
      tabTitle: 'تقييم الملاءمة',
      headerSmall: 'الخطوة 03 · تقييم التوافق مع الاحتياج',
      heading: 'تقييم الملاءمة',
      body: 'نقارن مؤهلات المدربين وأسلوب التنفيذ والقدرة مع احتياجك قبل أي تقديم.',
      deliverables: [
        {
          label: 'التفصيل الأول',
          desc: 'مؤهلات المدربين: مراجعة خبرة الميسّرين واعتماداتهم',
        },
        {
          label: 'التفصيل الثاني',
          desc: 'توافق النطاق: تطابق الأهداف والجمهور والجدول',
        },
        {
          label: 'التفصيل الثالث',
          desc: 'عروض مباشرة: يشارك المزودون النطاق والتسعير معك مباشرة',
        },
      ],
    },
    {
      tag: '04 / الربط',
      tabTitle: 'الربط والتعاقد',
      headerSmall: 'الخطوة 04 · الربط والتعاقد المباشر',
      heading: 'الربط والتعاقد المباشر',
      body: 'نرتّب تقديمات مباشرة. تتعاقد الشركة مع المزود المختار وتدفع له مباشرة مقابل تنفيذ التدريب.',
      deliverables: [
        {
          label: 'التفصيل الأول',
          desc: 'تقديم مباشر: تقديم عبر البريد الإلكتروني أو واتساب للجهة المناسبة',
        },
        {
          label: 'التفصيل الثاني',
          desc: 'علاقة مباشرة: بدون هوامش خفية أو رسوم إضافية على الشركات',
        },
        {
          label: 'التفصيل الثالث',
          desc: 'شروط مبنية على النجاح: يدفع المزودون فقط بعد إغلاق الصفقة',
        },
      ],
    },
  ];

  const stages = isAr ? stagesAr : stagesEn;
  const current = stages[activeStage];

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400 mb-3 sm:mb-4">
          {isAr ? 'كيف تعمل خدمة المطابقة' : 'HOW THE MATCHING SERVICE WORKS'}
        </div>
        <h2 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white max-w-4xl mb-4 sm:mb-5">
          {isAr ? 'أربع خطوات من احتياج التدريب إلى المزود المناسب' : 'Four steps from training need to the right provider'}
        </h2>
        <p className="text-base sm:text-lg text-neutral-400 max-w-2xl font-normal leading-relaxed">
          {isAr
            ? 'عملية منظمة تقلل التخمين على الشركات والتنقيب المهدر على مزودي التدريب.'
            : 'A structured process designed to reduce guesswork for companies and wasted prospecting for providers.'}
        </p>
      </div>

      {/* Tabs Bar */}
      <div
        role="tablist"
        aria-label={isAr ? 'مراحل رحلة التدريب' : 'Training journey stages'}
        className="grid grid-cols-2 md:grid-cols-4 gap-0 border-b border-white/20"
      >
        {stages.map((stage, i) => {
          const isSelected = activeStage === i;
          return (
            <button
              key={i}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveStage(i)}
              className={`text-start p-4 sm:p-5 lg:p-6 border-t-[5px] sm:border-t-[6px] transition-all duration-200 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-white ${
                isSelected
                  ? 'bg-white text-black border-white'
                  : 'bg-black text-white border-neutral-700 hover:bg-neutral-900 hover:border-white/60'
              }`}
            >
              <b className="block font-mono text-xs sm:text-sm font-semibold tracking-wider mb-1.5 sm:mb-2">
                {stage.tag}
              </b>
              <span className="block font-heading font-semibold text-lg sm:text-xl lg:text-2xl tracking-tight">
                {stage.tabTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Deliverables Tabpanel */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-8 sm:mt-10 border-[1.5px] border-white/20 p-6 sm:p-10 md:p-14 bg-black"
      >
        <small className="block font-mono text-xs uppercase tracking-[0.14em] font-semibold text-neutral-400 mb-3 sm:mb-4">
          {current.headerSmall}
        </small>

        <h3 className="font-heading font-semibold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-snug mb-3 sm:mb-4">
          {current.heading}
        </h3>

        <p className="text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed mb-8 sm:mb-10 font-normal">
          {current.body}
        </p>

        {current.deliverables.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-6 border-t border-white/15">
            {current.deliverables.map((del, dIdx) => (
              <div
                key={dIdx}
                className="border-t-[1.5px] border-white/30 pt-3.5 sm:pt-4"
              >
                <b className="block font-mono text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-neutral-400 mb-1.5 sm:mb-2">
                  {del.label}
                </b>
                <span className="text-sm sm:text-base text-white font-medium leading-relaxed block">
                  {del.desc}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
