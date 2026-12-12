import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from '@/components/home/TrackedLink';

type WhoWeAreCopy = Dictionary['pages']['whoWeAre'];

interface SectionProps {
  lang: string;
  copy: WhoWeAreCopy;
}

const shell = 'py-20 sm:py-24 lg:py-28';
const container = 'mx-auto w-full max-w-[1120px] px-6';

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FF6A1A]">
      <span className="h-px w-7 shrink-0 bg-[#FF6A1A]" aria-hidden="true" />
      {children}
    </p>
  );
}

/* 2. WHY PONTLOOK EXISTS */
export function WhoWeAreAbout({ copy }: SectionProps) {
  const t = copy.why;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-[#F7F7F4] text-[#0A0A0B] ${shell}`}>
      <div className={`${container} rv grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="max-w-[13em] font-heading text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.06] tracking-[-0.035em]">
            {t.heading}
          </h2>
        </div>

        <div className="grid gap-4">
          <article className="rounded-[26px] border border-black/[0.08] bg-white p-7 sm:p-8">
            <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#FF6A1A]">01</span>
            <p className="max-w-[35em] text-[16px] leading-[1.75] text-[#5B5B66] sm:text-[17px]">{t.body}</p>
          </article>
          <article className="rounded-[26px] border border-black/[0.08] bg-white p-7 sm:p-8">
            <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#FF6A1A]">02</span>
            <p className="max-w-[35em] text-[16px] leading-[1.75] text-[#5B5B66] sm:text-[17px]">
              {t.note}
            </p>
          </article>

        </div>
      </div>
    </section>
  );
}

/* 3. OUR ROLE AND BOUNDARIES */
export function WhoWeAreAudiences({ lang, copy }: SectionProps) {
  const t = copy.role;
  const isAr = lang.startsWith('ar');

  const isItems = isAr
    ? [
        'وكالة مطابقة للتدريب المؤسسي تشخّص الاحتياجات وتبحث وتقيّم الملاءمة وتيسّر التعريفات.',
        'شريك تجاري للمزودين تدفع رسوميته فقط بعد إغلاق الصفقة.',
        'خدمة مطابقة مجانية للمؤسسات الباحثة عن تدريب القوى العاملة.',
      ]
    : [
        'A corporate training matchmaking agency that diagnoses, searches, evaluates, and facilitates introductions.',
        'A commercial partner whose fee is triggered only after a matched opportunity closes.',
        'A matching service that is free for organisations seeking workforce training.',
      ];

  const isNotItems = isAr
    ? [
        'ليست شركة تدريب - يصمم المزودون المعتمدون وينفذون البرامج.',
        'ليست دليلاً سلبياً - لا ندرج مزودين غير مدققين أو نترك الشركة وحدها أمام التواصل.',
        'ليست وسيط عملاء أو استشارياً - نحن نركز على المطابقة الدقيقة، لا قوائم جهات الاتصال.',
      ]
    : [
        'Not a training firm. Accredited providers design and deliver the programmes.',
        'Not a passive directory. Providers are reviewed rather than listed without qualification.',
        'Not a lead broker or consultancy. We focus on fit and introductions, not raw contact lists.',
      ];

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-white text-[#0A0A0B] ${shell}`}>
      <div className={container}>
        <div className="rv max-w-[46em]">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="font-heading text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.06] tracking-[-0.035em]">
            {t.heading}
          </h2>
          <p className="mt-5 max-w-[38em] text-[17px] leading-[1.7] text-[#5B5B66]">{t.intro}</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article className="rv relative flex flex-col overflow-hidden rounded-[32px] border border-black/[0.10] bg-white p-7 shadow-[0_40px_80px_-64px_rgba(10,10,11,.45)] sm:p-9">
            <span className="absolute inset-x-0 top-0 h-1 bg-[#FF6A1A]" aria-hidden="true" />
            <p className="w-fit rounded-full border border-[#FF6A1A]/50 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.10em] text-[#FF6A1A]">
              {t.is.label}
            </p>
            <h3 className="mt-6 max-w-[12em] font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[34px]">
              {t.is.title}
            </h3>
            <ul className="mt-7 grid">
              {isItems.map((item) => (
                <li key={item} className="grid grid-cols-[28px_1fr] gap-3 border-t border-black/[0.08] py-4 text-[15px] leading-[1.65] text-[#5B5B66]">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-[#FF6A1A] text-[11px] font-bold text-[#0A0A0B]" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <TrackedLink
              href={`/${lang}/find-training#request-form`}
              locale={lang}
              label={t.is.cta}
              section="who_we_are_role"
              className="mt-auto inline-flex min-h-11 items-center self-start gap-2 border-b-2 border-[#FF6A1A] pb-1 text-[15px] font-semibold text-[#0A0A0B]"
            >
              {t.is.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </TrackedLink>
          </article>

          <article className="rv relative flex flex-col overflow-hidden rounded-[32px] bg-[#FF6A1A] p-7 text-[#0A0A0B] sm:p-9">
            <p className="w-fit rounded-full border border-[#0A0A0B]/25 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.10em] text-[#0A0A0B]">
              {t.isNot.label}
            </p>
            <h3 className="mt-6 max-w-[12em] font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0A0A0B] sm:text-[34px]">
              {t.isNot.title}
            </h3>
            <ul className="mt-7 grid">
              {isNotItems.map((item) => (
                <li key={item} className="grid grid-cols-[28px_1fr] gap-3 border-t border-[#0A0A0B]/15 py-4 text-[15px] leading-[1.65] text-[#0A0A0B]">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-[#0A0A0B] text-[11px] text-white" aria-hidden="true">×</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <TrackedLink
              href={`/${lang}/for-providers#provider-application-form`}
              locale={lang}
              label={t.isNot.cta}
              section="who_we_are_role"
              className="mt-auto inline-flex min-h-11 items-center self-start gap-2 border-b-2 border-[#0A0A0B] pb-1 text-[15px] font-semibold text-[#0A0A0B]"
            >
              {t.isNot.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </TrackedLink>
          </article>
        </div>
      </div>
    </section>
  );
}

/* 4. HOW WE WORK */
export function WhoWeAreProcess({ copy }: SectionProps) {
  const t = copy.process;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-[#F7F7F4] text-[#0A0A0B] ${shell}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="max-w-[12em] font-heading text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.06] tracking-[-0.035em]">
            {t.heading}
          </h2>
          <p className="mt-5 max-w-[34em] text-[17px] leading-[1.7] text-[#5B5B66]">{t.intro}</p>
        </div>

        <ol className="relative grid" aria-label={t.heading}>
          <span className="absolute start-[21px] top-5 h-[calc(100%-40px)] w-px bg-black/[0.12]" aria-hidden="true" />
          {t.steps.map((step, index) => (
            <li key={step.title} className="rv relative grid grid-cols-[44px_1fr] gap-5 pb-10 last:pb-0 sm:gap-7">
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-black/[0.12] bg-[#F7F7F4] font-mono text-xs font-medium text-[#8A8A96]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <article className="border-t border-black/[0.10] pb-2 pt-2">
                <h3 className="font-heading text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[26px]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[38em] text-[15.5px] leading-[1.7] text-[#5B5B66] sm:text-[16.5px]">
                  {step.body}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${container}`}>
        <p className="rv mt-10 w-fit rounded-full bg-[#0A0A0B] px-5 py-3 text-sm font-semibold text-white">
          <span className="me-2 inline-block h-2 w-2 rounded-full bg-[#FF6A1A]" aria-hidden="true" />
          {t.note}
        </p>
      </div>
    </section>
  );
}

/* 5. TWO AUDIENCES, CLEAR COMMITMENTS */
export function WhoWeAreModel({ lang, copy }: SectionProps) {
  const t = copy.audiences;
  const isAr = lang.startsWith('ar');

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-white text-[#0A0A0B] ${shell}`}>
      <div className={container}>
        <div className="rv max-w-[48em]">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="font-heading text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.06] tracking-[-0.035em]">
            {t.headingLead}<span className="text-[#FF6A1A]">{t.headingAccent}</span>
          </h2>
        </div>

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1fr_54px_1fr]">
          <article className="rv flex flex-col rounded-[32px] border border-black/[0.10] bg-[#F7F7F4] p-7 sm:p-9">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FF6A1A]">{t.company.label}</p>
            <h3 className="mt-5 font-heading text-[26px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[32px]">
              {isAr ? 'دعم منظم، من دون تكلفة.' : 'Structured support, at no cost.'}
            </h3>
            <dl className="mt-7 grid">
              {(isAr
                ? [
                    ['ما تحصل عليه', 'دعم منظم لتشخيص الاحتياج وتقييم المزودين المناسبين وتلقي التعريفات ذات الصلة.'],
                    ['التكلفة', 'مجاناً. لا تدفع الشركات مقابل التشخيص والبحث والتقييم والمطابقة.'],
                    ['لماذا ينجح', 'توفر مؤسستك وقت الشراء وترى فقط المزودين المتوافقين مع نطاق تدريبك.'],
                  ]
                : [
                    ['What you receive', 'Structured support diagnosing your requirement, evaluating providers, and receiving relevant introductions.'],
                    ['What it costs', 'Free of charge. Companies pay nothing for diagnosis, search, evaluation, and matching.'],
                    ['Why it works', 'Your team saves procurement time and reviews only providers aligned with the training scope.'],
                  ]
              ).map(([label, value]) => (
                <div key={label} className="grid border-t border-black/[0.08] py-4 sm:grid-cols-[112px_1fr] sm:gap-5">
                  <dt className="pt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A96]">{label}</dt>
                  <dd className="mt-1 text-[15px] leading-[1.65] text-[#5B5B66] sm:mt-0">{value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
            <div className="h-px w-full border-t-2 border-dashed border-[#FF6A1A]" />
          </div>

          <article className="rv flex flex-col rounded-[32px] border border-[#FF6A1A]/40 bg-white p-7 shadow-[0_40px_80px_-64px_rgba(255,106,26,.6)] sm:p-9">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#FF6A1A]">{t.provider.label}</p>
            <h3 className="mt-5 font-heading text-[26px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[32px]">
              {t.provider.heading}
            </h3>
            <dl className="mt-7 grid">
              {(isAr
                ? [
                    ['ما تحصل عليه', 'الوصول إلى شركات ذات احتياجات تدريبية محددة تتوافق مع خبرتك وقدراتك التشغيلية.'],
                    ['التكلفة', 'لا رسوم مقدمة ولا اشتراك شهري. يدفع المزودون بعد إغلاق الصفقة.'],
                    ['لماذا ينجح', 'يبقى تركيز التطوير التجاري على فرص مؤسسية ذات صلة بدلاً من التنقيب البارد.'],
                  ]
                : [
                    ['What you receive', 'Access to companies with defined training needs that match your expertise and delivery capacity.'],
                    ['What it costs', 'No upfront fees and no monthly retainer. Providers pay only after a deal is closed.'],
                    ['Why it works', 'Business development stays focused on relevant opportunities instead of cold prospecting.'],
                  ]
              ).map(([label, value]) => (
                <div key={label} className="grid border-t border-black/[0.08] py-4 sm:grid-cols-[112px_1fr] sm:gap-5">
                  <dt className="pt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A96]">{label}</dt>
                  <dd className="mt-1 text-[15px] leading-[1.65] text-[#5B5B66] sm:mt-0">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {t.provider.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#0A0A0B] px-4 py-2 text-[12.5px] font-semibold text-white">{tag}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* 6. NEXT STEP */
export function WhoWeAreCta({ lang, copy }: SectionProps) {
  const t = copy.cta;
  const isAr = lang.startsWith('ar');

  return (
    <section data-nav-light="true" data-nav-theme="light" className="bg-white px-4 pb-16 pt-4 text-[#0A0A0B] sm:px-6 sm:pb-20">
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[36px] bg-[#FF6A1A] px-6 py-16 text-center sm:rounded-[44px] sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute -start-24 -top-32 h-72 w-72 rounded-full border-[48px] border-white/[0.10]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-28 -end-20 h-80 w-80 rounded-full border-[56px] border-black/[0.05]" aria-hidden="true" />
        <div className="relative">
          <h2 className="mx-auto max-w-[14em] font-heading text-[clamp(34px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.035em]">
            {t.ctaHeading}
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <TrackedLink
              href={`/${lang}/find-training#request-form`}
              locale={lang}
              label={t.companyCta}
              section="who_we_are_final_cta"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0A0A0B] px-7 py-4 text-[15px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              {t.companyCta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </TrackedLink>
            <TrackedLink
              href={`/${lang}/for-providers#provider-application-form`}
              locale={lang}
              label={t.providerCta}
              section="who_we_are_final_cta"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-black/40 px-7 py-4 text-[15px] font-semibold text-[#0A0A0B] transition-colors duration-300 hover:border-white hover:bg-white"
            >
              {t.providerCta}
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
