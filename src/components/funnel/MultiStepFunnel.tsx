'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, m } from 'framer-motion';
import { Clock, ShieldCheck } from '@/components/icons';
import {
  STORAGE_KEY,
  type WizardData,
  TRAINING_DOMAINS,
  DELIVERY_MODES,
  COHORT_SIZES,
  TIMELINES,
  BUDGET_BANDS,
  GCC_CITIES,
} from '@/components/wizard/schemas';
import {
  Step1Domain,
  Step2Delivery,
  Step3CohortBudget,
  Step4Contact,
  Step5Confirmation,
} from '@/components/wizard/steps';
import { formatSelectedDomains } from '@/components/wizard/trainingDomains';
import { useFunnelAnalytics } from '@/hooks/useFunnelAnalytics';
import { identifyPontLookLead, inferMarket, markLeadCaptured, trackLeadSuccess, trackPontLookEvent } from '@/lib/analytics';
import { getFunnelDictionary, type FunnelLocale } from '@/lib/i18n';
import { submitWeb3Form } from '@/lib/web3forms';
import TrustBadges from './TrustBadges';
import { formCard } from '@/components/funnel/formStyles';

const STEP_TITLES = [
  { step: 1, key: 'step1Short', titleEn: 'Training Scope', titleAr: 'المجال' },
  { step: 2, key: 'step2Short', titleEn: 'Delivery & Region', titleAr: 'أسلوب التنفيذ' },
  { step: 3, key: 'step3Short', titleEn: 'Cohort & Budget', titleAr: 'المجموعة والميزانية' },
  { step: 4, key: 'step4Short', titleEn: 'Enterprise Verification', titleAr: 'التحقق المؤسسي' },
];

export interface MultiStepFunnelProps {
  initialLang?: string;
  className?: string;
}

