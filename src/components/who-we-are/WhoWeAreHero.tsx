import Link from 'next/link';
import type { Dictionary } from '@/i18n/dictionaries/en';

type HeroCopy = Dictionary['pages']['whoWeAre']['hero'];

interface WhoWeAreHeroProps {
  lang: string;
  copy: HeroCopy;
}

export default function WhoWeAreHero({ lang, copy }: WhoWeAreHeroProps) {
  return (
    <section
      id="hero"
      data-nav-light="true"
      data-nav-theme="light"
      className="flex min-h-[max(560px,78svh)] flex-col justify-center overflow-hidden rounded-b-[48px] bg-white pb-20 pt-[140px] text-[#0A0A0B]"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <p className="mb-5 text-sm font-medium text-[#FF6A1A]">{copy.eyebrow}</p>

        <h1 className="max-w-[15em] font-heading text-[clamp(38px,5.6vw,76px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#0A0A0B]">
          {copy.h1Lead}{' '}
          <span className="text-[#FF6A1A]">{copy.h1Accent}</span>
        </h1>

        <p className="mt-6 max-w-[34em] text-lg leading-[1.65] text-[#5B5B66]">{copy.intro}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href={`/${lang}/find-training#request-form`}
            className="inline-flex items-center justify-center rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-7 py-[16px] text-base font-semibold text-white transition-colors hover:border-[#FF6A1A] hover:bg-[#FF6A1A]"
          >
            {copy.primaryCta}
          </Link>
          <Link
            href={`/${lang}/for-providers#provider-application-form`}
            className="inline-flex items-center justify-center rounded-full border border-black/[0.22] px-7 py-[16px] text-base font-semibold text-[#0A0A0B] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
          >
            {copy.secondaryCta}
          </Link>
        </div>

        <p className="mt-6 text-[13px] text-[#7A7A84]">{copy.note}</p>
      </div>
    </section>
  );
}
