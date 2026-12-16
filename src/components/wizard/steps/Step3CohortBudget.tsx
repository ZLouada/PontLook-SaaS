'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import {
  Calendar,
  CircleDollarSign,
  HelpCircle,
  Check,
  Clock,
} from '@/components/icons';
import {
  COHORT_SIZES,
  TIMELINES,
  BUDGET_BANDS,
  step3CohortBudgetSchema,
  type Step3Data,
  type WizardData,
} from '../schemas';
import { StepNavigation } from '../fields';
import type { FunnelDictionary, FunnelLocale } from '@/lib/i18n';
import { eyebrowClass, choiceCard, checkBubble, inputNormal, fieldLabel } from '@/components/funnel/formStyles';

type Step3Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onNext: (values: Step3Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent) => void;
  isSubmitting?: boolean;
};

export default function Step3CohortBudget({ data, lang, dict, onNext, onBack, isSubmitting }: Step3Props) {
  const isAr = lang === 'ar';
  const initialCohort =
    data.cohortSize ||
    (data.employeesToTrain
      ? Number(data.employeesToTrain) <= 5
        ? '1_5_execs'
        : Number(data.employeesToTrain) <= 20
          ? '6_20_team'
          : Number(data.employeesToTrain) <= 50
            ? '21_50_dept'
            : '50_plus_enterprise'
      : '6_20_team');

  const initialTimeline = data.timeline || 'within_30_days';

  const initialBudget =
    data.budgetBand ||
    (data.budgetRange?.includes('Under $10,000')
      ? 'under_10k'
      : data.budgetRange?.includes('$10,000 to $25,000')
        ? '10k_25k'
        : data.budgetRange?.includes('$25,000 to $50,000')
          ? '25k_50k'
          : data.budgetRange?.includes('$50,000') || data.budgetRange?.includes('$100,000+')
            ? '50k_plus'
            : '10k_25k');

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<Step3Data>({
    resolver: zodResolver(step3CohortBudgetSchema),
    defaultValues: {
      cohortSize: initialCohort,
      timeline: initialTimeline,
      budgetBand: initialBudget,
      additionalContext: data.additionalContext || data.biggestChallenge || '',
    },
  });

  const selectedCohort = watch('cohortSize');
  const selectedTimeline = watch('timeline');
  const selectedBudget = watch('budgetBand');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleSubmit((values) => onNext(values, e))(e);
      }}
      noValidate
      className="space-y-8"
    >
      <div>
        <span className={eyebrowClass}>
          {isAr ? 'الخطوة 3 · المجموعة والجدول الزمني' : 'Step 3 · Cohort & timeline'}
        </span>
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="font-heading text-xl font-bold tracking-tight text-[#0B0B0C] sm:text-2xl">
            {dict.step3.cohortTitle}
          </h2>
          <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-600">
            {dict.step3.cohortSubtitle}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COHORT_SIZES.map((size) => {
            const isSelected = selectedCohort === size.id;
            const label = isAr ? (size as any).labelAr || size.label : size.label;
            const sublabel = isAr ? (size as any).sublabelAr || size.sublabel : size.sublabel;
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => setValue('cohortSize', size.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={choiceCard(isSelected, 'flex flex-col justify-between')}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-[#0B0B0C]">
                      {label}
                    </span>
                    <span className={checkBubble(isSelected)}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-neutral-500">
                    {sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {errors.cohortSize && (
          <p className="font-sans text-xs font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار حجم المجموعة التدريبية.' : errors.cohortSize.message}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <div>
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-[#FF5C00]" />
            <h3 className="font-heading text-lg font-semibold tracking-tight text-[#0B0B0C]">
              {dict.step3.timelineTitle}
            </h3>
          </div>
          <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-600">
            {dict.step3.timelineSubtitle}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINES.map((t) => {
            const isSelected = selectedTimeline === t.id;
            const isUrgent = t.id === 'immediate';
            const label = isAr ? (t as any).labelAr || t.label : t.label;
            const priority = isAr ? (t as any).priorityAr || t.priority : t.priority;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setValue('timeline', t.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={choiceCard(isSelected, 'flex flex-col justify-between')}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-[#0B0B0C]">
                      {label}
                    </span>
                    {isUrgent ? (
                      <Clock size={15} className="shrink-0 text-[#FF5C00]" />
                    ) : (
                      <span className={checkBubble(isSelected)}>
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <span className="mt-1.5 block font-sans text-xs font-medium text-neutral-500">
                    {priority}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        {errors.timeline && (
          <p className="font-sans text-xs font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار الأفق الزمني لبدء التدريب.' : errors.timeline.message}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <div>
          <div className="flex items-center gap-2">
            <CircleDollarSign size={18} className="text-[#FF5C00]" />
            <h3 className="font-heading text-lg font-semibold tracking-tight text-[#0B0B0C]">
              {dict.step3.budgetTitle}
            </h3>
          </div>
          <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-600">
            {dict.step3.budgetSubtitle}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BUDGET_BANDS.map((band) => {
            const isSelected = selectedBudget === band.id;
            const isGuidance = band.id === 'pending_guidance';
            const label = isAr ? (band as any).labelAr || band.label : band.label;
            const sublabel = isAr ? (band as any).sublabelAr || band.sublabel : band.sublabel;

            return (
              <button
                key={band.id}
                type="button"
                onClick={() => setValue('budgetBand', band.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={choiceCard(isSelected, `flex flex-col justify-between ${isGuidance ? 'sm:col-span-2 lg:col-span-3' : ''}`)}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-sans text-sm font-semibold text-[#0B0B0C]">
                      {isGuidance && <HelpCircle size={15} className="shrink-0 text-[#FF5C00]" />}
                      <span>{label}</span>
                    </div>
                    <span className={checkBubble(isSelected)}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                  </div>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-neutral-500">
                    {sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {errors.budgetBand && (
          <p className="font-sans text-xs font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار فئة الميزانية أو طلب الإرشاد.' : errors.budgetBand.message}
          </p>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label htmlFor="additionalContext" className={fieldLabel}>
            {dict.step3.kpiLabel}
          </label>
          <span className="font-sans text-xs font-medium text-neutral-400">{dict.step3.kpiOptional}</span>
        </div>
        <textarea
          id="additionalContext"
          rows={3}
          placeholder={dict.step3.kpiPlaceholder}
          className={`${inputNormal} resize-y`}
          {...register('additionalContext')}
        />
      </section>

      <StepNavigation
        onBack={onBack}
        nextLabel={dict.step3.ctaNext}
        backLabel={dict.step3.ctaBack}
        submittingLabel={dict.step4.submitting}
        trustMessage={dict.step3.trustNote}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
