'use client';

import { useState } from 'react';
import type { Dictionary } from '@/i18n';

interface ProcessBentoGridProps {
  isAr?: boolean;
  dict: Dictionary;
}

export default function ProcessBentoGrid({ isAr = false, dict }: ProcessBentoGridProps) {
  const copy = dict.processBento;
  const stages = copy.stages;
  const [activeIndex, setActiveIndex] = useState(2);

  const currentStage = stages[activeIndex] ?? stages[0];

  return (
    <section
      aria-label={isAr ? 'مراحل التنفيذ' : 'Execution Stages'}
      className="bg-black py-12 sm:py-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <div className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#FF5500] mb-2">
            {copy.eyebrow}
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {copy.title}
          </h2>
        </div>

        {/* 2-Column Process Bento Container */}
        <div className="bg-black border border-[#26282D] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Navigation Column */}
          <div
            role="tablist"
            aria-label={isAr ? 'مراحل العمل' : 'Process Stages'}
            className="lg:col-span-4 flex flex-col lg:border-e lg:border-[#26282D]"
          >
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.tag}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex-1 text-start px-6 py-6 sm:py-7 transition-colors duration-200 border-b border-[#1F2024] last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5500] ${
                    isActive
                      ? 'bg-[#08090B] text-white border-s-[3px] border-s-[#FF5500]'
                      : 'bg-black text-neutral-400 hover:bg-[#08090B]/80 hover:text-neutral-200 border-s-[3px] border-s-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${
                        isActive ? 'text-[#FF5500]' : 'text-neutral-500'
                      }`}
                    >
                      {stage.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`font-mono text-xs ${
                        isActive ? 'text-[#FF5500]' : 'text-neutral-600'
                      }`}
                    >
                      {isAr ? '↖' : '↗'}
                    </span>
                  </div>
                  <div className="font-heading text-lg sm:text-xl font-semibold tracking-tight">
                    {stage.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-8 bg-[#08090B] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#FF5500] mb-3">
                {currentStage.eyebrow}
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-4">
                {currentStage.headline}
              </h3>

              <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
                {currentStage.copy}
              </p>
            </div>

            {/* Bottom 3 Sub-Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#26282D] pt-6">
              {currentStage.subCards.map((card, cIdx) => (
                <div
                  key={cIdx}
                  className="bg-black/70 border border-[#26282D] rounded-xl p-4"
                >
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4D7CFF] mb-2">
                    {card.tag}
                  </div>
                  <div className="font-heading text-sm font-semibold tracking-tight text-white mb-1.5">
                    {card.title}
                  </div>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {card.desc}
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
