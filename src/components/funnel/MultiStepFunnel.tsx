'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion as m } from 'framer-motion';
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
import { TRAINING_CATEGORIES, formatSelectedDomains } from '@/components/wizard/trainingDomains';
import { useFunnelAnalytics } from '@/hooks/useFunnelAnalytics';
import {
  identifyPontLookLead,
  inferMarket,
  markLeadCaptured,
  trackLeadSuccess,
  trackPontLookEvent,
} from '@/lib/analytics';
import { getFunnelDictionary, type FunnelLocale } from '@/lib/i18n';
import { submitIntake } from '@/actions/submitIntake';
import IntakeProgress from '@/components/funnel/IntakeProgress';
import TrustBadges from './TrustBadges';
import { formCard, intakePanel, intakeShell } from '@/components/funnel/formStyles';

const STEP_TITLES = [
  { step: 1, key: 'step1Short', titleEn: 'Training topic', titleAr: 'المجال' },
  { step: 2, key: 'step2Short', titleEn: 'Delivery', titleAr: 'أسلوب التنفيذ' },
  { step: 3, key: 'step3Short', titleEn: 'Group & budget', titleAr: 'المجموعة والميزانية' },
  { step: 4, key: 'step4Short', titleEn: 'Contact', titleAr: 'التواصل' },
];

export interface MultiStepFunnelProps {
  initialLang?: string;
  className?: string;
}

