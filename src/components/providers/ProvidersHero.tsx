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
      className="relative flex min-h-[100svh] flex-col overflow-hidden rounded-b-[48px] bg-white pt-[140px] text-[#0A0A0B] [@media(max-height:1020px)]:pt-[108px]"
    >
      <div className="relative z-[3] mx-auto grid w-full max-w-[1120px] grid-cols-[1.2fr_0.8fr] items-start gap-10 px-6 pb-6 max-[900px]:grid-cols-1">
        <div>
          <p className="mb-[22px] text-sm font-medium text-[#FF6A1A] [@media(max-height:1020px)]:mb-[16px]">
            {isAr ? 'لمزودي التدريب' : 'For training providers'}
          </p>
          <h1 className="max-w-[11em] font-heading text-[clamp(34px,5.4vw,76px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#0A0A0B] [@media(max-height:1020px)]:text-[clamp(34px,min(5.4vw,7.2svh),76px)]">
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

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[1] mt-auto -mb-[0.17em] flex select-none justify-center text-[clamp(100px,24vw,380px)] font-extrabold [@media(max-height:640px)]:text-[clamp(90px,min(24vw,20svh),380px)]"
      >
        <span className="whitespace-nowrap bg-gradient-to-b from-[#FF6A1A] to-[#FF6A1A]/[0.05] bg-clip-text font-heading font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent">
          {isAr ? 'المزودون' : 'Providers'}
        </span>
      </div>
    </section>
  );
}
