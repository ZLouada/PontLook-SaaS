import Link from 'next/link';

interface ProvidersHeroProps {
  isAr?: boolean;
  lang: string;
}

export default function ProvidersHero({ isAr = false, lang }: ProvidersHeroProps) {
  return (
    <section
      id="hero"
      data-nav-light="true"
      data-nav-theme="light"
      className="relative min-h-[max(780px,100svh)] overflow-hidden rounded-b-[48px] bg-white pt-[140px] text-[#0A0A0B]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-0.17em] left-1/2 z-[1] -translate-x-1/2 select-none whitespace-nowrap bg-gradient-to-b from-[#FF6A1A] to-[#FF6A1A]/[0.05] bg-clip-text font-heading text-[clamp(100px,24vw,380px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent"
      >
        {isAr ? 'المزودون' : 'Providers'}
      </div>

      <div className="relative z-[3] mx-auto grid w-full max-w-[1120px] grid-cols-[1.2fr_0.8fr] items-start gap-10 px-6 max-[900px]:grid-cols-1">
        <div>
          <p className="mb-[22px] text-sm font-medium text-[#FF6A1A]">
            {isAr ? 'لمزودي التدريب' : 'For training providers'}
          </p>
          <h1 className="max-w-[11em] font-heading text-[clamp(34px,5.4vw,76px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#0A0A0B]">
            {isAr ? (
              <>
                وفّر وقت البحث. قابل شركات لديها{' '}
                <span className="text-[#FF6A1A]">احتياجات تدريب حقيقية.</span>
              </>
            ) : (
              <>
                Spend Less Time Prospecting. Meet Companies With{' '}
                <span className="text-[#FF6A1A]">Real Training Needs.</span>
              </>
            )}
          </h1>
          <p className="mt-[22px] max-w-[30em] text-lg leading-[1.7] text-[#5B5B66]">
            {isAr ? (
              <>
                مطابقة التدريب المؤسسي في{' '}
                <b className="font-semibold text-[#0A0A0B]">السعودية والإمارات ودول الخليج</b>
              </>
            ) : (
              <>
                Corporate training matchmaking across{' '}
                <b className="font-semibold text-[#0A0A0B]">Saudi Arabia, the UAE, and the GCC</b>
              </>
            )}
          </p>
        </div>

        <div className="flex w-[min(100%,280px)] flex-col gap-3.5 justify-self-end self-center max-[900px]:w-full max-[900px]:max-w-[340px] max-[900px]:justify-self-start">
          <Link
            href={`/${lang}/for-providers/apply`}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-7 py-[18px] text-base font-semibold text-white transition-colors hover:border-[#FF6A1A] hover:bg-[#FF6A1A]"
          >
            {isAr ? 'قدّم كمزود →' : 'Apply as provider →'}
          </Link>
          <a
            href="#dna"
            className="inline-flex w-full items-center justify-center rounded-full border border-black/[0.22] px-7 py-[18px] text-base font-semibold text-[#0A0A0B] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
          >
            {isAr ? 'شاهد كيف تعمل' : 'See how it works'}
          </a>
        </div>
      </div>
    </section>
  );
}