export function MultiStepFunnel({ initialLang = 'en', className = '' }: MultiStepFunnelProps) {
  const searchParams = useSearchParams();
  const lang = (initialLang === 'ar' ? 'ar' : 'en') as FunnelLocale;
  const dict = useMemo(() => getFunnelDictionary(lang), [lang]);
  const isRtl = dict.dir === 'rtl';

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<WizardData>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const analytics = useFunnelAnalytics();
  const analyticsRef = useRef(analytics);
  analyticsRef.current = analytics;

  const hasInitializedRef = useRef(false);

  useEffect(() => {
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    let savedData: WizardData = {};
    let savedStep = 1;

    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.data) savedData = parsed.data;
        if (parsed?.step && parsed.step >= 1 && parsed.step <= 4) {
          savedStep = parsed.step;
        }
      }
    } catch {
      }

    const queryTopic = searchParams?.get('topic') || searchParams?.get('domain');
    const queryCity = searchParams?.get('city');
    const queryMode = searchParams?.get('mode') || searchParams?.get('delivery');
    const queryCohort = searchParams?.get('cohort') || searchParams?.get('size');
    const queryBudget = searchParams?.get('budget');
    const queryLanguage = searchParams?.get('instruction_lang') || searchParams?.get('lang');

    const prefilledData: WizardData = { ...savedData };

    if (queryTopic) {
      const q = queryTopic.toLowerCase();
      if (q.includes('lead') || q.includes('exec') || q.includes('manage')) {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'soft-skills', 'leadership-management']));
        prefilledData.selectedDomains = { categories: ['soft-skills'], subDomains: ['leadership-management'] };
      } else if (q.includes('sale') || q.includes('negotiat') || q.includes('commercial')) {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'soft-skills', 'sales-customer-service']));
        prefilledData.selectedDomains = { categories: ['soft-skills'], subDomains: ['sales-customer-service'] };
      } else if (q.includes('ai') || q.includes('data') || q.includes('tech') || q.includes('digital')) {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'hard-skills', 'technology-digital']));
        prefilledData.selectedDomains = { categories: ['hard-skills'], subDomains: ['technology-digital'] };
      } else if (q.includes('qhse') || q.includes('safety') || q.includes('iso') || q.includes('risk') || q.includes('compliance') || q.includes('governance')) {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'qhse', 'occupational-safety']));
        prefilledData.selectedDomains = { categories: ['qhse'], subDomains: ['occupational-safety'] };
      } else if (q.includes('pmp') || q.includes('agile') || q.includes('project') || q.includes('scrum')) {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'hard-skills', 'business-management']));
        prefilledData.selectedDomains = { categories: ['hard-skills'], subDomains: ['business-management'] };
      } else if (q.includes('innovat') || q.includes('design think') || q.includes('teamwork')) {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'collaborative-innovative', 'design-thinking-creativity']));
        prefilledData.selectedDomains = { categories: ['collaborative-innovative'], subDomains: ['design-thinking-creativity'] };
      } else {
        prefilledData.domains = Array.from(new Set([...(prefilledData.domains || []), 'other']));
        prefilledData.otherDomainText = queryTopic;
      }
    }

    if (queryCity) {
      const matchedCity = GCC_CITIES.find(
        (c) => c.toLowerCase() === queryCity.toLowerCase() || c.toLowerCase().includes(queryCity.toLowerCase())
      );
      if (matchedCity) prefilledData.city = matchedCity;
    }

    if (queryMode) {
      const m = queryMode.toLowerCase();
      if (m.includes('person') || m.includes('onsite')) prefilledData.deliveryMode = 'in_person';
      else if (m.includes('virtual') || m.includes('online')) prefilledData.deliveryMode = 'virtual';
      else if (m.includes('hybrid') || m.includes('blend')) prefilledData.deliveryMode = 'hybrid';
    }

    if (queryCohort) {
      const c = queryCohort.toLowerCase();
      if (c.includes('1') || c.includes('exec')) prefilledData.cohortSize = '1_5_execs';
      else if (c.includes('6') || c.includes('team')) prefilledData.cohortSize = '6_20_team';
      else if (c.includes('21') || c.includes('dept')) prefilledData.cohortSize = '21_50_dept';
      else if (c.includes('50') || c.includes('enterprise')) prefilledData.cohortSize = '50_plus_enterprise';
    }

    if (queryBudget) {
      const b = queryBudget.toLowerCase();
      if (b.includes('10k_25k') || b.includes('20')) prefilledData.budgetBand = '10k_25k';
      else if (b.includes('25k_50k') || b.includes('30') || b.includes('40')) prefilledData.budgetBand = '25k_50k';
      else if (b.includes('50k') || b.includes('100')) prefilledData.budgetBand = '50k_plus';
      else if (b.includes('under') || b.includes('10')) prefilledData.budgetBand = 'under_10k';
      else if (b.includes('guide') || b.includes('pending')) prefilledData.budgetBand = 'pending_guidance';
    }

    if (queryLanguage) {
      const l = queryLanguage.toLowerCase();
      if (l === 'ar' || l.includes('arabic')) prefilledData.language = 'arabic';
      else if (l === 'en' || l.includes('english')) prefilledData.language = 'english';
      else if (l.includes('bi')) prefilledData.language = 'bilingual';
    }

    setFormData(prefilledData);
    setCurrentStep(savedStep);
    setHydrated(true);

    // Sync telemetry state
    analyticsRef.current.syncState(savedStep, prefilledData);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistSession = (step: number, data: WizardData) => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          step,
          data,
          updatedAt: Date.now(),
        })
      );
    } catch {
      }
  };

  const handleAdvance = async (stepValues: object, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setSubmissionError(null);
    const updatedData: WizardData = { ...formData, ...stepValues };
    setFormData(updatedData);

    const stepNames = ['Training Scope', 'Delivery & Region', 'Cohort & Budget', 'Enterprise Verification'];
    const stepName = stepNames[currentStep - 1] || `Step ${currentStep}`;
    analytics.trackStepCompleted(currentStep, stepName, updatedData);
    trackPontLookEvent({
      action: 'intake_step_completed',
      locale: initialLang,
      role: 'company',
      step_number: currentStep,
      step_name: stepName,
    });

    if (currentStep < 4) {
      const next = currentStep + 1;
      setCurrentStep(next);
      persistSession(next, updatedData);
      analytics.syncState(next, updatedData);

        if (typeof window !== 'undefined') {
        const wizardContainer = document.getElementById('company-intake-form');
        if (wizardContainer) {
          wizardContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
        await handleIntakeSubmission(updatedData);
    }
  };

  const handleBack = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setSubmissionError(null);
    const prev = Math.max(1, currentStep - 1);
    analytics.trackStepBack(currentStep, prev);
    setCurrentStep(prev);
    persistSession(prev, formData);
    analytics.syncState(prev, formData);
    if (typeof window !== 'undefined') {
      document.getElementById('company-intake-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleIntakeSubmission = async (finalData: WizardData) => {
    setIsSubmitting(true);
    setSubmissionError(null);

    const domainNames = formatSelectedDomains(finalData.selectedDomains || finalData.domains, lang);

    const deliveryModeName =
      DELIVERY_MODES.find((m) => m.id === finalData.deliveryMode)?.title || finalData.deliveryMode || 'N/A';

    const cohortLabel =
      COHORT_SIZES.find((c) => c.id === finalData.cohortSize)?.label || finalData.cohortSize || 'N/A';

    const timelineLabel =
      TIMELINES.find((t) => t.id === finalData.timeline)?.label || finalData.timeline || 'N/A';

    const budgetLabel =
      BUDGET_BANDS.find((b) => b.id === finalData.budgetBand)?.label || finalData.budgetBand || 'N/A';

    const fullPhoneNumber = `${finalData.phoneCountryCode || ''} ${finalData.phoneNumber || ''}`.trim() || 'N/A';

    const formattedMessage = [
      `Training Scope: ${domainNames}`,
      `Delivery Mode: ${deliveryModeName} ${finalData.city ? `(${finalData.city})` : ''}`,
      `Preferred Language: ${finalData.language || 'bilingual'}`,
      `Customization: ${finalData.customization === 'tailored' ? 'Tailored Cohort' : 'Standard Courseware'}`,
      `Cohort Size: ${cohortLabel}`,
      `Timeline: ${timelineLabel}`,
      `Budget Tier: ${budgetLabel}`,
      finalData.additionalContext ? `Additional Context: ${finalData.additionalContext}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const web3formsPayload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '8b61988b-d8e3-414b-a843-5ea273292bb5',
      from_name: 'PontLook Lead Engine',
      subject: `New Lead Request from PontLook: Enterprise Training Intake (${finalData.organizationName || finalData.fullName || 'Enterprise Lead'})`,
      form_type: 'B2B Enterprise Training Intake',
      name: finalData.fullName || 'N/A',
      full_name: finalData.fullName || 'N/A',
      email: finalData.workEmail || 'N/A',
      business_email: finalData.workEmail || 'N/A',
      _replyto: finalData.workEmail || undefined,
      company_name: finalData.organizationName || 'N/A',
      organization: finalData.organizationName || 'N/A',
      website: (finalData as any).website || 'N/A',
      job_title: finalData.jobTitle || 'N/A',
      country: finalData.country || 'N/A',
      phone: fullPhoneNumber,
      phone_number: fullPhoneNumber,
      training_domains: domainNames,
      specialties: domainNames,
      delivery_mode: deliveryModeName,
      city: finalData.city || 'N/A',
      language: finalData.language || 'bilingual',
      customization: finalData.customization || 'tailored',
      cohort_size: cohortLabel,
      headcount_tier: cohortLabel,
      headcount: cohortLabel,
      timeline: timelineLabel,
      budget: budgetLabel,
      budget_tier: budgetLabel,
      challenges: formattedMessage,
      challenge_notes: formattedMessage,
      description: formattedMessage,
      message: formattedMessage,
      _gotcha: finalData._gotcha || '',
      submitted_at: new Date().toISOString(),
    };

    try {
      // Direct browser dispatch to Web3Forms (guarantees instant email to PontLook admin)
      const result = await submitWeb3Form(web3formsPayload);

      if (result.success) {
        try {
          sessionStorage.removeItem(STORAGE_KEY);
        } catch {
          // non-blocking
        }
        analytics.trackFormSubmitted(finalData);
        markLeadCaptured();
        trackLeadSuccess({
          form_name: 'company_intake',
          form_id: 'company-intake-form',
          lead_type: 'training_request',
          lead_source: 'website_company_intake',
          locale: initialLang,
          market: inferMarket(finalData.country || initialLang),
          funnel_side: 'side_a_buyer',
          service_name: domainNames && domainNames !== 'N/A' ? domainNames : undefined,
          dedupe_key: `company:${initialLang}:${Date.now()}`,
        });
        setIsSubmitted(true);
        if (finalData.workEmail) {
          identifyPontLookLead({
            email: finalData.workEmail,
            role: 'company',
            locale: initialLang,
            market: finalData.country,
            companyName: finalData.organizationName,
          });
        }
        trackPontLookEvent({
          action: 'company_request_submitted',
          locale: initialLang,
          market: finalData.country,
          training_domain: domainNames && domainNames !== 'N/A' ? domainNames : undefined,
          cohort_size_band: finalData.cohortSize || undefined,
        });
      } else {
        const errMessage = result.message || 'Submission failed. Please verify your details and try again.';
        console.error('Submission failed:', errMessage);
        setSubmissionError(errMessage);
      }
    } catch (err) {
      console.error('Submission network error:', err);
      // Fallback: retry Web3Forms directly
      try {
        const retryResult = await submitWeb3Form(web3formsPayload);
        if (retryResult.success) {
          sessionStorage.removeItem(STORAGE_KEY);
          markLeadCaptured();
          trackLeadSuccess({
            form_name: 'company_intake',
            form_id: 'company-intake-form',
            lead_type: 'training_request',
            lead_source: 'website_company_intake',
            locale: initialLang,
            market: inferMarket(finalData.country || initialLang),
            funnel_side: 'side_a_buyer',
            dedupe_key: `company_retry:${initialLang}:${Date.now()}`,
          });
          setIsSubmitted(true);
          if (finalData.workEmail) {
            identifyPontLookLead({
              email: finalData.workEmail,
              role: 'company',
              locale: initialLang,
              market: finalData.country,
              companyName: finalData.organizationName,
            });
          }
          trackPontLookEvent({
            action: 'company_request_submitted',
            locale: initialLang,
            market: finalData.country,
            training_domain: domainNames && domainNames !== 'N/A' ? domainNames : undefined,
            cohort_size_band: finalData.cohortSize || undefined,
          });
          return;
        }
      } catch {
        // ignore
      }
      const netErrorMsg = 'Network error. Please check your connection and try again.';
      setSubmissionError(netErrorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="w-full space-y-4">
        <div className={`${formCard} p-5 sm:p-6`}>
          <div className="flex animate-pulse flex-col space-y-3">
            <div className="h-4 w-40 rounded-full bg-neutral-200" />
            <div className="h-5 w-64 rounded-full bg-neutral-100" />
          </div>
        </div>
        <div className={`${formCard} p-6 sm:p-10`}>
          <div className="flex animate-pulse flex-col space-y-4">
            <div className="h-6 w-48 rounded-full bg-neutral-200" />
            <div className="h-4 w-72 rounded-full bg-neutral-100" />
            <div className="mt-4 h-40 w-full rounded-2xl bg-neutral-100" />
          </div>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div id="company-intake-form" className={`w-full ${className}`} dir={dict.dir}>
        <Step5Confirmation data={formData} lang={lang} dict={dict} />
      </div>
    );
  }

  return (
    <div
      id="company-intake-form"
      className={`w-full space-y-4 sm:space-y-5 ${className}`}
      dir={dict.dir}
    >
      <div className={`${formCard} p-4 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF5C00] font-sans text-xs font-bold text-white">
              {currentStep}
            </span>
            <span className="shrink-0 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#C2410C]">
              {dict.scaffolding.stepOf
                .replace('{current}', String(currentStep))
                .replace('{total}', '4')}
            </span>
            <span className="truncate font-heading text-sm font-semibold text-[#0B0B0C]">
              {lang === 'ar'
                ? STEP_TITLES[currentStep - 1]?.titleAr
                : STEP_TITLES[currentStep - 1]?.titleEn}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-neutral-600">
              <Clock size={13} className="shrink-0 text-neutral-400" />
              <span>{dict.scaffolding.estimatedTime}</span>
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-sans text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 sm:inline-flex">
              <ShieldCheck size={12} />
              <span>{dict.scaffolding.autoSaving}</span>
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {STEP_TITLES.map((def) => {
            const isCompleted = def.step < currentStep;
            const isCurrent = def.step === currentStep;

            return (
              <div key={def.step} className="space-y-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted || isCurrent ? 'bg-[#FF5C00]' : 'bg-transparent'
                    }`}
                    style={{ width: isCompleted || isCurrent ? '100%' : '0%' }}
                  />
                </div>
                <span
                  className={`hidden font-sans text-[11px] font-semibold sm:block ${
                    isCurrent
                      ? 'text-[#0B0B0C]'
                      : isCompleted
                        ? 'text-neutral-600'
                        : 'text-neutral-400'
                  }`}
                >
                  {lang === 'ar' ? def.titleAr : def.titleEn}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`${formCard} p-4 sm:p-8 md:p-10`}>
        {submissionError && (
          <div
            className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 font-sans text-sm font-medium text-rose-700"
            role="alert"
          >
            {submissionError}
          </div>
        )}

        <AnimatePresence mode="wait">
          <m.div
            key={currentStep}
            initial={{ opacity: 0, x: isRtl ? -16 : 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 16 : -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {currentStep === 1 && (
              <Step1Domain
                data={formData}
                lang={lang}
                dict={dict}
                onNext={handleAdvance}
                isSubmitting={isSubmitting}
              />
            )}
            {currentStep === 2 && (
              <Step2Delivery
                data={formData}
                lang={lang}
                dict={dict}
                onNext={handleAdvance}
                onBack={handleBack}
                isSubmitting={isSubmitting}
              />
            )}
            {currentStep === 3 && (
              <Step3CohortBudget
                data={formData}
                lang={lang}
                dict={dict}
                onNext={handleAdvance}
                onBack={handleBack}
                isSubmitting={isSubmitting}
              />
            )}
            {currentStep === 4 && (
              <Step4Contact
                data={formData}
                lang={lang}
                dict={dict}
                onNext={handleAdvance}
                onBack={handleBack}
                isSubmitting={isSubmitting}
              />
            )}
          </m.div>
        </AnimatePresence>
      </div>

      <TrustBadges isAr={lang === 'ar'} />
    </div>
  );
}

export default MultiStepFunnel;
