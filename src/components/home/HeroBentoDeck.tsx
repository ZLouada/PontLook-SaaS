import Link from 'next/link';
import type { Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { ArrowLeft, ArrowRight, Building2, Check, ShieldCheck, Sparkles } from '@/components/icons';
import PontLookMark from './PontLookMark';

interface HeroBentoDeckProps {
  isAr: boolean;
  lang: Locale | string;
  dict: Dictionary;
}

export default function HeroBentoDeck({ isAr, lang, dict }: HeroBentoDeckProps) {
  const copy = dict.heroBento;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-label={isAr ? 'مسارات المطابقة التنفيذية' : 'Executive Matchmaking Pathways'}
      className="relative bg-black pt-10 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* 1. Centered Horizon Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#08090B] border border-[#1F2024] mb-4">
            <PontLookMark className="w-4 h-4 shrink-0" />
            <span className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em] text-neutral-200">
              {copy.eyebrow}
            </span>
          </div>

          <p className="font-sans text-base sm:text-lg text-neutral-300 leading-relaxed font-normal max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </div>

        {/* 2. Dual-Sided Executive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card A — For Companies (Royal Cobalt #2451BF) */}
          <article className="flex flex-col justify-between bg-[#08090B] hover:bg-[#111216] border border-[#1F2024] hover:border-[#2451BF]/70 rounded-2xl p-6 sm:p-8 transition-colors duration-200">
            <div>
              <div className="mb-5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#4D7CFF]">
                  <Building2 size={14} className="shrink-0" />
                  {copy.buyerCard.tag}
                </span>
              </div>

              <h2 className="font-heading text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-white leading-snug mb-3">
                {copy.buyerCard.title}
              </h2>

              <p className="font-sans text-sm sm:text-[0.95rem] text-neutral-400 leading-relaxed mb-6">
                {copy.buyerCard.description}
              </p>

              {/* 3 Micro-Proof Pills */}
              <div className="flex flex-wrap gap-2 mb-7">
                {copy.buyerCard.pills.map((pill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/70 border border-[#26282D] font-sans text-xs font-medium text-neutral-200"
                  >
                    <ShieldCheck size={12} className="text-[#4D7CFF] shrink-0" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <Link
                href={`/${lang}/find-training#request-form`}
                prefetch={false}
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#2451BF] hover:bg-[#3D7BFF] text-white font-sans font-semibold text-sm tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7CFF]"
              >
                <span>{copy.buyerCard.cta}</span>
                <ArrowIcon size={16} className="shrink-0" />
              </Link>
            </div>
          </article>

          {/* Card B — For Training Providers (Signal Orange #FF5500) */}
          <article className="flex flex-col justify-between bg-[#08090B] hover:bg-[#111216] border border-[#1F2024] hover:border-[#FF5500]/70 rounded-2xl p-6 sm:p-8 transition-colors duration-200">
            <div>
              <div className="mb-5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#FF5500]">
                  <Sparkles size={14} className="shrink-0" />
                  {copy.providerCard.tag}
                </span>
              </div>

              <h2 className="font-heading text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-white leading-snug mb-3">
                {copy.providerCard.title}
              </h2>

              <p className="font-sans text-sm sm:text-[0.95rem] text-neutral-400 leading-relaxed mb-6">
                {copy.providerCard.description}
              </p>

              {/* 3 Micro-Proof Pills */}
              <div className="flex flex-wrap gap-2 mb-7">
                {copy.providerCard.pills.map((pill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/70 border border-[#26282D] font-sans text-xs font-medium text-neutral-200"
                  >
                    <Check size={12} className="text-[#FF5500] shrink-0" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <Link
                href={`/${lang}/for-providers#provider-application-form`}
                prefetch={false}
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#FF5500] hover:bg-[#FF6B2B] text-white font-sans font-semibold text-sm tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
              >
                <span>{copy.providerCard.cta}</span>
                <ArrowIcon size={16} className="shrink-0" />
              </Link>
            </div>
          </article>
        </div>

        {/* 3. GCC Regulator & Trust Metrics Bar */}
        <div className="mt-6 bg-[#08090B] border border-[#1F2024] rounded-2xl p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Side: GCC Regulator Alignment Badges */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <PontLookMark className="w-3.5 h-3.5 shrink-0" />
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-neutral-400">
                  {copy.regulatorsLabel}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {copy.regulators.map((reg, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[11px] uppercase tracking-[0.05em] text-neutral-200 bg-black/70 border border-[#26282D] px-2.5 py-1 rounded-md"
                  >
                    {reg}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Side: 3 High-Contrast Outcome Metrics */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:border-s lg:border-[#26282D] lg:ps-6">
              {copy.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-black/70 border border-[#26282D] rounded-xl p-3.5"
                >
                  <div className="font-mono text-base sm:text-lg font-bold text-white tracking-tight mb-1">
                    {metric.value}
                  </div>
                  <p className="font-sans text-xs text-neutral-400 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
