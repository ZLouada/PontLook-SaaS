import type { MarketContent } from '@/i18n/markets';

interface MarketSectionProps {
  content: MarketContent;
}

export function MarketProof({ content }: MarketSectionProps) {
  return (
    <section className="bg-[#F8F7F4] py-16 md:py-24" aria-labelledby="market-proof-heading">
      <div className="mx-auto max-w-[1280px] w-[88%]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B44200]">
              {content.proof.eyebrow}
            </p>
            <h2
              id="market-proof-heading"
              className="mt-5 max-w-[15em] font-heading text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#0A0A0B] md:text-5xl"
            >
              {content.proof.heading}
            </h2>
            <p className="mt-5 max-w-[34em] text-[16px] leading-relaxed text-[#5B5B66]">
              {content.proof.body}
            </p>
            <p className="mt-6 inline-flex border-s-2 border-[#FF6A1A] ps-4 py-1 text-[14px] font-medium leading-snug text-[#0A0A0B]">
              {content.proof.niche}
            </p>
          </div>

          <div>
            <ul className="mb-8 flex flex-wrap gap-2" aria-label={content.proof.eyebrow}>
              {content.proof.regulators.map((regulator) => (
                <li
                  key={regulator}
                  className="rounded-full bg-white border border-[#E7E7EC] px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#0A0A0B]"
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
                  <span className="font-mono text-xs font-semibold tracking-[0.06em] text-[#B44200]">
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
