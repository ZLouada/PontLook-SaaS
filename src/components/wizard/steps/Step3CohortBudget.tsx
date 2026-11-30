'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Users,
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
import Signal from '@/components/shared/Signal';

type Step3Props = {
  data: WizardData;
  onNext: (values: Step3Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent) => void;
  isSubmitting?: boolean;
};

export default function Step3CohortBudget({ data, onNext, onBack, isSubmitting }: Step3Props) {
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
      <section className="space-y-3">
        <div>
          <div className="flex items-center gap-2.5">
            <Signal />
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white">
              Target Cohort Size
            </h2>
          </div>
          <p className="mt-1 font-sans text-sm sm:text-base text-neutral-400 leading-relaxed">
            How many participants or leaders will be trained in this intake cycle?
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COHORT_SIZES.map((size) => {
            const isSelected = selectedCohort === size.id;
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => setValue('cohortSize', size.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={`relative flex flex-col justify-between rounded-2xl border p-4 text-start transition-all duration-200 active:scale-[0.98] touch-manipulation focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                  isSelected
                    ? 'border border-white/40 bg-white/[0.04] shadow-sm ring-1 ring-white/20'
                    : 'border border-[#26282D] bg-[#0F1013] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {size.label}
                    </span>
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-white bg-white text-black'
                          : 'border-[#26282D] bg-[#16171B]'
                      }`}
                    >
                      {isSelected && <Check size={10} strokeWidth={3} />}
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-neutral-400">
                    {size.sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {errors.cohortSize && (
          <p className="text-xs font-medium text-red-600" role="alert">
            {errors.cohortSize.message}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <div>
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-white" />
            <h3 className="font-heading text-base font-semibold text-white">
              Target Start Horizon
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-neutral-400">
            When do you expect instruction or onboarding to commence?
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINES.map((t) => {
            const isSelected = selectedTimeline === t.id;
            const isUrgent = t.id === 'immediate';

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setValue('timeline', t.id as any, { shouldValidate: true })}
                className={`relative flex flex-col justify-between rounded-xl border p-4 text-start transition-all active:scale-[0.98] touch-manipulation ${
                  isSelected
                    ? 'border border-white/40 bg-white/[0.04] shadow-sm ring-1 ring-white/20'
                    : 'border border-[#26282D] bg-[#0F1013] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {t.label}
                    </span>
                    {isUrgent && (
                      <Clock size={14} className="text-amber-500" />
                    )}
                  </div>
                  <span className="mt-1 text-[11px] font-medium text-neutral-400">
                    {t.priority}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        {errors.timeline && (
          <p className="text-xs font-medium text-red-600" role="alert">
            {errors.timeline.message}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <div>
          <div className="flex items-center gap-2">
            <CircleDollarSign size={18} className="text-white" />
            <h3 className="font-heading text-base font-semibold text-white">
              Estimated Budget Allocation (USD)
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-neutral-400">
            Helps us shortlist providers within your approved procurement tier.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BUDGET_BANDS.map((band) => {
            const isSelected = selectedBudget === band.id;
            const isGuidance = band.id === 'pending_guidance';

            return (
              <button
                key={band.id}
                type="button"
                onClick={() => setValue('budgetBand', band.id as any, { shouldValidate: true })}
                className={`relative flex flex-col justify-between rounded-xl border p-4 text-start transition-all active:scale-[0.98] touch-manipulation ${
                  isGuidance ? 'sm:col-span-2 lg:col-span-3' : ''
                } ${
                  isSelected
                    ? 'border border-white/40 bg-white/[0.04] shadow-sm ring-1 ring-white/20'
                    : 'border border-[#26282D] bg-[#0F1013] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-semibold text-white">
                      {isGuidance && <HelpCircle size={15} className="text-white" />}
                      <span className="text-sm">{band.label}</span>
                    </div>
                    <div
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-white bg-white text-black'
                          : 'border-[#26282D] bg-[#16171B]'
                      }`}
                    >
                      {isSelected && <Check size={10} strokeWidth={3} />}
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-neutral-400">
                    {band.sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {errors.budgetBand && (
          <p className="text-xs font-medium text-red-600" role="alert">
            {errors.budgetBand.message}
          </p>
        )}
      </section>

      <section>
        <label
          htmlFor="additionalContext"
          className="mb-1.5 flex items-center justify-between text-sm font-semibold text-white"
        >
          <span>Specific Outcomes or KPIs to Target</span>
          <span className="text-xs font-normal text-neutral-500">Optional</span>
        </label>
        <textarea
          id="additionalContext"
          rows={3}
          placeholder="e.g., We need to reduce manager turnover by 20%, prepare directors for Vision 2030 initiatives, or align sales teams with enterprise bidding..."
          className="w-full rounded-xl border border-[#26282D] bg-[#16171B] px-4 py-3.5 sm:py-3 text-base sm:text-sm text-white placeholder:text-neutral-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
          {...register('additionalContext')}
        />
      </section>

      <StepNavigation
        onBack={onBack}
        nextLabel="Continue to Enterprise Verification"
        isSubmitting={isSubmitting}
        trustMessage="No obligation · Free for companies seeking training"
      />
    </form>
  );
}
