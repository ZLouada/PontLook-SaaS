import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from '@/components/home/TrackedLink';

 type HeroCopy = Dictionary['pages']['whoWeAre']['hero'];

interface WhoWeAreHeroProps {
  lang: string;
  copy: HeroCopy;
}

const NEEDS = ['Objective', 'Audience', 'Format', 'Location', 'Timeline'];
const CAPABILITIES = ['Expertise', 'Experience', 'Delivery', 'Coverage', 'Capacity'];

export default function WhoWeAreHero({ lang, copy }: WhoWeAreHeroProps) {
  const isAr = lang.startsWith('ar');

  return (
    <section
      id="hero"
      data-nav-light="true"
      data-nav-theme="light"
      className="relative flex min-h-[max(620px,82svh)] items-center overflow-hidden bg-white pb-16 pt-[132px] text-[#0A0A0B] sm:pb-20 xl:min-h-[max(620px,82svh)]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute end-[-180px] top-[-260px] h-[580px] w-[580px] rounded-full bg-[#FF6A1A]/[0.09] blur-[90px]" />
        <div className="absolute -bottom-48 start-[-220px] h-[420px] w-[420px] rounded-full bg-[#FFB07A]/[0.10] blur-[80px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1120px] items-center gap-12 px-6 lg:gap-14 xl:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FF6A1A]">
            <span className="h-px w-7 bg-[#FF6A1A]" aria-hidden="true" />
            {copy.eyebrow}
          </p>

          <h1 className="max-w-[11em] font-heading text-[clamp(42px,6vw,72px)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#0A0A0B]">
            {copy.h1Lead}{' '}
            <span className="text-[#FF6A1A]">{copy.h1Accent}</span>
          </h1>

          <p className="mt-6 max-w-[34em] text-[17px] leading-[1.7] text-[#5B5B66] sm:text-lg">
            {copy.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <TrackedLink
              href={`/${lang}/find-training#request-form`}
              locale={lang}
              label={copy.primaryCta}
              section="who_we_are_hero"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#FF6A1A] px-7 py-4 text-[15px] font-semibold text-[#0A0A0B] shadow-[0_18px_40px_-20px_rgba(255,106,26,.9)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#FF7E38]"
            >
              {copy.primaryCta}
              <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </TrackedLink>
            <TrackedLink
              href={`/${lang}/for-providers#provider-application-form`}
              locale={lang}
              label={copy.secondaryCta}
              section="who_we_are_hero"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-black/[0.14] px-7 py-4 text-[15px] font-semibold text-[#0A0A0B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
            >
              {copy.secondaryCta}
            </TrackedLink>
          </div>

          <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#FF6A1A]/30 bg-[#FFF8F4] px-4 py-2 text-[13px] font-medium text-[#0A0A0B]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF6A1A]" aria-hidden="true" />
            {copy.note}
          </p>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[520px] xl:justify-self-end" role="img" aria-label={isAr ? 'تموضُع احتياج الشركة مقابل قدرات مزود التدريب المناسب' : 'Alignment of a company training need with a suitable provider capability'}>
          <div className="absolute -end-2 -top-5 z-10 hidden rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-xs font-medium text-[#5B5B66] shadow-[0_18px_40px_-24px_rgba(10,10,11,.5)] sm:flex sm:items-center sm:gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF6A1A]" aria-hidden="true" />
            {isAr ? 'مراجعة حسب الموجز' : 'Reviewed against the brief'}
          </div>

          <div className="w-full rounded-[24px] border border-black/[0.10] bg-white p-3 shadow-[0_60px_100px_-68px_rgba(10,10,11,.6)] sm:rounded-[32px] sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.10em] text-[#8A8A96] sm:text-[11px]">
              <span>{isAr ? 'احتياج الشركة' : 'Company need'}</span>
              <span className="rounded-full border border-[#FF6A1A]/30 bg-[#FFF8F4] px-3 py-1.5 text-[#0A0A0B]">
                {isAr ? 'متوافق' : 'Aligned'}
              </span>
              <span>{isAr ? 'ملاءمة المزود' : 'Provider fit'}</span>
            </div>

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)]">
              <div className="grid gap-3">
                {NEEDS.map((item) => (
                  <div key={item} className="flex h-[48px] min-w-0 items-center gap-1.5 rounded-lg border border-[#FF6A1A]/45 bg-[#FFF9F5] px-2 text-[11px] font-medium text-[#0A0A0B] sm:h-[54px] sm:gap-2.5 sm:rounded-xl sm:px-4 sm:text-[13.5px]">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF6A1A] shadow-[0_0_0_4px_rgba(255,106,26,.10)]" aria-hidden="true" />
                    {isAr ? ['الهدف', 'الجمهور', 'التنفيذ', 'الموقع', 'الجدول'][NEEDS.indexOf(item)] : item}
                  </div>
                ))}
              </div>

              <div className="relative grid grid-rows-5 gap-3" aria-hidden="true">
                {NEEDS.map((_, index) => (
                  <div key={index} className="relative flex items-center">
                    <span
                      className="alignment-arrow absolute inset-x-0 h-px origin-start bg-[#FF8B55]/70"
                      style={{ animationDelay: `${index * 180}ms` }}
                    />
                    <span className="absolute end-0 h-0 w-0 border-y-[4px] border-s-[6px] border-y-transparent border-s-[#FF6A1A]" />
                  </div>
                ))}
              </div>

              <div className="grid gap-3">
                {CAPABILITIES.map((item) => (
                  <div key={item} className="flex h-[48px] min-w-0 items-center gap-1.5 rounded-lg border border-[#FF6A1A]/45 bg-[#FFF9F5] px-2 text-[11px] font-medium text-[#0A0A0B] sm:h-[54px] sm:gap-2.5 sm:rounded-xl sm:px-4 sm:text-[13.5px]">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF6A1A] shadow-[0_0_0_4px_rgba(255,106,26,.10)]" aria-hidden="true" />
                    {isAr ? ['الخبرة', 'التجربة', 'التنفيذ', 'التغطية', 'الجاهزية'][CAPABILITIES.indexOf(item)] : item}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-center text-[12.5px] text-[#8A8A96]">
              {isAr ? 'الاحتياج والقدرة، منسقان معاً.' : 'Need and capability, brought into line.'}
            </p>
          </div>

          <div className="absolute -bottom-5 -start-4 hidden rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-xs font-medium text-[#5B5B66] shadow-[0_18px_40px_-24px_rgba(10,10,11,.5)] sm:flex sm:items-center sm:gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF6A1A]" aria-hidden="true" />
            {isAr ? 'ترتيب التعريف' : 'Introduction arranged'}
          </div>
        </div>
      </div>
    </section>
  );
}
