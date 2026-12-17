import Link from 'next/link';
import { ArrowRight } from '@/components/icons';
import type { MarketContent } from '@/i18n/markets';

interface MarketSectionProps {
  content: MarketContent;
}

export function MarketProof({ content }: MarketSectionProps) {
  return (
    <section
      className="border-t border-[#E7E7EC] bg-white py-20 md:py-28"
      aria-labelledby="market-proof-heading"
    >
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
              {content.proof.eyebrow}
            </p>
            <div
              id="market-proof-heading"
              className="mt-5 max-w-[15em] font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#0A0A0B] md:text-5xl"
            >
              {content.proof.heading}
            </div>
            <p className="mt-5 max-w-[34em] text-[16px] leading-relaxed text-[#5B5B66]">
              {content.proof.body}
            </p>
            <p className="mt-6 inline-flex rounded-full bg-[#F6F6F8] px-4 py-2 text-[14px] font-medium leading-snug text-[#0A0A0B]">
              {content.proof.niche}
            </p>
          </div>

          <div>
            <ul className="mb-8 flex flex-wrap gap-2" aria-label={content.proof.eyebrow}>
              {content.proof.regulators.map((regulator) => (
                <li
                  key={regulator}
                  className="rounded-full border border-[#E7E7EC] px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#0A0A0B]"
                >
                  {regulator}
                </li>
              ))}
            </ul>

            <div>
              {content.proof.points.map((point, index) => (
                <div
                  key={point.title}
                  className={`grid grid-cols-[40px_1fr] gap-4 border-t border-[#E7E7EC] py-6 ${
                    index === content.proof.points.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#FF6A1A]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-[#0A0A0B] md:text-xl">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#5B5B66]">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
              {content.proof.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface MarketFaqProps extends MarketSectionProps {
  lang: string;
}

export function MarketFaq({ content, lang }: MarketFaqProps) {
  return (
    <section className="bg-[#F6F6F8] py-20 md:py-28" aria-labelledby="market-faq-heading">
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
          {content.faq.eyebrow}
        </p>
        <h2
          id="market-faq-heading"
          className="mt-5 max-w-[16em] font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#0A0A0B] md:text-5xl"
        >
          {content.faq.heading}
        </h2>
        <p className="mt-4 max-w-[34em] text-[16px] leading-relaxed text-[#5B5B66]">
          {content.faq.intro}
        </p>

        <div className="mt-10 space-y-3">
          {content.faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-[#E7E7EC] bg-white transition-colors open:border-[#0A0A0B]/30"
            >
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A]/40 sm:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-heading text-base font-semibold leading-snug tracking-tight text-[#0A0A0B] sm:text-lg">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E7E7EC] text-[#0A0A0B] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-6 text-[15px] leading-relaxed text-[#5B5B66] sm:px-6">{item.a}</p>
            </details>
          ))}
        </div>

        <Link
          href={`/${lang}/faq`}
          className="group mt-9 inline-flex items-center gap-2 font-heading text-base font-semibold tracking-tight text-[#0A0A0B] transition-colors hover:text-[#FF6A1A]"
        >
          <span>{content.faq.moreLabel}</span>
          <ArrowRight
            size={16}
            className="shrink-0 text-[#FF6A1A] transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
