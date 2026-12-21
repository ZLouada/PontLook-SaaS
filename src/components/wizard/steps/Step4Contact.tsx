'use client';

import React from 'react';
import WorkEmailField from '@/components/funnel/WorkEmailField';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import {
  User,
  Briefcase,
  Building2,
  Lock,
  ChevronDown,
} from '@/components/icons';
import {
  GCC_COUNTRIES,
  step4ContactSchema,
  type Step4Data,
  type WizardData,
} from '../schemas';
import { FormTextField, PhoneInputWithCountry, StepNavigation } from '../fields';
import type { FunnelDictionary, FunnelLocale } from '@/lib/i18n';
import CountryFlag from '@/components/shared/CountryFlag';
import { eyebrowClass, fieldLabel, inputNormal } from '@/components/funnel/formStyles';

const COUNTRY_NAMES_AR: Record<string, string> = {
  'Saudi Arabia': 'المملكة العربية السعودية',
  'United Arab Emirates': 'الإمارات العربية المتحدة',
  'Qatar': 'قطر',
  'Kuwait': 'الكويت',
  'Oman': 'عُمان',
  'Bahrain': 'البحرين',
  'Other Region': 'منطقة أخرى',
};

type Step4Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onNext: (values: Step4Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent) => void;
  isSubmitting?: boolean;
  submissionError?: string | null;
};

export default function Step4Contact({ data, lang, dict, onNext, onBack, isSubmitting, submissionError }: Step4Props) {
  const isAr = lang === 'ar';
  const initialCountry = data.country || 'Saudi Arabia';
  const matchedCountry = GCC_COUNTRIES.find((c) => c.name === initialCountry);
  const initialPhoneCode = data.phoneCountryCode || matchedCountry?.dialCode || '+966';

  const {
    register,
    control,
    handleSubmit,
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
    <form noValidate
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((vals) => onNext(vals, e))(e);
      }}
      className="space-y-6"
    >
      <div>
        <span className={eyebrowClass}>
          {isAr ? 'الخطوة 4 · بيانات التواصل' : 'Step 4 · Contact details'}
        </span>
        <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
          {dict.step4.title}
        </h3>
        <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
          {dict.step4.subtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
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

        <Controller
          name="workEmail"
          control={control}
          render={({ field }) => (
            <WorkEmailField {...field} id="workEmail" isAr={isAr} showError={!!errors.workEmail} />
          )}
        />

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

        <PhoneInputWithCountry
          label={dict.step4.phoneLabel}
          codeRegistration={register('phoneCountryCode')}
          phoneRegistration={register('phoneNumber')}
          codeError={errors.phoneCountryCode}
          phoneError={errors.phoneNumber}
          hint={dict.step4.phoneHint}
          selectedDialCode={watch('phoneCountryCode')}
        />
      </div>

      <input type="text" {...register('_gotcha')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
        <div className="flex items-start gap-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-200">
            <Lock size={18} />
          </div>
          <div>
            <h4 className="font-heading text-sm font-semibold tracking-tight text-[#0B0B0C]">
              {dict.step4.privacyTitle}
            </h4>
            <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {dict.step4.privacyText}
            </p>
          </div>
        </div>
      </div>

      {submissionError && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {submissionError}
        </p>
      )}

      <StepNavigation
        onBack={onBack}
        nextLabel={dict.step4.ctaSubmit}
        backLabel={dict.step4.ctaBack}
        submittingLabel={dict.step4.submitting}
        isFinalStep={true}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
