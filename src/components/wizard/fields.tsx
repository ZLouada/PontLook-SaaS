'use client';

import React from 'react';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { ChevronRight, ArrowLeft, ArrowRight, Loader2, ShieldCheck } from '@/components/icons';
import { GCC_COUNTRIES } from './schemas';
import CountryFlag from '@/components/shared/CountryFlag';
import { inputNormal, inputError, fieldLabel, primaryButton, secondaryButton } from '@/components/funnel/formStyles';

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
        {optional && (
          <span className="font-sans text-xs font-medium text-neutral-400">{optionalLabel}</span>
        )}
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
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 font-sans text-xs font-medium text-rose-600" role="alert">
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
        {optional && (
          <span className="font-sans text-xs font-medium text-neutral-400">{optionalLabel}</span>
        )}
      </div>

      <div className="relative">
        <select
          id={id}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`${hasError ? inputError : inputNormal} appearance-none pe-10`}
          {...registration}
        >
          <option value="" className="bg-white text-[#0B0B0C]">{placeholder}</option>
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
  selectedDialCode,
}: {
  label: string;
  phoneRegistration: UseFormRegisterReturn;
  codeRegistration: UseFormRegisterReturn;
  phoneError?: FieldError;
  codeError?: FieldError;
  hint?: string;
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
        <div className="relative w-[132px] shrink-0 sm:w-[160px]">
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
            <CountryFlag code={activeCountry.code} className="w-5 h-3.5 rounded-sm shadow-sm ring-1 ring-black/5" />
          </div>
          <select
            id={codeRegistration.name}
            aria-label="Country dial code"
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
  isFinalStep = false,
  trustMessage,
}: {
  onBack?: (e?: React.MouseEvent) => void;
  isSubmitting?: boolean;
  nextLabel?: string;
  backLabel?: string;
  submittingLabel?: string;
  isFinalStep?: boolean;
  trustMessage?: string;
}) {
  return (
    <div className="mt-8 border-t border-neutral-200 pt-5 sm:mt-10 sm:pt-6">
      {trustMessage && (
        <div className="mb-4 flex items-center justify-center gap-2 font-sans text-xs font-medium text-neutral-600">
          <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
          <span className="text-center">{trustMessage}</span>
        </div>
      )}

      {/* Sticky action bar on mobile, standard layout on desktop */}
      <div className="sticky bottom-0 z-20 -mx-4 border-t border-neutral-200 bg-white/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
        <div className="flex flex-col-reverse items-center justify-between gap-2.5 sm:flex-row sm:gap-3">
          {onBack ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onBack(e);
              }}
              className={`${secondaryButton} w-full px-5 py-3 text-sm sm:w-auto`}
            >
              <ArrowLeft size={16} className="shrink-0 rtl:rotate-180" />
              <span>{backLabel}</span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${primaryButton} w-full sm:w-auto sm:min-w-[180px] ${isFinalStep ? '' : ''}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="shrink-0 animate-spin" />
                <span>{submittingLabel}</span>
              </>
            ) : (
              <>
                <span>{nextLabel}</span>
                <ArrowRight size={16} className="shrink-0 rtl:rotate-180" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
