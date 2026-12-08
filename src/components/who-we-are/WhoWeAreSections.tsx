import Link from 'next/link';

interface SectionProps {
  lang: string;
}

function getBaseLanguage(lang: string): 'en' | 'ar' {
  return lang.startsWith('ar') ? 'ar' : 'en';
}

const COPY = {
  en: {
    about: {
      eyebrow: 'What is PontLook',
      heading: 'A corporate training matchmaking agency.',
      body: 'PontLook connects companies that need training with providers able to deliver it. We diagnose the requirement, search the market, evaluate fit, and make the introduction.',
      note: 'We do not deliver training, and we are not a self-service platform or a pay-per-lead agency.',
    },
    audiences: {
      eyebrow: 'What we do',
      heading: 'We connect the two sides of corporate training.',
      intro:
        'We clarify the need, search the market, evaluate fit, and make the introduction. Training providers deliver the training.',
      company: {
        label: 'For companies',
        title: 'Tell us what your team needs.',
        body: 'We find providers that fit - free of charge.',
        cta: 'Find a training partner',
      },
      provider: {
        label: 'For providers',
        title: 'Meet companies with relevant needs.',
        body: 'We qualify the need before introducing you. You pay only after a closed deal.',
        cta: 'Apply to join the network',
      },
    },
    process: {
      eyebrow: 'How it works',
      heading: 'Four steps from need to introduction.',
      steps: [
        { title: 'Understand the need', body: 'Objective, audience, format, location, and timing.' },
        { title: 'Search', body: 'Providers whose expertise and capacity fit.' },
        { title: 'Evaluate', body: 'Accreditation, trainer credentials, and delivery capacity.' },
        { title: 'Connect', body: 'A direct introduction. The company contracts the provider.' },
      ],
      note: 'Our role ends at the introduction.',
    },
    model: {
      eyebrow: 'The model',
      headingLead: 'Free for companies. ',
      headingAccent: 'Paid by providers after a closed deal.',
      body: 'Companies pay nothing to PontLook. Providers pay only after a deal is closed. We do not guarantee a match or a closed deal.',
      regionsLabel: 'Where we work',
      regionsHeading: 'Saudi Arabia and the UAE.',
      regionsBody: 'We work with companies and providers in Saudi Arabia and the United Arab Emirates.',
      primary: ['Saudi Arabia', 'United Arab Emirates'],
    },
    cta: {
      heading: 'Start with the need.',
      body: 'Whether you are a company or a provider, the next step is a short conversation.',
      primary: 'Find a training partner',
      secondary: 'Apply to join the network',
      resources: 'Explore resources',
    },
  },
  ar: {
    about: {
      eyebrow: 'ما هي PontLook',
      heading: 'وكالة متخصصة في مطابقة التدريب المؤسسي.',
      body: 'تربط PontLook الشركات التي تحتاج إلى تدريب بالمزودين القادرين على تقديمه. نشخّص الاحتياج، ونبحث في السوق، ونقيّم الملاءمة، ونبني التعريف.',
      note: 'نحن لا نقدم التدريب، ولسنا منصة خدمة ذاتية أو وكالة دفع مقابل العميل المحتمل.',
    },
    audiences: {
      eyebrow: 'ما نقوم به',
      heading: 'نربط طرفي التدريب المؤسسي.',
      intro:
        'نوضح الاحتياج، ونبحث في السوق، ونقيّم الملاءمة، ونبني التعريف. ومزودو التدريب هم من يقدمون التدريب.',
      company: {
        label: 'للشركات',
        title: 'أخبرنا بما يحتاجه فريقك.',
        body: 'نجد المزودين المناسبين - مجاناً.',
        cta: 'ابحث عن شريك تدريب',
      },
      provider: {
        label: 'للمزودين',
        title: 'تواصل مع شركات لديها احتياجات ذات صلة.',
        body: 'نتحقق من الاحتياج قبل التعريف. وتدفع فقط بعد إغلاق الصفقة.',
        cta: 'قدّم للانضمام إلى الشبكة',
      },
    },
    process: {
      eyebrow: 'كيف نعمل',
      heading: 'أربع خطوات من الاحتياج إلى التعريف.',
      steps: [
        { title: 'فهم الاحتياج', body: 'الهدف والجمهور والأسلوب والموقع والجدول الزمني.' },
        { title: 'البحث', body: 'مزودون تتناسب خبرتهم وقدرتهم مع الاحتياج.' },
        { title: 'التقييم', body: 'الاعتماد ومؤهلات المدربين والقدرة على التنفيذ.' },
        { title: 'الربط', body: 'تعريف مباشر. وتتعاقد الشركة مع المزود.' },
      ],
      note: 'دورنا ينتهي عند التعريف.',
    },
    model: {
      eyebrow: 'النموذج',
      headingLead: 'مجاني للشركات. ',
      headingAccent: 'ويدفع المزودون بعد إغلاق الصفقة.',
      body: 'لا تدفع الشركات أي مبلغ لـ PontLook. ويدفع المزودون فقط بعد إغلاق الصفقة. ولا نضمن مطابقة أو إغلاق صفقة.',
      regionsLabel: 'أين نعمل',
      regionsHeading: 'السعودية والإمارات.',
      regionsBody: 'نعمل مع الشركات والمزودين في السعودية والإمارات العربية المتحدة.',
      primary: ['السعودية', 'الإمارات العربية المتحدة'],
    },
    cta: {
      heading: 'ابدأ بالاحتياج.',
      body: 'سواء كنت شركة أو مزوداً، الخطوة التالية هي محادثة قصيرة.',
      primary: 'ابحث عن شريك تدريب',
      secondary: 'قدّم للانضمام إلى الشبكة',
      resources: 'استكشف الموارد',
    },
  },
} as const;

