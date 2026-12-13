import type { Dictionary } from '@/i18n/dictionaries/en';

type ProblemCopy = Dictionary['problem'];

interface HomeProblemFallbackProps {
  copy: ProblemCopy;
}

export default function HomeProblemFallback({ copy }: HomeProblemFallbackProps) {
  return (
    <>
      <section className="bg-white px-6 pb-10 pt-32 text-[#5B5B66]" aria-labelledby="home-problem-heading">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#FF6A1A]">{copy.eyebrow}</div>
          <h2 id="home-problem-heading" className="mt-5 max-w-[11.5em] font-heading text-[clamp(36px,5.6vw,74px)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0A0A0B]">
            {copy.headingLead}{' '}<span className="text-[#FF6A1A]">{copy.headingAccent}</span>
          </h2>
          <p className="mt-5 max-w-[36em] text-[19px]">{copy.subheading}</p>
        </div>
      </section>
      <div className="h-[430vh] bg-white" aria-hidden="true" />
    </>
  );
}