export function MultiStepFunnel({ initialLang = 'en', className = '' }: MultiStepFunnelProps) {
  const searchParams = useSearchParams();
  const lang = (initialLang.startsWith('ar') ? 'ar' : 'en') as FunnelLocale;
  const dict = useMemo(() => getFunnelDictionary(lang), [lang]);
  const isRtl = dict.dir === 'rtl';

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<WizardData>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [drafts, setDrafts] = useState<Record<number, WizardData>>({});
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
    } catch {}

    const queryTopic = searchParams?.get('topic') || searchParams?.get('domain');
    const queryCity = searchParams?.get('city');
    const queryMode = searchParams?.get('mode') || searchParams?.get('delivery');
    const queryCohort = searchParams?.get('cohort') || searchParams?.get('size');
    const queryBudget = searchParams?.get('budget');
    const queryLanguage = searchParams?.get('instruction_lang') || searchParams?.get('lang');

    const prefilledData: WizardData = { ...savedData };

    // A landing-page brief carries stable wizard IDs, independent of the UI language.
    const briefTopic = searchParams?.get('specialty');
    const briefCategory = TRAINING_CATEGORIES.find((category) =>
      category.subDomains.some((sub) => sub.id === briefTopic)
    );
    if (briefCategory && briefTopic) {
      prefilledData.domains = [briefCategory.id, briefTopic];
      prefilledData.selectedDomains = { categories: [briefCategory.id], subDomains: [briefTopic] };
      prefilledData.otherDomainText = '';
      savedStep = 1;
    } else if (queryTopic) {
      const q = queryTopic.toLowerCase();
      if (q.includes('lead') || q.includes('exec') || q.includes('manage')) {
        prefilledData.domains = Array.from(
          new Set([...(prefilledData.domains || []), 'soft-skills', 'leadership-management'])
        );
        prefilledData.selectedDomains = { categories: ['soft-skills'], subDomains: ['leadership-management'] };
      } else if (q.includes('sale') || q.includes('negotiat') || q.includes('commercial')) {
        prefilledData.domains = Array.from(
          new Set([...(prefilledData.domains || []), 'soft-skills', 'sales-customer-service'])
        );
        prefilledData.selectedDomains = { categories: ['soft-skills'], subDomains: ['sales-customer-service'] };
      } else if (q.includes('ai') || q.includes('data') || q.includes('tech') || q.includes('digital')) {
        prefilledData.domains = Array.from(
          new Set([...(prefilledData.domains || []), 'hard-skills', 'technology-digital'])
        );
        prefilledData.selectedDomains = { categories: ['hard-skills'], subDomains: ['technology-digital'] };
      } else if (
        q.includes('qhse') ||
        q.includes('safety') ||
        q.includes('iso') ||
        q.includes('risk') ||
        q.includes('compliance') ||
        q.includes('governance')
      ) {
        prefilledData.domains = Array.from(
          new Set([...(prefilledData.domains || []), 'qhse', 'occupational-safety'])
        );
        prefilledData.selectedDomains = { categories: ['qhse'], subDomains: ['occupational-safety'] };
      } else if (q.includes('pmp') || q.includes('agile') || q.includes('project') || q.includes('scrum')) {
        prefilledData.domains = Array.from(
          new Set([...(prefilledData.domains || []), 'hard-skills', 'business-management'])
        );
        prefilledData.selectedDomains = { categories: ['hard-skills'], subDomains: ['business-management'] };
      } else if (q.includes('innovat') || q.includes('design think') || q.includes('teamwork')) {
        prefilledData.domains = Array.from(
          new Set([...(prefilledData.domains || []), 'collaborative-innovative', 'design-thinking-creativity'])
        );
        prefilledData.selectedDomains = {
          categories: ['collaborative-innovative'],
          subDomains: ['design-thinking-creativity'],
        };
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
      const exactSize = COHORT_SIZES.find((size) => size.id === c);
      if (exactSize) prefilledData.cohortSize = exactSize.id;
      else if (c.includes('1') || c.includes('exec')) prefilledData.cohortSize = '1_5_execs';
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

    if (searchParams?.get('brief') === '1') savedStep = 1;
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
    } catch {}
  };

  const handleAdvance = async (
    stepValues: object,
    e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent
  ) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setSubmissionError(null);
    const updatedData: WizardData = { ...formData, ...stepValues };
    setFormData(updatedData);
    setDrafts((previous) => {
      const next = { ...previous };
      delete next[currentStep];
      return next;
    });

    const stepNames = ['Training Scope', 'Delivery & Region', 'Cohort & Budget', 'Contact Details'];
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

  const handleBack = (e?: React.MouseEvent, draft?: WizardData) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setSubmissionError(null);
    const prev = Math.max(1, currentStep - 1);
    analytics.trackStepBack(currentStep, prev);
    setCurrentStep(prev);
    // Keep unfinished answers in memory when navigating back.
    if (draft) setDrafts((previous) => ({ ...previous, [currentStep]: draft }));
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

    const timelineLabel = TIMELINES.find((t) => t.id === finalData.timeline)?.label || finalData.timeline || 'N/A';

    const budgetLabel =
      BUDGET_BANDS.find((b) => b.id === finalData.budgetBand)?.label || finalData.budgetBand || 'N/A';

    const fullPhoneNumber = `${finalData.phoneCountryCode || ''} ${finalData.phoneNumber || ''}`.trim() || 'N/A';

    const hostCity = finalData.deliveryMode === 'virtual' ? undefined : finalData.city;
    const formattedMessage = [
      `Training Scope: ${domainNames}`,
      `Delivery Mode: ${deliveryModeName} ${hostCity ? `(${hostCity})` : ''}`,
      `Preferred Language: ${finalData.language || 'bilingual'}`,
      `Customization: ${finalData.customization === 'tailored' ? 'Tailored Cohort' : 'Standard Courseware'}`,
      `Cohort Size: ${cohortLabel}`,
      `Timeline: ${timelineLabel}`,
      `Budget Tier: ${budgetLabel}`,
      finalData.additionalContext ? `Additional Context: ${finalData.additionalContext}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const intakePayload = {
      form_type: 'Corporate Training Request',
      full_name: finalData.fullName || 'N/A',
      email: finalData.workEmail || 'N/A',
      company_name: finalData.organizationName || 'N/A',
      website: finalData.website || 'N/A',
      job_title: finalData.jobTitle || 'N/A',
      country: finalData.country || 'N/A',
      phone: fullPhoneNumber,
      specialties: domainNames,
      delivery_mode: deliveryModeName,
      city: hostCity || 'N/A',
      language: finalData.language || 'bilingual',
      customization: finalData.customization || 'tailored',
      cohort_size: cohortLabel,
      timeline: timelineLabel,
      budget: budgetLabel,
      message: formattedMessage,
      _gotcha: finalData._gotcha || '',
    };

    try {
      const result = await submitIntake(intakePayload);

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
        setSubmissionError(
          isRtl
            ? 'تعذر إرسال الطلب. يرجى التحقق من البيانات والمحاولة مرة أخرى.'
            : 'Submission failed. Please verify your details and try again.'
        );
      }
    } catch {
      setSubmissionError(
        isRtl
          ? 'تعذر الاتصال. تحقق من اتصالك وحاول مرة أخرى.'
          : 'Network error. Please check your connection and try again.'
      );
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
    <div className={`w-full space-y-5 ${className}`} dir={dict.dir}>
      <div id="company-intake-form" className={intakeShell}>
        <IntakeProgress
          step={currentStep}
          labels={STEP_TITLES.map((meta) => (isRtl ? meta.titleAr : meta.titleEn))}
          isAr={isRtl}
          note={isRtl ? 'مجاني للشركات' : 'Free for companies'}
        />

        <div className={intakePanel}>
          <AnimatePresence mode="wait">
            <m.div
              key={currentStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
            >
              {currentStep === 1 && (
                <Step1Domain
                  data={{ ...formData, ...drafts[currentStep] }}
                  lang={lang}
                  dict={dict}
                  onNext={handleAdvance}
                  isSubmitting={isSubmitting}
                />
              )}
              {currentStep === 2 && (
                <Step2Delivery
                  data={{ ...formData, ...drafts[currentStep] }}
                  lang={lang}
                  dict={dict}
                  onNext={handleAdvance}
                  onBack={handleBack}
                  isSubmitting={isSubmitting}
                />
              )}
              {currentStep === 3 && (
                <Step3CohortBudget
                  data={{ ...formData, ...drafts[currentStep] }}
                  lang={lang}
                  dict={dict}
                  onNext={handleAdvance}
                  onBack={handleBack}
                  isSubmitting={isSubmitting}
                />
              )}
              {currentStep === 4 && (
                <Step4Contact
                  data={{ ...formData, ...drafts[currentStep] }}
                  lang={lang}
                  dict={dict}
                  onNext={handleAdvance}
                  onBack={handleBack}
                  submissionError={submissionError}
                  isSubmitting={isSubmitting}
                />
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      <TrustBadges isAr={lang === 'ar'} />
    </div>
  );
}

export default MultiStepFunnel;
