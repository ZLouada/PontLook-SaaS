'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import {
  MapPin,
  Video,
  Layers,
  Sparkles,
  BookOpen,
  Check,
  Star,
} from '@/components/icons';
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
import CountryFlag from '@/components/shared/CountryFlag';
import { eyebrowClass, choiceCard, checkBubble } from '@/components/funnel/formStyles';

const CITY_COUNTRY_MAP: Record<string, string> = {
  'Riyadh': 'SA',
  'Dubai': 'AE',
  'Abu Dhabi': 'AE',
  'Doha': 'QA',
  'Jeddah': 'SA',
  'Kuwait City': 'KW',
  'Manama': 'BH',
  'Muscat': 'OM',
  'Dammam / Khobar': 'SA',
  'Other GCC Location': 'OTHER',
};

const CITY_LABELS_AR: Record<string, string> = {
  'Riyadh': 'الرياض',
  'Dubai': 'دبي',
  'Abu Dhabi': 'أبوظبي',
  'Doha': 'الدوحة',
  'Jeddah': 'جدة',
  'Kuwait City': 'مدينة الكويت',
  'Manama': 'المنامة',
  'Muscat': 'مسقط',
  'Dammam / Khobar': 'الدمام / الخبر',
  'Other GCC Location': 'موقع خليجي آخر',
};

const modeIcons = {
  in_person: MapPin,
  virtual: Video,
  hybrid: Layers,
};

type Step2Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onNext: (values: Step2Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  onBack: (e?: React.MouseEvent) => void;
  isSubmitting?: boolean;
};

