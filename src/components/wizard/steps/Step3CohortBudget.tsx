'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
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
import { FieldGroup, Question, Options } from '@/components/funnel/IntakeControls';
import { fieldLabel, inputNormal } from '@/components/funnel/formStyles';

type Step3Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onNext: (values: Step3Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent, draft?: WizardData) => void;
  isSubmitting?: boolean;
};

export default function Step3CohortBudget({ data, lang, dict, onNext, onBack, isSubmitting }: Step3Props) {
  const t = (en: string, ar: string) => (lang === 'ar' ? ar : en);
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
    getValues,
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
      className="space-y-7"
    >
      <Question
        title={t('Plan your training', 'خطط لبرنامجكم التدريبي')}
        hint={t(
          'Estimates are fine. We’ll use them to find providers who fit your plans.',
          'يكفي تقديم تقديرات أولية لنساعدكم في اختيار مزود مناسب.'
        )}
      />
      <FieldGroup
        title={t('Group size', 'حجم المجموعة')}
        note={t('How many people will attend?', 'كم عدد المتدربين؟')}
        error={errors.cohortSize?.message}
      >
        <Options
          items={COHORT_SIZES.map((o) => ({ id: o.id, label: t(o.label, o.labelAr) }))}
          value={selectedCohort}
          onSelect={(id) => setValue('cohortSize', id, { shouldValidate: true })}
        />
      </FieldGroup>
      <FieldGroup
        title={t('Start date', 'تاريخ البدء')}
        note={t('When would you like to start?', 'متى ترغبون بالبدء؟')}
        error={errors.timeline?.message}
      >
        <Options
          items={TIMELINES.map((o) => ({ id: o.id, label: t(o.label, o.labelAr) }))}
          value={selectedTimeline}
          onSelect={(id) => setValue('timeline', id, { shouldValidate: true })}
        />
      </FieldGroup>
      <FieldGroup
        title={t('Budget (USD)', 'الميزانية بالدولار')}
        note={t('Estimated total for the group.', 'التكلفة التقديرية للمجموعة كاملة.')}
        error={errors.budgetBand?.message}
      >
        <Options
          items={BUDGET_BANDS.map((o) => ({ id: o.id, label: t(o.label, o.labelAr) }))}
          value={selectedBudget}
          onSelect={(id) => setValue('budgetBand', id, { shouldValidate: true })}
        />
      </FieldGroup>
      <FieldGroup title={t('Training goals', 'أهداف التدريب')} note={dict.step3.kpiOptional}>
        <label className={fieldLabel}>
          {t(
            'What should your team be able to do after training?',
            'ما المهارات التي تريدون أن يتقنها الفريق بعد التدريب؟'
          )}
          <textarea
            id="additionalContext"
            rows={3}
            placeholder={dict.step3.kpiPlaceholder}
            className={`${inputNormal} mt-2 resize-y font-normal`}
            {...register('additionalContext')}
          />
        </label>
      </FieldGroup>
      <StepNavigation
        onBack={(e) => onBack(e, getValues())}
        nextLabel={dict.step3.ctaNext}
        backLabel={dict.step3.ctaBack}
        submittingLabel={dict.step4.submitting}
        trustMessage={dict.step3.trustNote}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
