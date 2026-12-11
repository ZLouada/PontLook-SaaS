import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';

type WhoWeAreCopy = Dictionary['pages']['whoWeAre'];

interface SectionProps {
  lang: string;
  copy: WhoWeAreCopy;
}

const shell = 'py-[90px]';
const container = 'mx-auto w-full max-w-[1120px] px-6';

/* 2. WHY PONTLOOK EXISTS */
export function WhoWeAreAbout({ copy }: SectionProps) {
  const t = copy.why;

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

/* 3. OUR ROLE AND BOUNDARIES */
export function WhoWeAreAudiences({ lang, copy }: SectionProps) {
  const t = copy.role;
  const isAr = lang.startsWith('ar');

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
            <span className="text-sm font-medium text-[#FF6A1A]">{t.is.label}</span>
            <h3 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.02em]">
              {t.is.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#5B5B66]">{t.is.body}</p>
            <span className="mt-7 text-sm font-semibold text-[#0A0A0B] transition-colors group-hover:text-[#FF6A1A]">
              {t.is.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </span>
          </Link>

          <Link
            href={`/${lang}/for-providers#provider-application-form`}
            className="rv group flex flex-col rounded-[24px] border border-black/[0.12] bg-[#F7F7F4] p-8 transition-colors hover:border-[#FF6A1A]"
          >
            <span className="text-sm font-medium text-[#FF6A1A]">{t.isNot.label}</span>
            <h3 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.02em]">
              {t.isNot.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#5B5B66]">{t.isNot.body}</p>
            <span className="mt-7 text-sm font-semibold text-[#0A0A0B] transition-colors group-hover:text-[#FF6A1A]">
              {t.isNot.cta} <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 4. HOW WE WORK */
export function WhoWeAreProcess({ lang, copy }: SectionProps) {
  const t = copy.process;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-[#F7F7F4] text-[#0A0A0B] ${shell}`}>
      <div className={container}>
        <div className="rv max-w-[42em]">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.eyebrow}</p>
          <h2 className="font-heading text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.03em]">
            {t.heading}
          </h2>
          <p className="mt-5 text-[17px] leading-[1.7] text-[#5B5B66]">{t.intro}</p>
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

/* 5. TWO AUDIENCES, CLEAR COMMITMENTS */
export function WhoWeAreModel({ copy }: SectionProps) {
  const t = copy.audiences;

  return (
    <section data-nav-light="true" data-nav-theme="light" className={`bg-white text-[#0A0A0B] ${shell}`}>
      <div className={`${container} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div className="rv">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.eyebrow}</p>
          <h2 className="font-heading text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.03em]">
            {t.headingLead}
            <span className="text-[#FF6A1A]">{t.headingAccent}</span>
          </h2>
          <p className="mt-5 text-sm font-semibold text-[#0A0A0B]">{t.company.label}</p>
          <p className="mt-2 max-w-[34em] text-[16px] leading-[1.7] text-[#5B5B66]">{t.company.body}</p>
        </div>

        <div className="rv">
          <p className="mb-4 text-sm font-medium text-[#FF6A1A]">{t.provider.label}</p>
          <h2 className="font-heading text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.03em]">
            {t.provider.heading}
          </h2>
          <p className="mt-5 max-w-[34em] text-[16px] leading-[1.7] text-[#5B5B66]">{t.provider.body}</p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {t.provider.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-5 py-2 text-sm font-semibold text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6. STANDARDS AND NEXT STEPS */
export function WhoWeAreCta({ lang, copy }: SectionProps) {
  const t = copy.standards;
  const isAr = lang.startsWith('ar');
  const standards = t.points.map((point) => `${point.title}: ${point.body}`).join(' ');

  return (
    <section
      data-nav-light="true"
      data-nav-theme="light"
      className="border-t border-black/[0.1] bg-[#F7F7F4] py-[100px] text-center text-[#0A0A0B]"
    >
      <div className={`${container} rv`}>
        <h2 className="mx-auto max-w-[16em] font-heading text-[clamp(34px,5vw,60px)] font-bold leading-[1.05] tracking-[-0.03em]">
          {t.ctaHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-[32em] text-[16px] leading-[1.7] text-[#5B5B66]">
          {t.heading}. {t.body} {standards}
        </p>
        <p className="mx-auto mt-4 max-w-[32em] text-[16px] leading-[1.7] text-[#5B5B66]">
          {t.companyBody} {t.providerBody}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/${lang}/find-training#request-form`}
            className="inline-flex items-center justify-center rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-7 py-[15px] text-base font-semibold text-white transition-colors hover:border-[#FF6A1A] hover:bg-[#FF6A1A]"
          >
            {t.companyCta} <span aria-hidden="true" className="ms-2">{isAr ? '←' : '→'}</span>
          </Link>
          <Link
            href={`/${lang}/for-providers#provider-application-form`}
            className="inline-flex items-center justify-center rounded-full border border-black/[0.22] px-7 py-[15px] text-base font-semibold text-[#0A0A0B] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
          >
            {t.providerCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
