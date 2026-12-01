'use client';

import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { trackPontLookEvent } from '@/lib/analytics';

interface HomeSectionsProps {
  isAr: boolean;
  lang: Locale | string;
}

const COPY = {
  en: {
    principles: [
      {
        value: 'Free',
        desc: 'Matching service for companies, with no platform fees or markups.',
      },
      {
        value: 'Direct',
        desc: 'Companies contract and pay the chosen provider directly.',
      },
      {
        value: 'Success-based',
        desc: 'Training providers pay only after a deal is closed.',
      },
    ],
    stepsHead: {
      title: 'Four steps from training need to the right provider',
      sub: 'A structured process designed to reduce guesswork for companies and wasted prospecting for providers.',
    },
    steps: [
      {
        num: '1',
        title: 'Understand the Need',
        desc: 'We clarify the training objective, audience, format, location, timeline, and decision-makers involved.',
        items: ['Objective and audience', 'Format and location', 'Timeline and decision-makers'],
      },
      {
        num: '2',
        title: 'Search & Shortlist',
        desc: 'We search our provider network and shortlist firms with relevant accreditation and delivery experience.',
        items: ['Relevant accreditation', 'Sector experience', 'Delivery capacity'],
      },
      {
        num: '3',
        title: 'Evaluate Fit',
        desc: 'We assess trainer credentials, capacity, and alignment with your requirement before introducing anyone.',
        items: ['Trainer credentials', 'Scope alignment', 'Timeline fit'],
      },
      {
        num: '4',
        title: 'Connect & Contract Directly',
        desc: 'We arrange warm introductions. You contract and pay the chosen provider directly for training delivery.',
        items: ['Email or WhatsApp introduction', 'Direct proposals', 'Direct contract'],
      },
    ],
    verificationHead: {
      title: 'What “verified provider” means at PontLook',
      sub: 'We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.',
    },
    verification: [
      {
        title: 'Verification standards',
        desc: 'We review commercial registration, relevant local accreditation, trainer credentials, and corporate delivery capacity.',
      },
      {
        title: 'Local accreditation',
        desc: 'TVTC or HRDF in KSA and KHDA or ACTVET in the UAE where applicable.',
      },
      {
        title: 'Trainer credentials',
        desc: 'Subject expertise, recognised certifications, and relevant delivery history.',
      },
      {
        title: 'Corporate capacity',
        desc: 'Ability to deliver at the required scale, format, and location.',
      },
    ],
    dont: {
      label: 'What we do not do.',
      text: 'PontLook does not deliver courses, employ trainers, or add a markup to provider pricing.',
    },
    paths: {
      company: {
        title: 'For companies seeking training',
        desc: 'Share your requirement once and receive curated introductions to suitable providers at zero cost to your organisation.',
        cta: 'Find a Training Partner',
        path: 'find-training',
      },
      provider: {
        title: 'For training providers',
        desc: 'Meet companies with real training needs. No upfront or monthly fees: you pay only after a deal is closed.',
        cta: 'Join the Provider Network',
        path: 'for-providers',
      },
    },
    explore: {
      title: 'Explore PontLook',
      items: [
        {
          label: 'Find corporate training providers in the GCC',
          path: 'find-training',
        },
        {
          label: 'Join the corporate training provider network',
          path: 'for-providers',
        },
        { label: 'Learn who we are and how we operate', path: 'who-we-are' },
        { label: 'Read frequently asked questions', path: 'faq' },
        { label: 'Browse corporate training resources', path: 'resources' },
      ],
    },
  },
  ar: {
    principles: [
      {
        value: 'مجانية',
        desc: 'خدمة مطابقة للشركات، دون رسوم منصة أو هوامش.',
      },
      {
        value: 'مباشرة',
        desc: 'تتعاقد الشركات مع المزود المختار وتدفع له مباشرة.',
      },
      {
        value: 'مبنية على النجاح',
        desc: 'يدفع مزودو التدريب فقط بعد إغلاق الصفقة.',
      },
    ],
    stepsHead: {
      title: 'أربع خطوات من احتياج التدريب إلى المزود المناسب',
      sub: 'عملية منظمة تقلل التخمين على الشركات والتنقيب المهدر على المزودين.',
    },
    steps: [
      {
        num: '1',
        title: 'فهم الاحتياج',
        desc: 'نوضح هدف التدريب والجمهور والأسلوب والموقع والجدول الزمني وصناع القرار المعنيين.',
        items: ['هدف التدريب والجمهور', 'أسلوب التنفيذ والموقع', 'الجدول الزمني وصناع القرار'],
      },
      {
        num: '2',
        title: 'البحث والاختيار المبدئي',
        desc: 'نبحث في شبكة المزودين لدينا ونختار شركات لديها الاعتماد والخبرة المناسبة في التنفيذ.',
        items: ['الاعتماد المناسب', 'الخبرة القطاعية', 'القدرة على التنفيذ'],
      },
      {
        num: '3',
        title: 'تقييم التوافق',
        desc: 'نقيّم مؤهلات المدربين والقدرة والتوافق مع احتياجك قبل تقديم أي مزود.',
        items: ['مؤهلات المدربين', 'توافق النطاق', 'ملاءمة الجدول الزمني'],
      },
      {
        num: '4',
        title: 'التواصل والتعاقد المباشر',
        desc: 'نرتّب تقديمات دافئة. تتعاقد مع المزود المختار وتدفع له مباشرة مقابل تنفيذ التدريب.',
        items: ['تقديم عبر البريد أو واتساب', 'عروض مباشرة', 'تعاقد مباشر'],
      },
    ],
    verificationHead: {
      title: 'ماذا يعني “مزود موثّق” في PontLook',
      sub: 'نراجع المزودين وفق معايير تشغيل واضحة قبل إدراجهم في القائمة المختصرة. التحقق عملية فرز وليس تزكية أو ضماناً للنتائج.',
    },
    verification: [
      {
        title: 'معايير التحقق',
        desc: 'نراجع السجل التجاري والاعتماد المحلي المرتبط ومؤهلات المدربين والقدرة على التنفيذ المؤسسي.',
      },
      {
        title: 'الاعتماد المحلي',
        desc: 'TVTC أو HRDF في السعودية وKHDA أو ACTVET في الإمارات حيث ينطبق.',
      },
      {
        title: 'مؤهلات المدربين',
        desc: 'الخبرة الموضوعية والاعتمادات المعترف بها وسجل التنفيذ ذي الصلة.',
      },
      {
        title: 'القدرة المؤسسية',
        desc: 'القدرة على التنفيذ بالحجم والأسلوب والموقع المطلوب.',
      },
    ],
    dont: {
      label: 'ما لا نقوم به.',
      text: 'لا تقدم PontLook الدورات التدريبية، ولا توظف المدربين، ولا تضيف هامش ربح على أسعار المزودين.',
    },
    paths: {
      company: {
        title: 'للشركات الباحثة عن تدريب',
        desc: 'شارك احتياجك مرة واحدة واحصل على تقديمات مركزة لمزودين مناسبين دون أي تكلفة على منشأتك.',
        cta: 'ابحث عن شريك تدريب',
        path: 'find-training',
      },
      provider: {
        title: 'لمزودي التدريب',
        desc: 'التقِ بشركات لديها احتياجات تدريب حقيقية. بدون رسوم مسبقة أو شهرية: تدفع فقط بعد إغلاق الصفقة.',
        cta: 'انضم إلى شبكة المزودين',
        path: 'for-providers',
      },
    },
    explore: {
      title: 'استكشف PontLook',
      items: [
        {
          label: 'ابحث عن مزودي تدريب مؤسسي في الخليج',
          path: 'find-training',
        },
        {
          label: 'انضم إلى شبكة مزودي التدريب المؤسسي',
          path: 'for-providers',
        },
        { label: 'تعرف من نحن وكيف نعمل', path: 'who-we-are' },
        { label: 'اقرأ الأسئلة الشائعة', path: 'faq' },
        { label: 'تصفح موارد التدريب المؤسسي', path: 'resources' },
      ],
    },
  },
} as const;

