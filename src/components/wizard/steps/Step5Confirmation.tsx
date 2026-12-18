'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion as m } from 'framer-motion';
import {
  Clock,
  MailCheck,
  ShieldCheck,
} from '@/components/icons';
import { Seal } from '@/components/shared/Signal';
import {
  DELIVERY_MODES,
  COHORT_SIZES,
  TIMELINES,
  BUDGET_BANDS,
  type WizardData,
} from '../schemas';
import { resolveDomainLabel } from '../trainingDomains';
import type { FunnelDictionary, FunnelLocale } from '@/lib/i18n';

type Step5Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onReset?: () => void;
};

export default function Step5Confirmation({ data, lang, dict }: Step5Props) {
  const isAr = lang === 'ar';

  const selectedDomainNames = React.useMemo(() => {
    if (data.selectedDomains) {
      if (Array.isArray(data.selectedDomains)) {
        return data.selectedDomains.map((item) => {
          if (item === 'other') {
            return data.otherDomainText
              ? `${isAr ? 'تخصصي' : 'Specialized'}: ${data.otherDomainText}`
              : isAr
                ? 'تخصصي آخر'
                : 'Other Specialized';
          }
          return resolveDomainLabel(item, lang);
        }).filter(Boolean);
      }
      if (typeof data.selectedDomains === 'object') {
        const labels: string[] = [];
        data.selectedDomains.categories?.forEach((c) => labels.push(resolveDomainLabel(c, lang)));
        data.selectedDomains.subDomains?.forEach((s) => labels.push(resolveDomainLabel(s, lang)));
        if (labels.length > 0) return labels;
      }
    }
    return (data.domains || [])
      .map((dId) => {
        if (dId === 'other') {
          return data.otherDomainText
            ? `${isAr ? 'تخصصي' : 'Specialized'}: ${data.otherDomainText}`
            : isAr
              ? 'تخصصي آخر'
              : 'Other Specialized';
        }
        return resolveDomainLabel(dId, lang) || dId;
      })
      .filter(Boolean);
  }, [data.selectedDomains, data.domains, data.otherDomainText, isAr, lang]);

  const deliveryMode = DELIVERY_MODES.find((m) => m.id === data.deliveryMode);
  const deliveryModeName = isAr
    ? (deliveryMode as any)?.titleAr || deliveryMode?.title || data.deliveryMode || 'حضوري'
    : deliveryMode?.title || data.deliveryMode || 'In Person';

  const cohort = COHORT_SIZES.find((c) => c.id === data.cohortSize);
  const cohortName = isAr
    ? (cohort as any)?.labelAr || cohort?.label || data.cohortSize || '6 إلى 20 عضواً'
    : cohort?.label || data.cohortSize || '6 to 20 Team Members';

  const timeline = TIMELINES.find((t) => t.id === data.timeline);
  const timelineName = isAr
    ? (timeline as any)?.labelAr || timeline?.label || data.timeline || 'خلال 30 يوماً'
    : timeline?.label || data.timeline || 'Within 30 Days';

  const budget = BUDGET_BANDS.find((b) => b.id === data.budgetBand);
  const budgetName = isAr
    ? (budget as any)?.labelAr || budget?.label || data.budgetBand || '10,000 $ إلى 25,000 $'
    : budget?.label || data.budgetBand || '$10,000 to $25,000';

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 text-center shadow-[0_18px_50px_-28px_rgba(11,11,16,0.22)] sm:p-9">
        <div className="mb-5 flex flex-col items-center justify-center">
          <Seal size={56} tone="orange" />
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-4 py-1.5">
          <span className="font-sans text-xs font-semibold text-[#C2410C]">
            {dict.step5.matchingBadge}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
          {dict.step5.title(data.fullName || '', data.organizationName || '')}
        </h3>
        <p className="mx-auto mt-2 max-w-xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
          {dict.step5.subtitle}
        </p>

        <div className="mt-8 grid gap-4 text-start sm:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#FF5C00] ring-1 ring-neutral-200">
              <Clock size={20} />
            </div>
            <div className="mt-3">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-500">
                {dict.step5.m1Time}
              </span>
              <h3 className="mt-1 font-heading text-sm font-semibold text-[#0B0B0C]">
                {dict.step5.m1Title}
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600">
                {dict.step5.m1Desc}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-700 ring-1 ring-neutral-200">
              <MailCheck size={20} />
            </div>
            <div className="mt-3">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-emerald-700">
                {dict.step5.m2Time}
              </span>
              <h3 className="mt-1 font-heading text-sm font-semibold text-[#0B0B0C]">
                {dict.step5.m2Title}
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600">
                {dict.step5.m2Desc}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0B0B0C] ring-1 ring-neutral-200">
              <ShieldCheck size={20} />
            </div>
            <div className="mt-3">
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-500">
                {dict.step5.m3Time}
              </span>
              <h3 className="mt-1 font-heading text-sm font-semibold text-[#0B0B0C]">
                {dict.step5.m3Title}
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600">
                {dict.step5.m3Desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-7">
        <h3 className="font-heading text-sm font-semibold text-[#0B0B0C] sm:text-base">
          {dict.step5.recapTitle}
        </h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
            <span className="font-sans text-xs font-medium text-neutral-500">
              {isAr ? 'مجالات التدريب' : 'Training Domains'}
            </span>
            <p className="mt-1 font-sans text-sm font-semibold text-[#0B0B0C]">
              {selectedDomainNames.join(isAr ? '، ' : ', ') || (isAr ? 'تطوير القيادة' : 'Leadership Development')}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
            <span className="font-sans text-xs font-medium text-neutral-500">
              {isAr ? 'أسلوب التنفيذ والموقع' : 'Format & Location'}
            </span>
            <p className="mt-1 font-sans text-sm font-semibold text-[#0B0B0C]">
              {deliveryModeName} {data.city ? `· ${data.city}` : ''}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
            <span className="font-sans text-xs font-medium text-neutral-500">
              {isAr ? 'حجم المجموعة والأفق الزمني' : 'Cohort Scale & Horizon'}
            </span>
            <p className="mt-1 font-sans text-sm font-semibold text-[#0B0B0C]">
              {cohortName} · {timelineName}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
            <span className="font-sans text-xs font-medium text-neutral-500">
              {isAr ? 'فئة الميزانية' : 'Budget Tier'}
            </span>
            <p className="mt-1 font-sans text-sm font-semibold text-[#0B0B0C]">
              {budgetName}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
            <span className="font-sans text-xs font-medium text-neutral-500">
              {isAr ? 'المنشأة' : 'Organization'}
            </span>
            <p className="mt-1 font-sans text-sm font-semibold text-[#0B0B0C]">
              {data.organizationName || 'N/A'} · {data.country || 'GCC'}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#FAFAF8] p-3.5">
            <span className="font-sans text-xs font-medium text-neutral-500">
              {isAr ? 'البريد الإلكتروني' : 'Email'}
            </span>
            <p className="mt-1 break-all font-sans text-sm font-semibold text-[#0B0B0C]">
              {data.workEmail || 'N/A'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 px-1">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-700 transition-colors hover:text-[#FF5C00]"
        >
          <span>{dict.step5.homeLink}</span>
        </Link>

        <div className="flex items-center gap-3 font-sans text-xs text-neutral-500">
          <span>{isAr ? 'تحتاج مساعدة عاجلة؟' : 'Need immediate assistance?'}</span>
          <Link
            href={`/${lang}/contact`}
            className="font-semibold text-[#0B0B0C] underline decoration-[#FF5C00] decoration-2 underline-offset-4 hover:text-[#C2410C]"
          >
            {dict.step5.contactLink}
          </Link>
        </div>
      </div>
    </m.div>
  );
}
