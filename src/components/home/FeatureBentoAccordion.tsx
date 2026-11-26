'use client';

import { useState } from 'react';
import type { Dictionary } from '@/i18n';

interface FeatureBentoAccordionProps {
  isAr?: boolean;
  dict: Dictionary;
}

export default function FeatureBentoAccordion({
  isAr = false,
  dict,
}: FeatureBentoAccordionProps) {
  const copy = dict.featureBento;
  const pillars = copy.pillars;
  // Default Active: "Direct Access to Budget Owners" (index 2)
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section
      aria-label={isAr ? 'لماذا PontLook' : 'Why PontLook'}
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

        {/* 5-Column Horizontal Feature Accordion */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[320px]">
          {pillars.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={pillar.index}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`relative min-w-0 rounded-2xl overflow-hidden cursor-pointer transition-[flex-grow,border-color,background-color] duration-300 ease-out flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                  isActive
                    ? 'lg:flex-[2.5] bg-[#08090B] border border-[#FF5500]/60 border-t-2 border-t-[#FF5500]'
                    : 'lg:flex-1 bg-black border border-[#1F2024] text-neutral-400 hover:border-neutral-700 hover:bg-[#08090B]'
                }`}
              >
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 min-h-0 gap-4">
                  {/* Top Index Tag */}
                  <div className="shrink-0">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.06em] truncate block ${
                        isActive ? 'text-[#FF5500]' : 'text-neutral-500'
                      }`}
                    >
                      {pillar.index}
                    </span>
                  </div>

                  {/* Body Content */}
                  {isActive ? (
                    <div className="space-y-3 my-auto">
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF5500]">
                        {pillar.eyebrow}
                      </div>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="font-sans text-sm text-neutral-300 leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>
                  ) : (
                    <div className="my-auto">
                      <h3 className="font-heading text-base font-semibold tracking-tight text-neutral-200 leading-snug line-clamp-3">
                        {pillar.title}
                      </h3>
                    </div>
                  )}

                  {/* Bottom Metric Tag */}
                  <div className="pt-3.5 border-t border-[#26282D] shrink-0">
                    {isActive ? (
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4D7CFF] truncate">
                        {pillar.metric}
                      </div>
                    ) : (
                      <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-neutral-500 truncate">
                        {isAr ? 'عرض التفاصيل +' : 'View details +'}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
