'use client';

import { useState, type PointerEvent } from 'react';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import styles from './HomeSections.module.css';

interface HomeSectionsProps {
  isAr: boolean;
  lang: Locale | string;
}

type AudienceKey = 'co' | 'pr';

const REGULATORS = ['TVTC', 'HRDF', 'ACTVET', 'OSHAD', 'KHDA', 'ISO', 'NEBOSH', 'PMI'];

const NETWORK_POSITIONS = Array.from({ length: 6 }, (_, i) => {
  const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.round((260 + Math.cos(angle) * 190) * 100) / 100,
    y: Math.round((215 + Math.sin(angle) * 150) * 100) / 100,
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
            h1Prefix: 'ابحث عن مدربي شركات موثوقين، ',
            h1Accent: 'دون بحث عشوائي أو رسائل مزعجة أو تخمين.',
            sub: 'شارك نطاق احتياج فريقك التدريبي مرة واحدة. نطابق مجموعتك مع جهات تدريب معتمدة ومفحوصة مسبقاً في السعودية والإمارات، مجاناً للشركات.',
            cta1: 'ابحث عن تدريب معتمد',
            href1: `/${lang}/find-training`,
            cta2: 'انضم كمزود تدريب',
            href2: `/${lang}/for-providers`,
            chips: ['مجاني 100% للشركات', 'معتمد لدى TVTC / ACTVET / KHDA', 'مجموعات +10 متدربين'],
            core: 'فريقك',
            bt: 'تمت مطابقة 3 مزودين',
            bs: 'جميعهم معتمدون وجاهزون للتقديم المباشر.',
            nodes: ['TVTC', 'HRDF', 'ACTVET', 'OSHAD', 'KHDA', 'ISO'],
          },
          pr: {
            h1Prefix: 'التقِ بمشتري تدريب مؤسسي لديهم ',
            h1Accent: 'ميزانية ومجموعة جاهزة.',
            sub: 'تجاوز المناقصات الباردة. تربطك PontLook مباشرة بمديري الموارد البشرية وصناع القرار الباحثين عن برامجك المعتمدة، بنموذج الدفع مقابل الصفقات المغلقة.',
            cta1: 'شارك كمزود تدريب',
            href1: `/${lang}/for-providers`,
            cta2: 'ابحث عن تدريب',
            href2: `/${lang}/find-training`,
            chips: ['ربط مباشر بالمشترين', 'الدفع مقابل الصفقات المغلقة', '0$ رسوم مقدمة'],
            core: 'برنامجك',
            bt: 'تم العثور على مشترٍ موثق',
            bs: 'مدير موارد بشرية، مجموعة 25 متدرباً. التقديم جاهز.',
            nodes: ['CHRO', 'مدير الموارد', 'رئيس L&D', 'CEO', 'العمليات', 'التدريب'],
          },
        },
        stats: [
          { value: '0$', desc: 'رسوم مقدمة. مجاني للشركات، ويدفع المزودون مقابل الصفقات المغلقة فقط.' },
          { value: '+10', desc: 'مقاعد لكل مجموعة. مشترو شركات موثقون فقط.' },
          { value: 'مباشر', desc: 'تقديم مباشر وسلس لصناع القرار في الموارد البشرية والتدريب.' },
        ],
        stepsHead: {
          prefix: 'ثلاث خطوات من ',
          accent: 'فجوة المهارات',
          suffix: ' إلى الشراكة',
          sub: 'تعرّف على كيفية إتمام المطابقة خطوة بخطوة.',
        },
        steps: [
          {
            num: '1',
            title: 'أخبرنا باحتياجك',
            desc: 'شارك نطاق تدريب فريقك مرة واحدة. دقائق معدودة، بدون تكلفة وبدون التزام.',
            items: ['الموضوع وأسلوب التنفيذ', 'حجم المجموعة', 'تاريخ البدء والميزانية'],
          },
          {
            num: '2',
            title: 'راجع الترشيحات',
            desc: 'نفحص المزودين من حيث الاعتماد وحجم المجموعة والنطاق والتوافق التنظيمي في الخليج، ثم نعرض لك الأفضل.',
            items: ['TVTC وهدف', 'ACTVET وOSHAD', 'KHDA'],
          },
          {
            num: '3',
            title: 'تواصل مباشر',
            desc: 'يُربط المزودون المعتمدون مباشرة بمشتري الشركات الموثقين. يتم التعاقد والتنفيذ بين الطرفين مباشرة.',
            items: ['تقديم عبر الإيميل والواتساب', 'بدون اشتراكات شهرية', 'الدفع مقابل الصفقات المغلقة'],
          },
        ],
        bentoHead: {
          prefix: 'مصممة لمواءمة ',
          accent: 'تدريب الشركات',
          suffix: '',
          sub: 'لشركات الخليج (50–500 موظف) ومزودي التدريب المعتمدين الذين يخدمونها.',
        },
        bento: {
          lead: {
            icon: '🤝',
            title: 'وصول مباشر لأصحاب الميزانيات',
            desc: 'تربطك PontLook مباشرة برؤساء الموارد البشرية ومديري التدريب ممن لديهم احتياجات لمجموعات ممولة ونشطة. بدون تواصل بارد، وبدون بوابات مناقصات.',
            tags: ['صناع قرار موثقون', 'الدفع مقابل الصفقات المغلقة'],
          },
          items: [
            { icon: '🎯', title: 'تحديد دقيق لفجوات المهارات', desc: 'نشخّص الاحتياج الفعلي قبل إجراء أي تقديم.' },
            { icon: '🏅', title: 'خبراء معتمدون', desc: 'منتقون ومفحوصون لحجم المجموعة والنطاق والتوافق التنظيمي.' },
            { icon: '🔗', title: 'ربط سلس ومباشر', desc: 'تقديمات مباشرة دون هوامش وساطة بينك وبين شريكك.' },
            { icon: '📚', title: 'حقائب L&D مجانية', desc: 'أدلة وموارد إقليمية جاهزة لدعم استراتيجية التدريب.' },
          ],
        },
        paths: {
          company: {
            title: 'للشركات وإدارات الموارد البشرية',
            desc: 'شارك نطاق احتياجك مرة واحدة واستعرض مزودين معتمدين ومفحوصين مسبقاً مجاناً بالكامل.',
            cta: 'ابحث عن تدريب معتمد',
            href: `/${lang}/find-training`,
          },
          provider: {
            title: 'لمزودي التدريب المعتمدين',
            desc: 'تجاوز المناقصات الباردة. التقِ بمديري موارد بشرية موثقين يبحثون عن برامجك، بدون رسوم اشتراك.',
            cta: 'شارك كمزود تدريب',
            href: `/${lang}/for-providers`,
          },
        },
        final: {
          prefix: 'هل أنت مستعد لمناقشة ',
          accent: 'أهدافكم التدريبية؟',
          sub: 'تحدث مباشرة مع فريقنا الاستشاري حول مطابقة المزودين المعتمدين أو الشراكات المؤسسية في المنطقة.',
          cta: 'احجز استشارة',
          href: `/${lang}/contact`,
        },
      }
    : {
        tabLabel: 'I am',
        tabs: { co: 'I need training', pr: 'I’m a provider' },
        network: {
          co: {
            h1Prefix: 'Find vetted corporate trainers, ',
            h1Accent: 'without the search, spam, or guesswork.',
            sub: 'Share your team’s training scope once. We match your cohort with pre-vetted, regulator-approved providers across Saudi Arabia and the UAE, free for companies.',
            cta1: 'Find accredited training',
            href1: `/${lang}/find-training`,
            cta2: 'Join as a provider',
            href2: `/${lang}/for-providers`,
            chips: ['100% free for companies', 'TVTC / ACTVET / KHDA vetted', '10+ learner cohorts'],
            core: 'Your team',
            bt: '3 providers matched',
            bs: 'All regulator-approved, ready to introduce.',
            nodes: ['TVTC', 'HRDF', 'ACTVET', 'OSHAD', 'KHDA', 'ISO'],
          },
          pr: {
            h1Prefix: 'Meet corporate buyers who already have ',
            h1Accent: 'a funded cohort.',
            sub: 'Skip cold RFPs. PontLook links you directly with verified HR Directors and decision-makers looking for your accredited programs, with pay-per-closed-deal terms.',
            cta1: 'Partner as a provider',
            href1: `/${lang}/for-providers`,
            cta2: 'Find training',
            href2: `/${lang}/find-training`,
            chips: ['Direct buyer linking', 'Pay per closed deal', '$0 upfront retainer'],
            core: 'Your program',
            bt: 'Verified buyer found',
            bs: 'HR Director, 25-seat cohort. Intro ready.',
            nodes: ['CHRO', 'HR Director', 'L&D Head', 'CEO', 'Ops Lead', 'Training Mgr'],
          },
        },
        stats: [
          { value: '$0', desc: 'Upfront. Free for companies, providers pay only per closed deal.' },
          { value: '10+', desc: 'Seats per cohort. Verified corporate buyers only.' },
          { value: 'Direct', desc: 'Warm introductions to HR and L&D decision-makers.' },
        ],
        stepsHead: {
          prefix: 'Three steps from ',
          accent: 'skill gap',
          suffix: ' to partnership',
          sub: 'Scroll through how a match comes together.',
        },
        steps: [
          {
            num: '1',
            title: 'Tell us',
            desc: 'Share your team’s training scope once. A few minutes, no cost, no obligation.',
            items: ['Topic and delivery format', 'Cohort size', 'Start date and budget'],
          },
          {
            num: '2',
            title: 'Review matches',
            desc: 'We screen providers for accreditation, cohort size, scope, and GCC regulator fit, then show you the best ones.',
            items: ['TVTC and HRDF', 'ACTVET and OSHAD', 'KHDA'],
          },
          {
            num: '3',
            title: 'Direct connection',
            desc: 'Accredited providers are linked directly with verified corporate buyers. Contracting and delivery happen between both parties.',
            items: ['Email and WhatsApp intro', 'No retainers', 'Pay per closed deal'],
          },
        ],
        bentoHead: {
          prefix: 'Built for ',
          accent: 'corporate training',
          suffix: ' alignment',
          sub: 'For GCC companies with 50–500 staff and the accredited providers who serve them.',
        },
        bento: {
          lead: {
            icon: '🤝',
            title: 'Direct access to budget owners',
            desc: 'PontLook links you directly with CHROs, HR Directors, and L&D heads who have active, funded cohort requirements. No cold outreach, no tender portals.',
            tags: ['Verified decision-makers', 'Pay per closed deal'],
          },
          items: [
            { icon: '🎯', title: 'Pinpoint skill gaps', desc: 'We diagnose the real need before anyone is introduced.' },
            { icon: '🏅', title: 'Accredited specialists', desc: 'Handpicked and screened for cohort size, scope, and regulator fit.' },
            { icon: '🔗', title: 'Effortless linking', desc: 'Direct introductions. No markups between you and your partner.' },
            { icon: '📚', title: 'Free L&D toolkits', desc: 'Regional guides and downloads for your learning strategy.' },
          ],
        },
        paths: {
          company: {
            title: 'For companies and HR teams',
            desc: 'Share your scope once and review pre-vetted, regulator-approved providers at zero cost.',
            cta: 'Find accredited training',
            href: `/${lang}/find-training`,
          },
          provider: {
            title: 'For accredited providers',
            desc: 'Skip cold RFPs. Meet verified HR Directors looking for your programs, with $0 upfront retainer.',
            cta: 'Partner as a provider',
            href: `/${lang}/for-providers`,
          },
        },
        final: {
          prefix: 'Ready to discuss ',
          accent: 'your training objectives?',
          sub: 'Speak directly with our enterprise advisory team about verified provider matching or partnerships across the region.',
          cta: 'Book a consultation',
          href: `/${lang}/contact`,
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
      {/* Regulator Marquee */}
      <div className={styles.mq} aria-label={isAr ? 'الجهات التنظيمية' : 'Regulators'}>
        <div className={styles.mqTrack}>
          {[0, 1].map((dup) =>
            REGULATORS.map((reg) => <span key={`${dup}-${reg}`}>{reg}</span>)
          )}
        </div>
      </div>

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
              <Link href={activeNet.href1} prefetch={false} className={`${styles.btn} ${styles.btnPrimary}`}>
                {activeNet.cta1}
              </Link>
              <Link href={activeNet.href2} prefetch={false} className={`${styles.btn} ${styles.btnGhost}`}>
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
            <svg viewBox="0 0 520 480" role="img" aria-hidden="true">
              {NETWORK_POSITIONS.map((pos, i) => (
                <line
                  key={`line-${i}`}
                  className={styles.ln}
                  x1="260"
                  y1="215"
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
              <circle cx="260" cy="215" r="64" fill="none" stroke="rgba(255,255,255,.2)" />
              <circle className={styles.core} cx="260" cy="215" r="48" />
              <text
                x="260"
                y="220"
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
      <section className={styles.section} aria-label={isAr ? 'أرقام المنصة' : 'Key Metrics'}>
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

      {/* Sticky Stacked Steps */}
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

      {/* Bento Grid */}
      <section className={styles.section} aria-label={isAr ? 'مميزات المنصة' : 'Platform Capabilities'}>
        <div className={styles.wrap}>
          <div className={styles.head}>
            <h2>
              {content.bentoHead.prefix}
              <span className={styles.ac}>{content.bentoHead.accent}</span>
              {content.bentoHead.suffix}
            </h2>
            <p>{content.bentoHead.sub}</p>
          </div>
          <div className={styles.bento}>
            <div className={`${styles.tile} ${styles.tileLead}`} onPointerMove={handleTilePointerMove}>
              <div className={styles.ic} aria-hidden="true">
                {content.bento.lead.icon}
              </div>
              <h3>{content.bento.lead.title}</h3>
              <p>{content.bento.lead.desc}</p>
              <div className={styles.tags}>
                {content.bento.lead.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            {content.bento.items.map((item) => (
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

      {/* Dual Paths */}
      <section className={styles.sectionCompactTop} aria-label={isAr ? 'المسارات' : 'Pathways'}>
        <div className={styles.wrap}>
          <div className={styles.paths}>
            <div className={styles.path}>
              <h3>{content.paths.company.title}</h3>
              <p>{content.paths.company.desc}</p>
              <Link
                href={content.paths.company.href}
                prefetch={false}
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
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {content.paths.provider.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.final}>
        <div className={styles.wrap}>
          <h2>
            {content.final.prefix}
            <span className={styles.ac}>{content.final.accent}</span>
          </h2>
          <p>{content.final.sub}</p>
          <Link href={content.final.href} prefetch={false} className={`${styles.btn} ${styles.btnPrimary}`}>
            {content.final.cta}
          </Link>
        </div>
      </section>
    </div>
  );
}
