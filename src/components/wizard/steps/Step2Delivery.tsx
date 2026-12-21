'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import {
  DELIVERY_MODES,
  DELIVERY_LANGUAGES,
  CUSTOMIZATION_OPTIONS,
  GCC_CITIES,
  step2DeliverySchema,
  type Step2Data,
  type WizardData,
} from '../schemas';
import { StepNavigation } from '../fields';
import type { FunnelDictionary, FunnelLocale } from '@/lib/i18n';
import { FieldGroup, Question, Options } from '@/components/funnel/IntakeControls';
import { fieldLabel, inputNormal } from '@/components/funnel/formStyles';

const CITY_LABELS_AR: Record<string, string> = {
  Riyadh: 'الرياض',
  Dubai: 'دبي',
  'Abu Dhabi': 'أبوظبي',
  Doha: 'الدوحة',
  Jeddah: 'جدة',
  'Kuwait City': 'مدينة الكويت',
  Manama: 'المنامة',
  Muscat: 'مسقط',
  'Dammam / Khobar': 'الدمام / الخبر',
  'Other GCC Location': 'موقع خليجي آخر',
};

type Step2Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onNext: (values: Step2Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent, draft?: WizardData) => void;
  isSubmitting?: boolean;
};

export default function Step2Delivery({ data, lang, dict, onNext, onBack, isSubmitting }: Step2Props) {
  const t = (en: string, ar: string) => (lang === 'ar' ? ar : en);
  const isAr = lang === 'ar';
  const initialMode =
    data.deliveryMode ||
    (data.deliveryFormat?.toLowerCase().includes('in person') ||
    data.deliveryFormat?.toLowerCase().includes('in-person')
      ? 'in_person'
      : data.deliveryFormat?.toLowerCase().includes('virtual')
        ? 'virtual'
        : data.deliveryFormat?.toLowerCase().includes('hybrid')
          ? 'hybrid'
          : 'in_person');

  const initialLanguage =
    data.language === 'arabic' || data.language === 'english' || data.language === 'bilingual'
      ? data.language
      : 'bilingual';

  const initialCustomization = data.customization || 'tailored';

  const {
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2DeliverySchema),
    defaultValues: {
      deliveryMode: initialMode,
      city: data.city || 'Riyadh',
      language: initialLanguage,
      customization: initialCustomization,
    },
  });

  const selectedMode = watch('deliveryMode');
  const selectedCity = watch('city');
  const selectedLanguage = watch('language');
  const selectedCustomization = watch('customization');

  const requiresLocation = selectedMode === 'in_person' || selectedMode === 'hybrid';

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
        title={dict.step2.modeTitle}
        hint={t(
          'Choose a format, language and level of customization.',
          'حدد طريقة التدريب ولغته ومدى تخصيص المحتوى.'
        )}
      />
      <FieldGroup title={t('Format', 'طريقة التدريب')} error={errors.deliveryMode?.message}>
        <Options
          items={DELIVERY_MODES.map((m) => ({
            id: m.id,
            label: t(m.title, m.titleAr),
            hint: t(m.description, m.descriptionAr),
          }))}
          value={selectedMode}
          onSelect={(id) => setValue('deliveryMode', id, { shouldValidate: true })}
          columns={3}
        />
        {requiresLocation && (
          <label className={`${fieldLabel} mt-4`}>
            {t('Host city', 'مدينة التدريب')}
            <select
              id="city"
              className={`${inputNormal} mt-2 font-normal`}
              value={selectedCity}
              onChange={(e) => setValue('city', e.target.value, { shouldValidate: true })}
            >
              {GCC_CITIES.map((city) => (
                <option key={city} value={city}>
                  {isAr ? CITY_LABELS_AR[city] || city : city}
                </option>
              ))}
            </select>
            {errors.city && (
              <span role="alert" className="text-rose-700">
                {errors.city.message}
              </span>
            )}
          </label>
        )}
      </FieldGroup>
      <FieldGroup title={t('Language', 'اللغة')} error={errors.language?.message}>
        <Options
          items={DELIVERY_LANGUAGES.map((l) => ({ id: l.id, label: t(l.label, l.labelAr) }))}
          value={selectedLanguage}
          onSelect={(id) => setValue('language', id, { shouldValidate: true })}
          columns={3}
        />
      </FieldGroup>
      <FieldGroup title={t('Course content', 'محتوى التدريب')} error={errors.customization?.message}>
        <Options
          items={CUSTOMIZATION_OPTIONS.map((c) => ({
            id: c.id,
            label: t(c.title, c.titleAr),
            hint: t(c.description, c.descriptionAr),
          }))}
          value={selectedCustomization}
          onSelect={(id) => setValue('customization', id, { shouldValidate: true })}
        />
      </FieldGroup>
      <StepNavigation
        onBack={(e) => onBack(e, getValues())}
        nextLabel={dict.step2.ctaNext}
        backLabel={dict.step2.ctaBack}
        submittingLabel={dict.step4.submitting}
        trustMessage={dict.step2.trustNote}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
