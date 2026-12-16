import Link from 'next/link';
import { ArrowRight } from '@/components/icons';
import type { MarketContent } from '@/i18n/markets';

interface MarketSectionProps {
  content: MarketContent;
}

export function MarketProof({ content }: MarketSectionProps) {
  return (
    <section
      className="border-t border-[#E2E8F0] bg-white py-20 md:py-28"
      aria-labelledby="market-proof-heading"
    >
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
              {content.proof.eyebrow}
            </p>
            <h2
              id="market-proof-heading"
              className="mt-5 max-w-[15em] font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl"
            >
              {content.proof.heading}
            </h2>
            <p className="mt-5 max-w-[34em] text-[16px] leading-relaxed text-slate-600">
              {content.proof.body}
            </p>
            <p className="mt-6 inline-flex rounded-full bg-[#F8F7F4] px-4 py-2 text-[14px] font-medium leading-snug text-[#020617]">
              {content.proof.niche}
            </p>
          </div>

          <div>
            <ul className="mb-8 flex flex-wrap gap-2" aria-label={content.proof.eyebrow}>
              {content.proof.regulators.map((regulator) => (
                <li
                  key={regulator}
                  className="rounded-full border border-[#E2E8F0] px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#020617]"
                >
                  {regulator}
                </li>
              ))}
            </ul>

            <div>
              {content.proof.points.map((point, index) => (
                <div
                  key={point.title}
                  className={`grid grid-cols-[40px_1fr] gap-4 border-t border-[#E2E8F0] py-6 ${
                    index === content.proof.points.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#FF5500]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-[#020617] md:text-xl">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{point.desc}</p>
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
    <section className="bg-[#F8F7F4] py-20 md:py-28" aria-labelledby="market-faq-heading">
      <div className="mx-auto max-w-[1120px] px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
          {content.faq.eyebrow}
        </p>
        <h2
          id="market-faq-heading"
          className="mt-5 max-w-[16em] font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#020617] md:text-5xl"
        >
          {content.faq.heading}
        </h2>
        <p className="mt-4 max-w-[34em] text-[16px] leading-relaxed text-slate-600">
          {content.faq.intro}
        </p>

        <div className="mt-10 space-y-3">
          {content.faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-[#E2E8F0] bg-white transition-colors open:border-[#020617]/30"
            >
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]/40 sm:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-heading text-base font-semibold leading-snug tracking-tight text-[#020617] sm:text-lg">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#020617] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-6 text-[15px] leading-relaxed text-slate-600 sm:px-6">{item.a}</p>
            </details>
          ))}
        </div>

        <Link
          href={`/${lang}/faq`}
          className="group mt-9 inline-flex items-center gap-2 font-heading text-base font-semibold tracking-tight text-[#020617] transition-colors hover:text-[#FF5500]"
        >
          <span>{content.faq.moreLabel}</span>
          <ArrowRight
            size={16}
            className="shrink-0 text-[#FF5500] transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