export default function HomeSections({ isAr, lang }: HomeSectionsProps) {
  const content = COPY[isAr ? 'ar' : 'en'];
  const locale = String(lang);
  const href = (path: string) => `/${lang}/${path}`;

  const trackCta = (label: string, destination: string, section: string) => {
    trackPontLookEvent({
      action: 'cta_clicked',
      locale,
      cta_label: label,
      destination,
      source_section: section,
    });
  };

  return (
    <div data-nav-dark="true" className="relative bg-black text-[#8C8C96]">
      {/* Principles */}
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 border-y border-white/10 md:grid-cols-3">
          {content.principles.map((item, index) => (
            <div
              key={item.value}
              className={`py-10 ${
                index === 0
                  ? 'md:pr-8'
                  : 'border-t border-white/10 md:border-t-0 md:border-l md:px-8'
              } md:py-14`}
            >
              <strong className="mb-3.5 block font-heading text-4xl font-bold leading-none tracking-tight text-white md:text-5xl">
                {item.value}
              </strong>
              {item.desc}
            </div>
          ))}
        </div>
      </div>

      {/* Four-step process */}
      <section className="py-24 md:py-28">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-9 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="max-w-[14em] font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
              {content.stepsHead.title}
            </h2>
            <p className="mt-4 max-w-[34em]">{content.stepsHead.sub}</p>
          </div>

          <div>
            {content.steps.map((step, index) => (
              <div
                key={step.num}
                className={`grid grid-cols-[48px_1fr] gap-4 border-t border-white/10 py-8 sm:grid-cols-[72px_1fr] ${
                  index === content.steps.length - 1 ? 'border-b' : ''
                }`}
              >
                <span className="font-heading text-sm font-medium text-[#8C8C96]">
                  {step.num}
                </span>
                <div>
                  <h3 className="mb-2 font-heading text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {step.title}
                  </h3>
                  <p>{step.desc}</p>
                  <small className="mt-3.5 block text-[13px] text-white/55">
                    {step.items.join(' · ')}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification standards */}
      <section className="pb-24 md:pb-28">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="max-w-[14em] font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            {content.verificationHead.title}
          </h2>
          <p className="mt-4 max-w-[34em]">{content.verificationHead.sub}</p>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {content.verification.map((item) => (
              <div
                key={item.title}
                className="bg-black p-8 transition-colors duration-300 hover:bg-[#0A0A0B]"
              >
                <h3 className="mb-2 font-heading text-lg font-semibold tracking-tight text-white md:text-xl">
                  {item.title}
                </h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-white/10 p-5 text-[15px] md:px-7 md:py-6">
            <b className="font-semibold text-white">{content.dont.label}</b>{' '}
            {content.dont.text}
          </div>
        </div>
      </section>

      {/* Dual paths */}
      <section className="pb-24 md:pb-28">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="grid grid-cols-1 overflow-hidden rounded-[32px] border border-white/10 md:grid-cols-2">
            <div className="flex min-h-[300px] flex-col items-start gap-3.5 p-9 md:p-12">
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-white md:text-3xl">
                {content.paths.company.title}
              </h3>
              <p className="mb-6">{content.paths.company.desc}</p>
              <Link
                href={href(content.paths.company.path)}
                prefetch={false}
                onClick={() =>
                  trackCta(
                    content.paths.company.cta,
                    href(content.paths.company.path),
                    'dual_paths'
                  )
                }
                className="mt-auto inline-flex items-center justify-center rounded-full border border-white bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
              >
                {content.paths.company.cta}
              </Link>
            </div>

            <div className="flex min-h-[300px] flex-col items-start gap-3.5 border-t border-white/10 bg-[#0A0A0B] p-9 md:border-l md:border-t-0 md:p-12">
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-white md:text-3xl">
                {content.paths.provider.title}
              </h3>
              <p className="mb-6">{content.paths.provider.desc}</p>
              <Link
                href={href(content.paths.provider.path)}
                prefetch={false}
                onClick={() =>
                  trackCta(
                    content.paths.provider.cta,
                    href(content.paths.provider.path),
                    'dual_paths'
                  )
                }
                className="mt-auto inline-flex items-center justify-center rounded-full border border-white bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
              >
                {content.paths.provider.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="pb-24 md:pb-28">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="mb-9 font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
            {content.explore.title}
          </h2>

          <div>
            {content.explore.items.map((item, index) => {
              const destination = href(item.path);
              return (
                <Link
                  key={item.path}
                  href={destination}
                  prefetch={false}
                  onClick={() => trackCta(item.label, destination, 'explore')}
                  className={`flex min-h-[44px] items-center justify-between gap-5 border-t border-white/10 py-5 font-heading text-base font-medium text-white transition-[padding] duration-300 hover:pl-3.5 md:text-lg ${
                    index === content.explore.items.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#8C8C96]">
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