export default function Step2Delivery({ data, lang, dict, onNext, onBack, isSubmitting }: Step2Props) {
  const isAr = lang === 'ar';
  const initialMode =
    data.deliveryMode ||
    (data.deliveryFormat?.toLowerCase().includes('in person') || data.deliveryFormat?.toLowerCase().includes('in-person')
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
      className="space-y-8"
    >
      <div>
        <span className={eyebrowClass}>
          {isAr ? 'الخطوة 2 · أسلوب التنفيذ والموقع' : 'Step 2 · Delivery & location'}
        </span>
        <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
          {dict.step2.modeTitle}
        </h2>
        <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
          {dict.step2.modeSubtitle}
        </p>
      </div>

      <section className="space-y-3">
        <div className="grid gap-3.5 sm:grid-cols-3">
          {DELIVERY_MODES.map((mode) => {
            const isSelected = selectedMode === mode.id;
            const Icon = modeIcons[mode.id];
            const title = isAr ? (mode as any).titleAr || mode.title : mode.title;
            const description = isAr ? (mode as any).descriptionAr || mode.description : mode.description;
            const badge = isAr ? (mode as any).badgeAr || mode.badge : mode.badge;

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setValue('deliveryMode', mode.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={choiceCard(isSelected, 'flex flex-col justify-between')}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isSelected ? 'bg-[#FF5C00] text-white' : 'bg-[#F4F3EF] text-neutral-600'
                      }`}
                    >
                      <Icon size={20} />
                    </span>
                    <span className={checkBubble(isSelected)}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-heading text-base font-semibold tracking-tight text-[#0B0B0C]">
                    {title}
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-600">
                    {description}
                  </p>
                </div>

                <div className="mt-4">
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold ${
                      isSelected ? 'bg-[#FFE3D1] text-[#C2410C]' : 'bg-[#F4F3EF] text-neutral-500'
                    }`}
                  >
                    {badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        {errors.deliveryMode && (
          <p className="font-sans text-xs font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار أسلوب تقديم التدريب.' : errors.deliveryMode.message}
          </p>
        )}
      </section>

      {requiresLocation && (
        <section className="rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-4 sm:p-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#FF5C00] ring-1 ring-neutral-200">
              <MapPin size={18} />
            </span>
            <div>
              <h3 className="font-heading text-base font-semibold tracking-tight text-[#0B0B0C]">
                {dict.step2.cityTitle}
              </h3>
              <p className="mt-0.5 font-sans text-sm leading-relaxed text-neutral-600">
                {dict.step2.citySubtitle}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {GCC_CITIES.map((city) => {
              const isSelected = selectedCity === city;
              const flagCode = CITY_COUNTRY_MAP[city] || 'OTHER';
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setValue('city', city, { shouldValidate: true })}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-4 py-2.5 font-sans text-sm font-medium transition-all active:scale-95 touch-manipulation ${
                    isSelected
                      ? 'border-[#FF5C00] bg-[#FF5C00] font-semibold text-white shadow-sm'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  <CountryFlag
                    code={flagCode}
                    className="h-3 w-4 shrink-0 rounded-xs ring-1 ring-black/5"
                  />
                  <span>{isAr ? CITY_LABELS_AR[city] || city : city}</span>
                </button>
              );
            })}
          </div>
          {errors.city && (
            <p className="mt-2 font-sans text-xs font-medium text-rose-600" role="alert">
              {isAr ? 'يرجى اختيار المدينة المستهدفة للجلسات الحضورية.' : errors.city.message}
            </p>
          )}
        </section>
      )}

      <section className="space-y-3">
        <div>
          <span className={eyebrowClass}>
            {isAr ? 'الخطوة 2 · لغة التدريب' : 'Step 2 · Instruction language'}
          </span>
          <h3 className="mt-3 font-heading text-lg font-semibold tracking-tight text-[#0B0B0C] sm:text-xl">
            {dict.step2.langTitle}
          </h3>
          <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-600">
            {dict.step2.langSubtitle}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {DELIVERY_LANGUAGES.map((item) => {
            const isSelected = selectedLanguage === item.id;
            const label = isAr ? (item as any).labelAr || item.label : item.label;
            const sublabel = isAr ? (item as any).sublabelAr || item.sublabel : item.sublabel;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setValue('language', item.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={choiceCard(isSelected, 'flex min-h-[64px] items-center justify-between gap-3')}
              >
                <div>
                  <div className="font-sans text-sm font-semibold tracking-tight text-[#0B0B0C]">
                    {label}
                  </div>
                  <div className="mt-0.5 font-sans text-xs text-neutral-500">
                    {sublabel}
                  </div>
                </div>
                <span className={checkBubble(isSelected)}>
                  <Check size={12} strokeWidth={3} />
                </span>
              </button>
            );
          })}
        </div>
        {errors.language && (
          <p className="font-sans text-xs font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار لغة تقديم التدريب.' : errors.language.message}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <div>
          <span className={eyebrowClass}>
            {isAr ? 'الخطوة 2 · مستوى التخصيص' : 'Step 2 · Customization level'}
          </span>
          <h3 className="mt-3 font-heading text-lg font-semibold tracking-tight text-[#0B0B0C] sm:text-xl">
            {dict.step2.customizationTitle}
          </h3>
          <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-600">
            {dict.step2.customizationSubtitle}
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {CUSTOMIZATION_OPTIONS.map((opt) => {
            const isSelected = selectedCustomization === opt.id;
            const title = isAr ? (opt as any).titleAr || opt.title : opt.title;
            const description = isAr ? (opt as any).descriptionAr || opt.description : opt.description;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setValue('customization', opt.id as any, { shouldValidate: true })}
                aria-pressed={isSelected}
                className={choiceCard(isSelected, 'flex flex-col justify-between')}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      {opt.recommended ? (
                        <Sparkles size={16} className="shrink-0 text-[#FF5C00]" />
                      ) : (
                        <BookOpen size={16} className="shrink-0 text-neutral-500" />
                      )}
                      <span className="font-sans text-sm font-semibold tracking-tight text-[#0B0B0C]">
                        {title}
                      </span>
                    </span>

                    <span className={checkBubble(isSelected)}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                  </div>

                  <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600">
                    {description}
                  </p>
                </div>

                {opt.recommended && (
                  <div className="mt-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E8] px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.06em] text-[#C2410C]">
                      <Star size={11} className="shrink-0 fill-[#FF5C00] text-[#FF5C00]" />
                      <span>{dict.step2.recommendedTag}</span>
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        {errors.customization && (
          <p className="font-sans text-xs font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار مستوى تخصيص المحتوى التدريبي.' : errors.customization.message}
          </p>
        )}
      </section>

      <StepNavigation
        onBack={onBack}
        nextLabel={dict.step2.ctaNext}
        backLabel={dict.step2.ctaBack}
        submittingLabel={dict.step4.submitting}
        trustMessage={dict.step2.trustNote}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
