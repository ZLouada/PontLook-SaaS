'use client';

import React from 'react';

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

interface BlogArticleFaqProps {
  items: ArticleFaqItem[];
  isAr?: boolean;
}

export function BlogArticleFaq({ items, isAr = false }: BlogArticleFaqProps) {
  if (!items?.length) return null;

  return (
    <section
      aria-labelledby="article-faq-heading"
      dir={isAr ? 'rtl' : 'ltr'}
      className="mt-12 border-t border-[#ECE7E2] pt-8"
    >
      <h2
        id="article-faq-heading"
        className="mb-5 font-heading text-2xl font-bold tracking-tight text-[#0B0B10] sm:text-3xl"
      >
        {isAr ? 'الأسئلة الشائعة' : 'Frequently asked questions'}
      </h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="group rounded-xl border border-[#E7E2DC] bg-[#FCFBF9] open:bg-white"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-base font-semibold text-[#0B0B10] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C93D07] [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E2DDD7] text-lg leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="border-t border-[#EEE9E3] px-5 py-4 font-sans text-sm leading-relaxed text-[#585865] sm:text-[15px]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
