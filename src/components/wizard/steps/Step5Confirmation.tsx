'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { m } from 'framer-motion';
import {
  Check,
  Clock,
  MailCheck,
  ShieldCheck,
  Download,
  FileText,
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
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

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

  const handleDownloadReport = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      const reportContent = `PONTLOOK GCC CORPORATE TRAINING BENCHMARK REPORT (2026 EDITION)
================================================================================
Generated for: ${data.fullName || 'Executive Leader'} (${data.jobTitle || 'Executive'})
Organization: ${data.organizationName || 'GCC Enterprise'}
Email: ${data.workEmail || 'N/A'}
Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

MATCHED INTAKE SPECIFICATIONS:
- Target Domains: ${selectedDomainNames.join(', ') || 'Executive Leadership'}
- Delivery Format: ${deliveryModeName} ${data.city ? `(${data.city})` : ''}
- Target Cohort: ${cohortName}
- Horizon: ${timelineName}
- Budget Tier: ${budgetName}

EXECUTIVE SUMMARY & 2026 BENCHMARK HIGHLIGHTS:
1. GCC Corporate Training Context:
   - Tailored cohort programs are often preferred over off-the-shelf catalog training for role-specific outcomes.
   - Bilingual (Arabic & English) senior facilitators are frequently requested by Saudi and UAE organisations.

2. Price & Duration Benchmarks:
   - Executive Leadership Intensives (1 to 5 CXOs): Indicative market range $18,000 to $35,000.
   - AI & Tech Transformations: Indicative market range $25,000 to $65,000 across GCC regional hubs.
   - GRC & Board Governance: Highly localized accreditation requirements (SAMA/CMA/ADGM).

3. Next Milestone:
   - Our team is currently reviewing the training requirement.
   - We will follow up by email or WhatsApp with a curated provider shortlist.

Thank you for choosing PontLook.com : The GCC Corporate Training Matchmaking Network.
`;
      const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `PontLook_2026_GCC_Training_Benchmark_Report_${(data.organizationName || 'Enterprise').replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  };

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

        <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
          {isAr
            ? 'تم استلام نطاق التدريب. بدأت المطابقة الآن.'
            : 'Enterprise Scope Received. Matching Begins Now.'}
        </h2>
        <p className="mx-auto mt-2 max-w-xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
          {isAr ? (
            <>
              شكراً لك <strong className="font-semibold text-[#0B0B0C]">{data.fullName || 'القائد'}</strong>. تم إدراج
              متطلبات التدريب الخاصة بـ{' '}
              <strong className="font-semibold text-[#0B0B0C]">{data.organizationName || 'منشأتكم'}</strong> ضمن قائمة
              المطابقة ذات الأولوية.
            </>
          ) : (
            <>
              Thank you, <strong className="font-semibold text-[#0B0B0C]">{data.fullName || 'Leader'}</strong>. Your
              training specifications for{' '}
              <strong className="font-semibold text-[#0B0B0C]">{data.organizationName || 'your organization'}</strong>{' '}
              have been prioritized in our qualification queue.
            </>
          )}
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
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E8] text-[#FF5C00]">
              <FileText size={24} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F4F3EF] px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.06em] text-neutral-600">
                  {dict.step5.reportBadge}
                </span>
                <span className="font-sans text-xs text-neutral-500">{dict.step5.reportType}</span>
              </div>
              <h3 className="mt-1 font-heading text-base font-semibold text-[#0B0B0C]">
                {dict.step5.reportTitle}
              </h3>
              <p className="mt-0.5 font-sans text-xs leading-relaxed text-neutral-600">
                {dict.step5.reportDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadReport}
            disabled={downloading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5C00] px-6 py-3.5 font-sans text-xs font-semibold text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-[#E65200] active:scale-[0.99] disabled:opacity-60 sm:w-auto"
          >
            {downloading ? (
              <span>{dict.step5.downloading}</span>
            ) : downloadSuccess ? (
              <>
                <Check size={16} className="text-white" />
                <span>{dict.step5.downloaded}</span>
              </>
            ) : (
              <>
                <Download size={16} />
                <span>{dict.step5.downloadBtn}</span>
              </>
            )}
          </button>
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
              {isAr ? 'بريد التحقق' : 'Verification Email'}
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
