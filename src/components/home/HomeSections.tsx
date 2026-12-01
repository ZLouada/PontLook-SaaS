'use client';

import { useState, type PointerEvent } from 'react';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import { trackPontLookEvent } from '@/lib/analytics';
import styles from './HomeSections.module.css';

interface HomeSectionsProps {
  isAr: boolean;
  lang: Locale | string;
}

type AudienceKey = 'co' | 'pr';

const NETWORK_POSITIONS = Array.from({ length: 6 }, (_, i) => {
  const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.round((260 + Math.cos(angle) * 185) * 100) / 100,
    y: Math.round((195 + Math.sin(angle) * 135) * 100) / 100,
  };
});

export default function HomeSections({ isAr, lang }: HomeSectionsProps) {
  const [audience, setAudience] = useState<AudienceKey>('co');

  const content = isAr
    ? {
        tabLabel: 'أنا',
        tabs: { co: 'أحتاج إلى تدريب', pr: 'أنا مزود تدريب' },
        network: {
          co: {
            h1Prefix: 'ابحث عن مزودي تدريب مؤسسي ',
            h1Accent: 'مناسبين لاحتياج منشأتك.',
            sub: 'تشارك احتياجك التدريبي مرة واحدة. نشخّص الاحتياج، ونقيّم المزودين المناسبين، ونرتّب تقديمات مركزة دون أي تكلفة على منشأتك.',
            cta1: 'ابحث عن شريك تدريب',
            href1: `/${lang}/find-training`,
            cta2: 'انضم إلى شبكة المزودين',
            href2: `/${lang}/for-providers`,
            chips: ['مجانية للشركات', 'مراجعة الاعتماد', 'تقديمات مركزة'],
            core: 'احتياجك',
            bt: 'قائمة مزودين مركزة',
            bs: 'مزودون تمت مراجعة اعتمادهم وخبرتهم.',
            nodes: ['TVTC', 'HRDF', 'ACTVET', 'OSHAD', 'KHDA', 'ISO'],
          },
          pr: {
            h1Prefix: 'التقِ بشركات لديها ',
            h1Accent: 'احتياجات تدريب حقيقية.',
            sub: 'تجاوز التنقيب البارد وبوابات المناقصات. تقدّم PontLook لك فرصاً مؤسسية ذات صلة، وتدفع فقط بعد إغلاق الصفقة.',
            cta1: 'تقدّم إلى شبكة المزودين',
            href1: `/${lang}/for-providers`,
            cta2: 'ابحث عن تدريب',
            href2: `/${lang}/find-training`,
            chips: ['تقديمات ذات صلة', 'بدون رسوم مقابل البيانات', 'بدون اشتراكات شهرية'],
            core: 'برنامجك',
            bt: 'فرصة مؤسسية تمت مراجعتها',
            bs: 'الموضوع والجمهور والموقع ومشاركة صانع القرار.',
            nodes: ['الموارد البشرية', 'التطوير', 'القيادة', 'العمليات', 'التدريب', 'الامتثال'],
          },
        },
        stats: [
          { value: 'مجانية', desc: 'خدمة المطابقة للشركات، دون رسوم إضافية أو هوامش.' },
          { value: 'مباشرة', desc: 'تتعاقد الشركات مع المزود المختار وتدفع له مباشرة.' },
          { value: 'مبنية على النجاح', desc: 'يدفع مزودو التدريب فقط بعد إغلاق الصفقة.' },
        ],
        stepsHead: {
          prefix: 'أربع خطوات من ',
          accent: 'احتياج التدريب',
          suffix: ' إلى المزود المناسب',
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
            desc: 'نبحث في شبكة المزودين ونختار شركات لديها اعتماد مناسب وخبرة في التنفيذ المؤسسي.',
            items: ['الاعتماد ذو الصلة', 'الخبرة القطاعية', 'القدرة على التنفيذ'],
          },
          {
            num: '3',
            title: 'تقييم الملاءمة',
            desc: 'نقيّم مؤهلات المدربين والقدرة على التنفيذ والتوافق مع أهدافك قبل التقديم.',
            items: ['مؤهلات المدربين', 'ملاءمة النطاق', 'التوافق مع الجدول'],
          },
          {
            num: '4',
            title: 'الربط والتعاقد المباشر',
            desc: 'نرتّب تقديمات مباشرة. تتعاقد مع المزود المختار وتدفع له مباشرة مقابل تنفيذ التدريب.',
            items: ['تقديم عبر البريد أو واتساب', 'عروض مباشرة', 'تعاقد مباشر'],
          },
        ],
        verificationHead: {
          eyebrow: 'كيف نتحقق ومعاييرنا',
          title: 'ماذا يعني «مزود موثوق» في PontLook؟',
          sub: 'نراجع المزودين وفق معايير تشغيل واضحة قبل إدراجهم في قائمة مختارة. التحقق عملية فحص وليس تزكية أو ضماناً للنتائج.',
        },
        verification: {
          lead: {
            icon: '✅',
            title: 'معايير التحقق',
            desc: 'مراجعة السجل التجاري والاعتماد المحلي ذي الصلة ومؤهلات المدربين والقدرة على التنفيذ المؤسسي.',
            tags: ['السجل التجاري', 'الاعتماد', 'مؤهلات المدربين'],
          },
          items: [
            { icon: '🏛️', title: 'الاعتماد المحلي', desc: 'TVTC أو HRDF في السعودية وKHDA أو ACTVET في الإمارات حيث ينطبق.' },
            { icon: '🎓', title: 'مؤهلات المدربين', desc: 'مراجعة الخبرة الموضوعية والاعتمادات المعترف بها وسجل التنفيذ.' },
            { icon: '🏢', title: 'القدرة المؤسسية', desc: 'تقييم الحجم والأسلوب والموقع المطلوب لتنفيذ التدريب.' },
            { icon: '📋', title: 'ما لا نفعله', desc: 'PontLook لا تقدم الدورات ولا توظف المدربين ولا تضيف هامشاً على التسعير.' },
          ],
        },
        paths: {
          company: {
            title: 'للشركات الباحثة عن التدريب',
            desc: 'شارك احتياجك مرة واحدة واحصل على تقديمات مركزة لمزودين مناسبين دون أي تكلفة على منشأتك.',
            cta: 'ابحث عن شريك تدريب',
            href: `/${lang}/find-training`,
          },
          provider: {
            title: 'لمزودي التدريب',
            desc: 'التقِ بشركات لديها احتياجات تدريب حقيقية. بدون رسوم مسبقة أو شهرية، وتدفع فقط بعد إغلاق الصفقة.',
            cta: 'انضم إلى شبكة المزودين',
            href: `/${lang}/for-providers`,
          },
        },
        links: {
          title: 'استكشف PontLook',
          items: [
            { label: 'ابحث عن مزودي تدريب مؤسسي في الخليج', href: `/${lang}/find-training` },
            { label: 'انضم إلى شبكة مزودي التدريب المؤسسي', href: `/${lang}/for-providers` },
            { label: 'تعرف من نحن وكيف نعمل', href: `/${lang}/who-we-are` },
            { label: 'اقرأ الأسئلة الشائعة', href: `/${lang}/faq` },
            { label: 'تصفح موارد التدريب المؤسسي', href: `/${lang}/resources` },
          ],
        },
      }
    : {
        tabLabel: 'I am',
        tabs: { co: 'I need training', pr: 'I’m a provider' },
        network: {
          co: {
            h1Prefix: 'Find corporate training providers ',
            h1Accent: 'suited to your organisation.',
            sub: 'Share your training requirement once. We diagnose the need, evaluate suitable providers, and arrange curated introductions at no cost to your organisation.',
            cta1: 'Find a Training Partner',
            href1: `/${lang}/find-training`,
            cta2: 'Join the Provider Network',
            href2: `/${lang}/for-providers`,
            chips: ['Free for companies', 'Accreditation reviewed', 'Curated introductions'],
            core: 'Your need',
            bt: 'Curated provider shortlist',
            bs: 'Providers reviewed for accreditation and delivery experience.',
            nodes: ['TVTC', 'HRDF', 'ACTVET', 'OSHAD', 'KHDA', 'ISO'],
          },
          pr: {
            h1Prefix: 'Meet companies with ',
            h1Accent: 'real training needs.',
            sub: 'Skip cold prospecting and low-yield tender portals. PontLook brings you relevant corporate opportunities, and you pay only after a deal is closed.',
            cta1: 'Apply to the Provider Network',
            href1: `/${lang}/for-providers`,
            cta2: 'Find training',
            href2: `/${lang}/find-training`,
            chips: ['Relevant introductions', 'No charges for introductions', 'No monthly retainers'],
            core: 'Your programme',
            bt: 'Reviewed corporate opportunity',
            bs: 'Topic, audience, location, and decision-maker involvement.',
            nodes: ['HR', 'L&D', 'Leadership', 'Ops', 'Training', 'Compliance'],
          },
        },
        stats: [
          { value: 'Free', desc: 'Matching service for companies, with no platform fees or markups.' },
          { value: 'Direct', desc: 'Companies contract and pay the chosen provider directly.' },
          { value: 'Success-based', desc: 'Training providers pay only after a deal is closed.' },
        ],
        stepsHead: {
          prefix: 'Four steps from ',
          accent: 'training need',
          suffix: ' to the right provider',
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
          eyebrow: 'How we verify & our standards',
          title: 'What “verified provider” means at PontLook',
          sub: 'We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.',
        },
        verification: {
          lead: {
            icon: '✅',
            title: 'Verification standards',
            desc: 'We review commercial registration, relevant local accreditation, trainer credentials, and corporate delivery capacity.',
            tags: ['Commercial registration', 'Accreditation', 'Trainer credentials'],
          },
          items: [
            { icon: '🏛️', title: 'Local accreditation', desc: 'TVTC or HRDF in KSA and KHDA or ACTVET in the UAE where applicable.' },
            { icon: '🎓', title: 'Trainer credentials', desc: 'Subject expertise, recognised certifications, and relevant delivery history.' },
            { icon: '🏢', title: 'Corporate capacity', desc: 'Ability to deliver at the required scale, format, and location.' },
            { icon: '📋', title: 'What we do not do', desc: 'PontLook does not deliver courses, employ trainers, or add a markup to provider pricing.' },
          ],
        },
        paths: {
          company: {
            title: 'For companies seeking training',
            desc: 'Share your requirement once and receive curated introductions to suitable providers at zero cost to your organisation.',
            cta: 'Find a Training Partner',
            href: `/${lang}/find-training`,
          },
          provider: {
            title: 'For training providers',
            desc: 'Meet companies with real training needs. No upfront or monthly fees — pay only after a deal is closed.',
            cta: 'Join the Provider Network',
            href: `/${lang}/for-providers`,
          },
        },
        links: {
          title: 'Explore PontLook',
          items: [
            { label: 'Find corporate training providers in the GCC', href: `/${lang}/find-training` },
            { label: 'Join the corporate training provider network', href: `/${lang}/for-providers` },
            { label: 'Learn who we are and how we operate', href: `/${lang}/who-we-are` },
            { label: 'Read frequently asked questions', href: `/${lang}/faq` },
            { label: 'Browse corporate training resources', href: `/${lang}/resources` },
          ],
        },
      };

  const activeNet = content.network[audience];

  const handleTilePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <div data-nav-dark="true" className={styles.root}>
      {/* Interactive Audience Switcher & Matchmaking Network */}
      <section className={styles.networkSection} aria-label={isAr ? 'شبكة المطابقة' : 'Matchmaking Network'}>
        <div className={`${styles.wrap} ${styles.hg}`}>
          <div>
            <div className={styles.pill} role="tablist" aria-label={content.tabLabel}>
              <button
                type="button"
                role="tab"
                aria-selected={audience === 'co'}
                onClick={() => setAudience('co')}
              >
                {content.tabs.co}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audience === 'pr'}
                onClick={() => setAudience('pr')}
              >
                {content.tabs.pr}
              </button>
            </div>

            <h2 className={styles.networkHeading}>
              {activeNet.h1Prefix}
              <span className={styles.ac}>{activeNet.h1Accent}</span>
            </h2>
            <p className={styles.sub}>{activeNet.sub}</p>

            <div className={styles.cta}>
              <Link
                href={activeNet.href1}
                prefetch={false}
                onClick={() =>
                  trackPontLookEvent({
                    action: 'cta_clicked',
                    locale: String(lang),
                    cta_label: activeNet.cta1,
                    destination: activeNet.href1,
                    source_section: 'network_pathway',
                  })
                }
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {activeNet.cta1}
              </Link>
              <Link
                href={activeNet.href2}
                prefetch={false}
                onClick={() =>
                  trackPontLookEvent({
                    action: 'cta_clicked',
                    locale: String(lang),
                    cta_label: activeNet.cta2,
                    destination: activeNet.href2,
                    source_section: 'network_pathway',
                  })
                }
                className={`${styles.btn} ${styles.btnGhost}`}
              >
                {activeNet.cta2}
              </Link>
            </div>

            <div className={styles.chips}>
              {activeNet.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </div>

          <div
            className={styles.net}
            aria-label={isAr ? 'رسم توضيحي لشبكة المطابقة' : 'Matching network illustration'}
          >
            <svg viewBox="0 0 520 390" role="img" aria-hidden="true">
              {NETWORK_POSITIONS.map((pos, i) => (
                <line
                  key={`line-${i}`}
                  className={styles.ln}
                  x1="260"
                  y1="195"
                  x2={pos.x}
                  y2={pos.y}
                />
              ))}
              {activeNet.nodes.map((label, i) => {
                const pos = NETWORK_POSITIONS[i];
                return (
                  <g
                    key={`${audience}-${label}`}
                    className={styles.nd}
                    style={{ animationDelay: `${i * 0.5}s` }}
                  >
                    <circle cx={pos.x} cy={pos.y} r="34" />
                    <text x={pos.x} y={pos.y + 4}>
                      {label}
                    </text>
                  </g>
                );
              })}
              <circle cx="260" cy="195" r="64" fill="none" stroke="rgba(255,255,255,.2)" />
              <circle className={styles.core} cx="260" cy="195" r="48" />
              <text
                x="260"
                y="200"
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="Poppins, Cairo, sans-serif"
                fontWeight="600"
                fontSize="13"
              >
                {activeNet.core}
              </text>
            </svg>
            <div className={styles.badge} aria-live="polite">
              <i className={styles.badgeDot} />
              <div>
                <b>{activeNet.bt}</b>
                <span>{activeNet.bs}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.section} aria-label={isAr ? 'أرقام PontLook' : 'Key Metrics'}>
        <div className={styles.wrap}>
          <div className={styles.stats}>
            {content.stats.map((stat) => (
              <div key={stat.value}>
                <strong>{stat.value}</strong>
                {stat.desc}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four-step process */}
      <section className={styles.sectionCompactTop} aria-label={isAr ? 'كيف نعمل' : 'How It Works'}>
        <div className={styles.wrap}>
          <div className={styles.head}>
            <h2>
              {content.stepsHead.prefix}
              <span className={styles.ac}>{content.stepsHead.accent}</span>
              {content.stepsHead.suffix}
            </h2>
            <p>{content.stepsHead.sub}</p>
          </div>
          <div className={styles.stack}>
            {content.steps.map((step) => (
              <div key={step.num} className={styles.st}>
                <div className={styles.stNum}>{step.num}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <ul>
                    {step.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification standards */}
      <section className={styles.section} aria-label={isAr ? 'معايير التحقق' : 'Verification Standards'}>
        <div className={styles.wrap}>
          <div className={styles.head}>
            <h2>
              <span className={styles.ac}>{content.verificationHead.title}</span>
            </h2>
            <p>{content.verificationHead.sub}</p>
          </div>
          <div className={styles.bento}>
            <div className={`${styles.tile} ${styles.tileLead}`} onPointerMove={handleTilePointerMove}>
              <div className={styles.ic} aria-hidden="true">
                {content.verification.lead.icon}
              </div>
              <h3>{content.verification.lead.title}</h3>
              <p>{content.verification.lead.desc}</p>
              <div className={styles.tags}>
                {content.verification.lead.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            {content.verification.items.map((item) => (
              <div
                key={item.title}
                className={`${styles.tile} ${styles.tileSub}`}
                onPointerMove={handleTilePointerMove}
              >
                <div className={styles.ic} aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual paths */}
      <section className={styles.sectionCompactTop} aria-label={isAr ? 'المسارات' : 'Pathways'}>
        <div className={styles.wrap}>
          <div className={styles.paths}>
            <div className={styles.path}>
              <h3>{content.paths.company.title}</h3>
              <p>{content.paths.company.desc}</p>
              <Link
                href={content.paths.company.href}
                prefetch={false}
                onClick={() =>
                  trackPontLookEvent({
                    action: 'cta_clicked',
                    locale: String(lang),
                    cta_label: content.paths.company.cta,
                    destination: content.paths.company.href,
                    source_section: 'dual_paths',
                  })
                }
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {content.paths.company.cta}
              </Link>
            </div>
            <div className={`${styles.path} ${styles.pathHighlight}`}>
              <h3>{content.paths.provider.title}</h3>
              <p>{content.paths.provider.desc}</p>
              <Link
                href={content.paths.provider.href}
                prefetch={false}
                onClick={() =>
                  trackPontLookEvent({
                    action: 'cta_clicked',
                    locale: String(lang),
                    cta_label: content.paths.provider.cta,
                    destination: content.paths.provider.href,
                    source_section: 'dual_paths',
                  })
                }
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {content.paths.provider.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contextual internal links */}
      <section className={styles.sectionCompactTop} aria-label={isAr ? 'روابط داخلية' : 'Explore PontLook'}>
        <div className={styles.wrap}>
          <div className={styles.head}>
            <h2>{content.links.title}</h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {content.links.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
