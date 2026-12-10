import { ArrowRight, Check } from '@/components/icons';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from './TrackedLink';

interface HomeSectionsProps {
  isAr: boolean;
  lang: Locale | string;
  problem: Dictionary['problem'];
  solution: Dictionary['solution'];
  process: Dictionary['process'];
  verification: Dictionary['verification'];
  twoSided: Dictionary['twoSided'];
}

const EXPLORE_COPY = {
  en: {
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
  ar: {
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
} as const;

const STEP_NUMBERS = ['01', '02', '03', '04'];

export default function HomeSections({
  isAr,
  lang,
  problem,
  solution,
  process,
  verification,
  twoSided,
}: HomeSectionsProps) {
  const explore = EXPLORE_COPY[isAr ? 'ar' : 'en'];
  const locale = String(lang);
  const href = (path: string) => `/${lang}/${path}`;
  const findTrainingHref = `/${lang}/find-training#request-form`;
  const providerHref = `/${lang}/for-providers#provider-application-form`;

  return (
    <>
      <div data-nav-light="true" data-nav-theme="light" className="bg-white text-slate-600">
        {/* 03. The problem */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl">
                {problem.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {problem.subheading}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] md:grid-cols-3">
              {problem.items.map((item, index) => (
                <div key={item.title} className="bg-white p-7 md:p-8">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#FF5500]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-[#020617]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. The solution */}
        <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-20 md:py-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl">
                {solution.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {solution.subheading}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {solution.items.map((item) => (
                <div key={item.title} className="border-t border-[#E2E8F0] pt-5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5500]/10 text-[#FF5500]">
                    <Check size={15} />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight text-[#020617]">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05. The process */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="max-w-[14em] font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl">
                {process.heading}
              </h2>
            </div>

            <div>
              {process.steps.map((step, index) => (
                <div
                  key={step.title}
                  className={`grid grid-cols-[48px_1fr] gap-4 border-t border-[#E2E8F0] py-8 sm:grid-cols-[72px_1fr] ${
                    index === process.steps.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#FF5500]">
                    {STEP_NUMBERS[index] ?? String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-[#020617] md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06. Provider verification */}
        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl">
                {verification.heading}
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {verification.subheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2">
              {verification.items.map((item) => (
                <div key={item.title} className="bg-white p-7 md:p-8">
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-[#020617] md:text-xl">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5 text-center">
              <p className="font-heading text-base font-semibold tracking-tight text-[#020617]">
                {verification.closingNote}
              </p>
            </div>
          </div>
        </section>

        {/* 07. Two-sided model */}
        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E2E8F0] md:grid-cols-2">
              <div className="flex flex-col items-start p-8 md:p-12">
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-[#020617] md:text-3xl">
                  {twoSided.buyerHeading}
                </h3>
                <p className="mb-8 mt-3 text-[15px] leading-relaxed text-slate-600">
                  {twoSided.buyerBody}
                </p>
                <TrackedLink
                  href={findTrainingHref}
                  locale={locale}
                  label={twoSided.buyerCta}
                  section="two_sided_buyer"
                  className="mt-auto inline-flex items-center justify-center rounded-full bg-[#020617] px-6 py-3.5 text-sm font-semibold tracking-tight text-white transition-colors hover:bg-black"
                >
                  {twoSided.buyerCta}
                </TrackedLink>
              </div>

              <div className="flex flex-col items-start border-t border-[#E2E8F0] bg-[#F8FAFC] p-8 md:border-s md:border-t-0 md:p-12">
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-[#020617] md:text-3xl">
                  {twoSided.providerHeading}
                </h3>
                <p className="mb-8 mt-3 text-[15px] leading-relaxed text-slate-600">
                  {twoSided.providerBody}
                </p>
                <TrackedLink
                  href={providerHref}
                  locale={locale}
                  label={twoSided.providerCta}
                  section="two_sided_provider"
                  className="mt-auto inline-flex items-center justify-center rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold tracking-tight text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-[#E64D00]"
                >
                  {twoSided.providerCta}
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>

        {/* 08. Explore */}
        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="mb-9 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl">
              {explore.title}
            </h2>

            <div>
              {explore.items.map((item, index) => (
                <TrackedLink
                  key={item.path}
                  href={href(item.path)}
                  locale={locale}
                  label={item.label}
                  section="explore"
                  className={`group flex min-h-[44px] items-center justify-between gap-5 border-t border-[#E2E8F0] py-5 font-heading text-base font-medium text-[#020617] transition-[padding] duration-300 hover:ps-3.5 md:text-lg ${
                    index === explore.items.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  />
                </TrackedLink>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