const shell = 'py-[90px]';
const container = 'mx-auto w-full max-w-[1120px] px-6';

/* 2. WHAT IS PONTLOOK */
export function WhoWeAreAbout({ lang }: SectionProps) {
  const t = COPY[getBaseLanguage(lang)].about;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-[#F7F7F4] text-[#0A0A0B] ${shell}`}>
      <div className={`${container} rv grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start`}>
        <div>
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.eyebrow}</p>
          <h2 className="font-heading text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.03em]">
            {t.heading}
          </h2>
        </div>
        <div>
          <p className="max-w-[34em] text-[17px] leading-[1.7] text-[#5B5B66]">{t.body}</p>
          <p className="mt-6 max-w-[34em] border-s-2 border-[#FF6A1A] ps-5 text-[15px] leading-[1.7] text-[#3A3A42]">
            {t.note}
          </p>
        </div>
      </div>
    </section>
  );
}

/* 3. WHAT WE DO */
export function WhoWeAreAudiences({ lang }: SectionProps) {
  const t = COPY[getBaseLanguage(lang)].audiences;
  const isAr = getBaseLanguage(lang) === 'ar';

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-white text-[#0A0A0B] ${shell}`}>
      <div className={container}>
        <div className="rv max-w-[42em]">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.eyebrow}</p>
          <h2 className="font-heading text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.03em]">
            {t.heading}
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-[#5B5B66]">{t.intro}</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Link
            href={`/${lang}/find-training#request-form`}
            className="rv group flex flex-col rounded-[24px] border border-black/[0.12] bg-[#F7F7F4] p-8 transition-colors hover:border-[#FF6A1A]"
          >
            <span className="text-sm font-medium text-[#FF6A1A]">{t.company.label}</span>
            <h3 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.02em]">
              {t.company.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#5B5B66]">{t.company.body}</p>
            <span className="mt-7 text-sm font-semibold text-[#0A0A0B] transition-colors group-hover:text-[#FF6A1A]">
              {t.company.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </span>
          </Link>

          <Link
            href={`/${lang}/for-providers#provider-application-form`}
            className="rv group flex flex-col rounded-[24px] border border-black/[0.12] bg-[#F7F7F4] p-8 transition-colors hover:border-[#FF6A1A]"
          >
            <span className="text-sm font-medium text-[#FF6A1A]">{t.provider.label}</span>
            <h3 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.02em]">
              {t.provider.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#5B5B66]">{t.provider.body}</p>
            <span className="mt-7 text-sm font-semibold text-[#0A0A0B] transition-colors group-hover:text-[#FF6A1A]">
              {t.provider.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 3. HOW IT WORKS */
export function WhoWeAreProcess({ lang }: SectionProps) {
  const t = COPY[getBaseLanguage(lang)].process;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-[#F7F7F4] text-[#0A0A0B] ${shell}`}>
      <div className={container}>
        <div className="rv max-w-[42em]">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.eyebrow}</p>
          <h2 className="font-heading text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.03em]">
            {t.heading}
          </h2>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-black/[0.1] bg-black/[0.1] sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, index) => (
            <li key={step.title} className="rv flex flex-col bg-white p-7">
              <span className="font-mono text-sm text-[#FF6A1A]">0{index + 1}</span>
              <h3 className="mt-6 font-heading text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-[#5B5B66]">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="rv mt-6 text-sm text-[#5B5B66]">{t.note}</p>
      </div>
    </section>
  );
}

/* 4. MODEL + REGIONS */
export function WhoWeAreModel({ lang }: SectionProps) {
  const t = COPY[getBaseLanguage(lang)].model;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-white text-[#0A0A0B] ${shell}`}>
      <div className={`${container} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div className="rv">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.eyebrow}</p>
          <h2 className="font-heading text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.03em]">
            {t.headingLead}
            <span className="text-[#FF6A1A]">{t.headingAccent}</span>
          </h2>
          <p className="mt-5 max-w-[34em] text-[16px] leading-[1.7] text-[#5B5B66]">{t.body}</p>
        </div>

        <div className="rv">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.regionsLabel}</p>
          <h2 className="font-heading text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.03em]">
            {t.regionsHeading}
          </h2>
          <p className="mt-5 max-w-[34em] text-[16px] leading-[1.7] text-[#5B5B66]">{t.regionsBody}</p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {t.primary.map((country) => (
              <span
                key={country}
                className="rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-5 py-2 text-sm font-semibold text-white"
              >
                {country}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. NEXT STEP */
export function WhoWeAreCta({ lang }: SectionProps) {
  const t = COPY[getBaseLanguage(lang)].cta;
  const isAr = getBaseLanguage(lang) === 'ar';

  return (
    <section
      data-nav-light="true"
      data-nav-theme="light"
      className="border-t border-black/[0.1] bg-[#F7F7F4] py-[100px] text-center text-[#0A0A0B]"
    >
      <div className={`${container} rv`}>
        <h2 className="mx-auto max-w-[16em] font-heading text-[clamp(34px,5vw,60px)] font-bold leading-[1.05] tracking-[-0.03em]">
          {t.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[32em] text-[16px] leading-[1.7] text-[#5B5B66]">{t.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/${lang}/find-training#request-form`}
            className="inline-flex items-center justify-center rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-7 py-[15px] text-base font-semibold text-white transition-colors hover:border-[#FF6A1A] hover:bg-[#FF6A1A]"
          >
            {t.primary} <span aria-hidden="true" className="ms-2">{isAr ? '←' : '→'}</span>
          </Link>
          <Link
            href={`/${lang}/for-providers#provider-application-form`}
            className="inline-flex items-center justify-center rounded-full border border-black/[0.22] px-7 py-[15px] text-base font-semibold text-[#0A0A0B] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
          >
            {t.secondary}
          </Link>
        </div>
        <div className="mt-4 flex justify-center">
          <Link
            href={`/${lang}/resources`}
            className="inline-flex items-center justify-center rounded-full border border-black/[0.22] px-7 py-[15px] text-base font-semibold text-[#0A0A0B] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
          >
            {t.resources} <span aria-hidden="true" className="ms-2">{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
