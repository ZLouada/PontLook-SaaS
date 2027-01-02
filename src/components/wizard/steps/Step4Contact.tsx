'use client';

import React from 'react';
import WorkEmailField from '@/components/funnel/WorkEmailField';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import { User, Briefcase, Building2, Lock, ChevronDown } from '@/components/icons';
import { GCC_COUNTRIES, step4ContactSchema, type Step4Data, type WizardData } from '../schemas';
import { FormTextField, PhoneInputWithCountry, StepNavigation } from '../fields';
import type { FunnelDictionary, FunnelLocale } from '@/lib/i18n';
import CountryFlag from '@/components/shared/CountryFlag';
import { FieldGroup, Question } from '@/components/funnel/IntakeControls';
import { fieldLabel, inputNormal } from '@/components/funnel/formStyles';

const COUNTRY_NAMES_AR: Record<string, string> = {
  'Saudi Arabia': 'المملكة العربية السعودية',
  'United Arab Emirates': 'الإمارات العربية المتحدة',
  Qatar: 'قطر',
  Kuwait: 'الكويت',
  Oman: 'عُمان',
  Bahrain: 'البحرين',
  'Other Region': 'منطقة أخرى',
};

type Step4Props = {
  data: WizardData;
  lang: FunnelLocale;
  submissionLocale: string;
  dict: FunnelDictionary;
  onNext: (values: Step4Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent, draft?: WizardData) => void;
  isSubmitting?: boolean;
  submissionError?: string | null;
};

export default function Step4Contact({
  data,
  lang,
  submissionLocale,
  dict,
  onNext,
  onBack,
  isSubmitting,
  submissionError,
}: Step4Props) {
  const isAr = lang === 'ar';
  const initialCountry = data.country || 'Saudi Arabia';
  const matchedCountry = GCC_COUNTRIES.find((c) => c.name === initialCountry);
  const initialPhoneCode = data.phoneCountryCode || matchedCountry?.dialCode || '+966';

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Step4Data>({
    resolver: zodResolver(step4ContactSchema),
    defaultValues: {
      fullName: data.fullName || '',
      jobTitle: data.jobTitle || '',
      workEmail: data.workEmail || data.email || '',
      organizationName: data.organizationName || data.companyName || '',
      country: initialCountry,
      phoneCountryCode: initialPhoneCode,
      phoneNumber: data.phoneNumber || data.phone || '',
      _gotcha: '',
    },
  });

  const selectedCountry = watch('country');
  const currentCountry = GCC_COUNTRIES.find((c) => c.name === selectedCountry) || GCC_COUNTRIES[0];

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryName = e.target.value;
    setValue('country', countryName, { shouldValidate: true });
    const match = GCC_COUNTRIES.find((c) => c.name === countryName);
    if (match && match.dialCode !== '+') {
      setValue('phoneCountryCode', match.dialCode);
    }
  };

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((vals) => onNext(vals, e))(e);
      }}
      className="space-y-6"
    >
      <Question title={isAr ? 'مع من نتواصل؟' : 'Who should we contact?'} hint={dict.step4.subtitle} />
      <FieldGroup title={isAr ? 'مسؤول التواصل' : 'Your details'}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextField
            label={dict.step4.fullNameLabel}
            placeholder={dict.step4.fullNamePlaceholder}
            autoComplete="name"
            icon={<User size={18} />}
            registration={register('fullName')}
            error={errors.fullName}
          />

          <FormTextField
            label={dict.step4.jobTitleLabel}
            placeholder={dict.step4.jobTitlePlaceholder}
            autoComplete="organization-title"
            icon={<Briefcase size={18} />}
            registration={register('jobTitle')}
            error={errors.jobTitle}
            optional
            optionalLabel={dict.step3.kpiOptional}
          />
        </div>
      </FieldGroup>
      <FieldGroup title={isAr ? 'المؤسسة' : 'Organization'}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextField
            label={dict.step4.orgLabel}
            placeholder={dict.step4.orgPlaceholder}
            autoComplete="organization"
            icon={<Building2 size={18} />}
            registration={register('organizationName')}
            error={errors.organizationName}
            optional
            optionalLabel={dict.step3.kpiOptional}
          />

          <div className="w-full">
            <label htmlFor="country" className={`${fieldLabel} mb-2 block`}>
              {dict.step4.countryLabel}
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
                <CountryFlag
                  code={currentCountry.code}
                  className="h-3.5 w-5 rounded-sm shadow-sm ring-1 ring-black/5"
                />
              </div>
              <select
                id="country"
                value={selectedCountry}
                onChange={handleCountryChange}
                className={`${inputNormal} appearance-none ps-11 pe-9`}
              >
                {GCC_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.name} className="bg-white text-[#0B0B0C]">
                    {isAr ? COUNTRY_NAMES_AR[c.name] || c.name : c.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3 text-neutral-400">
                <ChevronDown size={16} />
              </div>
            </div>
            {errors.country && (
              <p className="mt-1.5 font-sans text-xs font-medium text-rose-600" role="alert">
                {isAr ? 'يرجى اختيار دولة المقر الرئيسية.' : errors.country.message}
              </p>
            )}
          </div>
        </div>
      </FieldGroup>
      <FieldGroup title={isAr ? 'بيانات التواصل' : 'Contact details'}>
        <div className="grid gap-5">
          <Controller
            name="workEmail"
            control={control}
            render={({ field }) => (
              <WorkEmailField {...field} id="workEmail" isAr={isAr} showError={!!errors.workEmail} />
            )}
          />

          <PhoneInputWithCountry
            label={dict.step4.phoneLabel}
            codeRegistration={register('phoneCountryCode')}
            phoneRegistration={register('phoneNumber')}
            codeError={errors.phoneCountryCode}
            phoneError={errors.phoneNumber}
            hint={dict.step4.phoneHint}
            dialLabel={isAr ? 'رمز الاتصال الدولي' : 'Country dial code'}
            selectedDialCode={watch('phoneCountryCode')}
          />
        </div>
      </FieldGroup>
      <input type="text" {...register('_gotcha')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      <div className="flex items-start gap-3 rounded-xl bg-[#FAFAF8] p-4 text-sm leading-relaxed text-neutral-600">
        <Lock size={17} className="mt-0.5 shrink-0" />
        <p>{dict.step4.privacyText}</p>
      </div>

      {submissionError && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {submissionError}
        </p>
      )}

      <StepNavigation
        onBack={(e) => onBack(e, getValues())}
        nextLabel={dict.step4.ctaSubmit}
        backLabel={dict.step4.ctaBack}
        submittingLabel={dict.step4.submitting}
        isSubmitting={isSubmitting}
        submissionLocale={submissionLocale}
      />
    </form>
  );
}
