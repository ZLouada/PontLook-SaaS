'use client';

import React from 'react';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { ChevronRight, ArrowLeft, ArrowRight, Loader2, ShieldCheck } from '@/components/icons';
import { GCC_COUNTRIES } from './schemas';
import CountryFlag from '@/components/shared/CountryFlag';
import {
  inputNormal,
  inputError,
  fieldLabel,
  primaryButton,
  secondaryButton,
} from '@/components/funnel/formStyles';

type BaseProps = {
  label: string;
  error?: FieldError;
  optional?: boolean;
  optionalLabel?: string;
  hint?: string;
  id?: string;
};

export function FormTextField({
  label,
  error,
  registration,
  type = 'text',
  placeholder,
  optional,
  optionalLabel = 'Optional',
  hint,
  autoComplete,
  icon,
}: BaseProps & {
  registration: UseFormRegisterReturn;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  icon?: React.ReactNode;
}) {
  const id = registration.name;
  const hasError = Boolean(error);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className={fieldLabel}>
          {label}
        </label>
        {optional && <span className="font-sans text-xs font-medium text-neutral-400">{optionalLabel}</span>}
      </div>

      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-neutral-400">
            {icon}
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${hasError ? inputError : inputNormal} ${icon ? 'ps-11' : ''}`}
          {...registration}
        />
      </div>

      {hint && !hasError && (
        <p id={`${id}-hint`} className="mt-1.5 font-sans text-xs leading-relaxed text-neutral-500">
          {hint}
        </p>
      )}

      {hasError && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 font-sans text-xs font-medium text-rose-600"
          role="alert"
        >
          <span>{error?.message}</span>
        </p>
      )}
    </div>
  );
}

export function FormSelectField({
  label,
  error,
  registration,
  options,
  placeholder = 'Select an option...',
  optional,
  optionalLabel = 'Optional',
  hint,
}: BaseProps & {
  registration: UseFormRegisterReturn;
  options: readonly { value: string; label: string }[] | readonly string[];
  placeholder?: string;
}) {
  const id = registration.name;
  const hasError = Boolean(error);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className={fieldLabel}>
          {label}
        </label>
        {optional && <span className="font-sans text-xs font-medium text-neutral-400">{optionalLabel}</span>}
      </div>

      <div className="relative">
        <select
          id={id}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${hasError ? inputError : inputNormal} appearance-none pe-10`}
          {...registration}
        >
          <option value="" className="bg-white text-[#0B0B0C]">
            {placeholder}
          </option>
          {options.map((opt) => {
            const isObj = typeof opt === 'object';
            const val = isObj ? opt.value : opt;
            const text = isObj ? opt.label : opt;
            return (
              <option key={val} value={val} className="bg-white text-[#0B0B0C]">
                {text}
              </option>
            );
          })}
        </select>
        <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3.5 text-neutral-400">
          <ChevronRight size={18} className="rotate-90" />
        </div>
      </div>

      {hint && !hasError && (
        <p id={`${id}-hint`} className="mt-1.5 font-sans text-xs leading-relaxed text-neutral-500">
          {hint}
        </p>
      )}

      {hasError && (
        <p id={`${id}-error`} className="mt-1.5 font-sans text-xs font-medium text-rose-600" role="alert">
          {error?.message}
        </p>
      )}
    </div>
  );
}

export function PhoneInputWithCountry({
  label,
  phoneRegistration,
  codeRegistration,
  phoneError,
  codeError,
  hint,
  dialLabel = 'Country dial code',
  selectedDialCode,
}: {
  label: string;
  phoneRegistration: UseFormRegisterReturn;
  codeRegistration: UseFormRegisterReturn;
  phoneError?: FieldError;
  codeError?: FieldError;
  hint?: string;
  dialLabel?: string;
  selectedDialCode?: string;
}) {
  const phoneId = phoneRegistration.name;
  const hasError = Boolean(phoneError || codeError);
  const activeCountry = GCC_COUNTRIES.find((c) => c.dialCode === selectedDialCode) || GCC_COUNTRIES[0];

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={phoneId} className={fieldLabel}>
          {label}
        </label>
      </div>

      <div className="flex gap-2">
        <div dir="ltr" className="relative w-[120px] shrink-0 sm:w-[160px]">
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
            <CountryFlag
              code={activeCountry.code}
              className="w-5 h-3.5 rounded-sm shadow-sm ring-1 ring-black/5"
            />
          </div>
          <select
            id={codeRegistration.name}
            aria-label={dialLabel}
            dir="ltr"
            className={`${inputNormal} appearance-none ps-10 pe-7`}
            {...codeRegistration}
          >
            {GCC_COUNTRIES.map((c) => (
              <option key={c.code} value={c.dialCode} className="bg-white text-[#0B0B0C]">
                {c.dialCode} ({c.name})
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-2.5 text-neutral-400">
            <ChevronRight size={14} className="rotate-90" />
          </div>
        </div>

        <div className="relative min-w-0 flex-1">
          <input
            id={phoneId}
            type="tel"
            dir="ltr"
            autoComplete="tel-national"
            placeholder="50 123 4567"
            aria-invalid={hasError}
            aria-describedby={hasError ? `${phoneId}-error` : hint ? `${phoneId}-hint` : undefined}
            className={hasError ? inputError : inputNormal}
            {...phoneRegistration}
          />
        </div>
      </div>

      {hint && !hasError && (
        <p id={`${phoneId}-hint`} className="mt-1.5 font-sans text-xs leading-relaxed text-neutral-500">
          {hint}
        </p>
      )}

      {hasError && (
        <p id={`${phoneId}-error`} className="mt-1.5 font-sans text-xs font-medium text-rose-600" role="alert">
          {phoneError?.message || codeError?.message}
        </p>
      )}
    </div>
  );
}

export function StepNavigation({
  onBack,
  isSubmitting,
  nextLabel = 'Continue',
  backLabel = 'Back',
  submittingLabel = 'Verifying & Submitting...',
  trustMessage,
}: {
  onBack?: (e?: React.MouseEvent) => void;
  isSubmitting?: boolean;
  nextLabel?: string;
  backLabel?: string;
  submittingLabel?: string;
  trustMessage?: string;
}) {
  return (
    <footer className="sticky bottom-0 z-20 flex items-center gap-3 border-t border-neutral-200 bg-white/95 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:static sm:py-5">
      {onBack && (
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className={`${secondaryButton} shrink-0 max-sm:px-3`}
        >
          <ArrowLeft size={17} className="rtl:rotate-180" />
          <span className="max-sm:sr-only">{backLabel}</span>
        </button>
      )}
      {trustMessage && (
        <span className="hidden max-w-sm items-center gap-2 text-xs leading-relaxed text-neutral-600 md:flex">
          <ShieldCheck size={17} className="shrink-0" />
          {trustMessage}
        </span>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`${primaryButton} ms-auto w-full sm:w-auto sm:min-w-44 max-sm:px-3`}
      >
        {isSubmitting ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            {submittingLabel}
          </>
        ) : (
          <>
            {nextLabel}
            <ArrowRight size={17} className="shrink-0 rtl:rotate-180" />
          </>
        )}
      </button>
    </footer>
  );
}
