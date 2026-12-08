'use client';

import React, { useMemo, useState } from 'react';
import type { Locale } from '@/i18n/config';
import { getBaseLanguage, getCountryCode } from '@/i18n/config';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldCheck,
  Sparkles,
} from '@/components/icons';
import {
  identifyPontLookLead,
  inferMarket,
  markLeadCaptured,
  trackLeadSuccess,
  trackPontLookEvent,
} from '@/lib/analytics';

interface ProviderApplicationFormProps {
  lang: Locale;
}

const COUNTRIES = [
  { nameEn: 'Saudi Arabia', nameAr: 'المملكة العربية السعودية', code: 'SA', dial: '+966', market: 'Saudi Arabia' },
  { nameEn: 'United Arab Emirates', nameAr: 'الإمارات العربية المتحدة', code: 'AE', dial: '+971', market: 'United Arab Emirates' },
  { nameEn: 'Qatar', nameAr: 'قطر', code: 'QA', dial: '+974', market: 'Qatar' },
  { nameEn: 'Kuwait', nameAr: 'الكويت', code: 'KW', dial: '+965', market: 'Kuwait' },
  { nameEn: 'Bahrain', nameAr: 'البحرين', code: 'BH', dial: '+973', market: 'Bahrain' },
  { nameEn: 'Oman', nameAr: 'عُمان', code: 'OM', dial: '+968', market: 'Oman' },
] as const;

const ACCREDITATIONS = [
  { id: 'tvtc', en: 'TVTC', ar: 'TVTC' },
  { id: 'hrdf', en: 'HRDF / Hadaf', ar: 'هدف / HRDF' },
  { id: 'khda', en: 'KHDA', ar: 'KHDA' },
  { id: 'actvet', en: 'ACTVET', ar: 'ACTVET' },
  { id: 'oshad', en: 'OSHAD', ar: 'OSHAD' },
  { id: 'nebosh_iso', en: 'NEBOSH / ISO', ar: 'NEBOSH / ISO' },
] as const;

const DOMAINS = [
  {
    id: 'qhse_esg',
    apiId: 'grc_compliance',
    en: 'QHSE & ESG',
    ar: 'الجودة والسلامة والبيئة والاستدامة',
  },
  {
    id: 'engineering',
    apiId: 'other',
    en: 'Hard / Technical Engineering',
    ar: 'الهندسة التقنية والتخصصات الصلبة',
  },
  {
    id: 'leadership',
    apiId: 'executive_leadership',
    en: 'Leadership & Management',
    ar: 'القيادة والإدارة',
  },
  {
    id: 'nationalization',
    apiId: 'other',
    en: 'Nationalization Onboarding',
    ar: 'تأهيل الكفاءات الوطنية',
  },
] as const;

const DELIVERY_FORMATS = [
  { id: 'in_person', en: 'In person', ar: 'حضوري' },
  { id: 'virtual', en: 'Virtual', ar: 'افتراضي' },
  { id: 'hybrid', en: 'Hybrid', ar: 'مدمج' },
] as const;

const INPUT_CLASS =
  'w-full rounded-xl border border-[#1E293B] bg-[#0B1221] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 outline-none transition-colors focus:border-[#FF5500] focus:ring-2 focus:ring-[#FF5500]/20';
const LABEL_CLASS =
  'mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400';

function SectionHeading({
  icon,
  step,
  title,
  meta,
}: {
  icon: React.ReactNode;
  step: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] pb-2.5">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF5500]/15 text-[#FF5500]">
          {icon}
        </span>
        <h3 className="font-heading text-sm font-bold tracking-tight text-white sm:text-base">
          <span className="me-1.5 font-mono text-xs font-semibold text-[#FF5500]">{step}.</span>
          {title}
        </h3>
      </div>
      {meta ? (
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500 sm:block">
          {meta}
        </span>
      ) : null}
    </div>
  );
}

export default function ProviderApplicationForm({ lang }: ProviderApplicationFormProps) {
  const isAr = getBaseLanguage(lang) === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const countryCode = getCountryCode(lang);

  const defaultCountryIndex = useMemo(() => {
    if (countryCode === 'ae') return 1;
    return 0;
  }, [countryCode]);

  const [countryIndex, setCountryIndex] = useState(defaultCountryIndex);
  const [legalName, setLegalName] = useState('');
  const [fullName, setFullName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [city, setCity] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [accreditations, setAccreditations] = useState<string[]>([]);
  const [domains, setDomains] = useState<string[]>([]);
  const [deliveryFormats, setDeliveryFormats] = useState<string[]>(['in_person']);
  const [agreementConfirmed, setAgreementConfirmed] = useState(false);
  const [gotcha, setGotcha] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationRef, setApplicationRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const country = COUNTRIES[countryIndex];

  const toggleValue = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    keepOne = false
  ) => {
    setter((prev) => {
      if (prev.includes(value)) {
        if (keepOne && prev.length === 1) return prev;
        return prev.filter((item) => item !== value);
      }
      return [...prev, value];
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    if (!legalName.trim() || !fullName.trim() || !jobTitle.trim() || !city.trim()) {
      setErrorMessage(
        isAr
          ? 'يرجى إكمال اسم المنشأة واسم جهة الاتصال والمسمى الوظيفي والمدينة.'
          : 'Please complete the organization name, contact name, job title, and city.'
      );
      return;
    }

    if (!workEmail.includes('@')) {
      setErrorMessage(
        isAr ? 'يرجى إدخال بريد عمل رسمي صحيح.' : 'Please enter a valid corporate work email.'
      );
      return;
    }

    if (!phoneNumber.trim() || phoneNumber.trim().length < 6) {
      setErrorMessage(
        isAr ? 'يرجى إدخال رقم واتساب أو هاتف صحيح.' : 'Please enter a valid WhatsApp or phone number.'
      );
      return;
    }

    if (domains.length === 0) {
      setErrorMessage(
        isAr ? 'يرجى اختيار مجال تدريبي واحد على الأقل.' : 'Please select at least one core training domain.'
      );
      return;
    }

    if (accreditations.length === 0) {
      setErrorMessage(
        isAr ? 'يرجى اختيار اعتماد واحد على الأقل.' : 'Please select at least one active accreditation.'
      );
      return;
    }

    if (!agreementConfirmed) {
      setErrorMessage(
        isAr
          ? 'يرجى تأكيد نموذج الشراكة بدون رسوم شهرية قبل الإرسال.'
          : 'Please confirm the zero-retainer, pay-on-close model before submitting.'
      );
      return;
    }

    if (gotcha) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    const reference = `PL-PRV-${Date.now().toString(36).toUpperCase()}`;
    setApplicationRef(reference);

    const domainLabels = DOMAINS.filter((item) => domains.includes(item.id)).map((item) =>
      isAr ? item.ar : item.en
    );
    const deliveryLabels = DELIVERY_FORMATS.filter((item) => deliveryFormats.includes(item.id)).map(
      (item) => (isAr ? item.ar : item.en)
    );

    const additionalContext = [
      `Organization legal name: ${legalName}`,
      `Core training domains: ${domainLabels.join(', ')}`,
      `Delivery formats: ${deliveryLabels.join(', ') || (isAr ? 'غير محدد' : 'Not specified')}`,
      'Zero-retainer / pay-on-close model confirmed: yes',
    ].join('\n');

    const apiDomainIds = Array.from(
      new Set(
        DOMAINS.filter((item) => domains.includes(item.id)).map((item) => item.apiId)
      )
    );

    const apiPayload = {
      fullName,
      jobTitle,
      workEmail,
      organizationName: legalName,
      country: country.market,
      city,
      phoneCountryCode: country.dial,
      phoneNumber,
      domains: apiDomainIds,
      otherDomainText: domainLabels.join(', '),
      deliveryMode: deliveryFormats[0] || 'in_person',
      role: 'provider',
      regulators: accreditations,
      currency: 'USD',
      additionalContext,
      _gotcha: gotcha,
    };

    const web3FormsPayload = {
      access_key:
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '8b61988b-d8e3-414b-a843-5ea273292bb5',
      from_name: 'PontLook Provider Qualification Desk',
      subject: `New Provider Application: ${legalName} (${fullName}) · ${reference}`,
      form_type: 'Training Provider Partnership Application',
      company_name: legalName,
      full_name: fullName,
      role: jobTitle,
      country: country.market,
      city,
      business_email: workEmail,
      phone: `${country.dial} ${phoneNumber}`.trim(),
      accreditations: accreditations.join(', '),
      training_domains: domainLabels.join(', '),
      delivery_formats: deliveryLabels.join(', '),
      agreement_confirmed: 'yes',
      reference_code: reference,
      submitted_at: new Date().toISOString(),
      _gotcha: gotcha,
    };

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(apiPayload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.error ||
            (isAr
              ? 'تعذر إرسال الطلب. يرجى التحقق من البيانات والمحاولة مرة أخرى.'
              : 'Failed to submit your application. Please verify your details and try again.')
        );
      }

      // Secondary notification channel used by the provider desk. The API
      // submission above is the source of truth; this must not block the user.
      void fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(web3FormsPayload),
      }).catch((error) => {
        console.error('Provider Web3Forms notification failed:', error);
      });

      setIsSubmitted(true);

      const market = country.market;
      identifyPontLookLead({
        email: workEmail,
        role: 'provider',
        locale: lang,
        market,
        companyName: legalName || undefined,
        accreditation: accreditations.join(', ') || undefined,
      });
      trackPontLookEvent({
        action: 'provider_application_submitted',
        locale: lang,
        market,
        accreditation: accreditations.join(', ') || undefined,
      });
      markLeadCaptured();
      trackLeadSuccess({
        form_name: 'provider_application',
        form_id: 'provider-application-form',
        lead_type: 'provider_application',
        lead_source: 'website_provider_form',
        locale: lang,
        market: inferMarket(market),
        funnel_side: 'side_b_provider',
        service_name: domainLabels.join(', ') || undefined,
        dedupe_key: `provider:${reference}`,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : isAr
            ? 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.'
            : 'An unexpected error occurred. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#1E293B] bg-[#0F172A] p-8 text-center shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF5500]/30 bg-[#FF5500]/10 text-[#FF5500]">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FF5500]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FF5500]">
          <Sparkles className="h-3 w-3" />
          {isAr ? 'تم استلام الطلب' : 'Application received'}
        </span>

        <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {isAr ? 'تم استلام طلب الانضمام لشبكة المزودين' : 'Provider application received'}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
          {isAr
            ? 'يراجع فريق الشراكات اعتمادات مؤسستكم وقدراتها التدريبية، ويتواصل معكم عبر البريد الإلكتروني أو واتساب خلال يومي عمل.'
            : 'Our partnerships team is reviewing your accreditations and delivery capabilities. We will reach out by email or WhatsApp within two business days.'}
        </p>

        <div className="mx-auto mt-6 max-w-md space-y-2 rounded-xl border border-[#1E293B] bg-[#0B1221] p-4 text-start font-mono text-[11px] text-slate-400">
          <div className="flex items-center justify-between gap-3">
            <span>{isAr ? 'الرقم المرجعي' : 'Reference ID'}</span>
            <span className="font-bold text-white">{applicationRef}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span>{isAr ? 'السوق' : 'Market'}</span>
            <span className="font-bold text-[#FF5500]">{country.market}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span>{isAr ? 'البريد الإلكتروني' : 'Contact'}</span>
            <span className="truncate font-semibold text-white">{workEmail}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsSubmitted(false);
            setLegalName('');
            setFullName('');
            setWorkEmail('');
            setPhoneNumber('');
          }}
          className="mt-6 font-mono text-xs font-semibold text-[#FF5500] underline-offset-4 hover:underline"
        >
          {isAr ? 'تقديم طلب جديد' : 'Submit another application'}
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl rounded-3xl border border-[#1E293B] bg-[#0F172A] p-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-col gap-2 border-b border-[#1E293B] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
            {isAr ? 'شبكة المزودين المعتمدين' : 'Accredited provider network'}
          </p>
          <h2 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
            {isAr ? 'قدّم للانضمام كمزود تدريب' : 'Apply as a training provider'}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#1E293B] bg-[#0B1221] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400 sm:self-auto">
          <Clock className="h-3 w-3 text-[#FF5500]" />
          {isAr ? 'نحو دقيقتين' : 'About two minutes'}
        </span>
      </div>

      {errorMessage ? (
        <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300">
          {errorMessage}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-8" noValidate>
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={gotcha}
          onChange={(event) => setGotcha(event.target.value)}
          className="hidden"
        />

        {/* 1. Organization and contact */}
        <div className="space-y-4">
          <SectionHeading
            icon={<Building2 className="h-4 w-4" />}
            step="1"
            title={isAr ? 'بيانات المنشأة وجهة الاتصال' : 'Organization & contact'}
            meta={isAr ? 'الملف الرسمي' : 'Legal profile'}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={LABEL_CLASS} htmlFor="paf-legal-name">
                {isAr ? 'الاسم القانوني للمنشأة *' : 'Organization legal name *'}
              </label>
              <input
                id="paf-legal-name"
                type="text"
                required
                autoComplete="organization"
                value={legalName}
                onChange={(event) => setLegalName(event.target.value)}
                placeholder={isAr ? 'أكاديمية المستقبل للتدريب' : 'Apex Executive Academy'}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="paf-full-name">
                {isAr ? 'الاسم الكامل لجهة الاتصال *' : 'Contact full name *'}
              </label>
              <input
                id="paf-full-name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder={isAr ? 'الاسم الثلاثي' : 'e.g. Tariq Al Mansoor'}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="paf-job-title">
                {isAr ? 'المسمى الوظيفي *' : 'Job title *'}
              </label>
              <input
                id="paf-job-title"
                type="text"
                required
                autoComplete="organization-title"
                value={jobTitle}
                onChange={(event) => setJobTitle(event.target.value)}
                placeholder={
                  isAr ? 'المدير التنفيذي / مدير تطوير الأعمال' : 'Managing Director / Business Head'
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="paf-email">
                {isAr ? 'بريد العمل الرسمي *' : 'Work email *'}
              </label>
              <input
                id="paf-email"
                type="email"
                required
                autoComplete="email"
                value={workEmail}
                onChange={(event) => setWorkEmail(event.target.value)}
                placeholder="partner@institution.com"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="paf-phone">
                {isAr ? 'واتساب / هاتف مباشر *' : 'Direct WhatsApp / phone *'}
              </label>
              <div className="flex gap-2">
                <span
                  dir="ltr"
                  className="inline-flex shrink-0 items-center rounded-xl border border-[#1E293B] bg-[#0B1221] px-3 font-mono text-xs font-semibold text-slate-200"
                >
                  {country.dial}
                </span>
                <input
                  id="paf-phone"
                  type="tel"
                  dir="ltr"
                  required
                  autoComplete="tel-national"
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  placeholder="50 123 4567"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Country and city */}
        <div className="space-y-4">
          <SectionHeading
            icon={<ShieldCheck className="h-4 w-4" />}
            step="2"
            title={isAr ? 'الدولة والمدينة' : 'Country & city'}
            meta={isAr ? 'مقر التنفيذ' : 'Delivery base'}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS} htmlFor="paf-country">
                {isAr ? 'الدولة *' : 'Country *'}
              </label>
              <select
                id="paf-country"
                value={countryIndex}
                onChange={(event) => setCountryIndex(Number(event.target.value))}
                className={INPUT_CLASS}
              >
                {COUNTRIES.map((item, index) => (
                  <option key={item.code} value={index}>
                    {isAr ? item.nameAr : item.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="paf-city">
                {isAr ? 'المدينة *' : 'City *'}
              </label>
              <input
                id="paf-city"
                type="text"
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder={isAr ? 'الرياض / دبي / الدوحة' : 'Riyadh / Dubai / Doha'}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>

        {/* 3. Accreditations */}
        <div className="space-y-4">
          <SectionHeading
            icon={<BadgeCheck className="h-4 w-4" />}
            step="3"
            title={isAr ? 'الاعتمادات النشطة' : 'Active accreditations'}
            meta={isAr ? 'اختر كل ما ينطبق' : 'Select all that apply'}
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {ACCREDITATIONS.map((option) => {
              const isChecked = accreditations.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => toggleValue(option.id, setAccreditations)}
                  aria-pressed={isChecked}
                  className={`flex items-center gap-2.5 rounded-xl border p-3 text-start text-xs font-medium transition-colors sm:text-[13px] ${
                    isChecked
                      ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                      : 'border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#FF5500]/40'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      isChecked ? 'border-[#FF5500] bg-[#FF5500]' : 'border-slate-600'
                    }`}
                  >
                    {isChecked ? <CheckCircle2 className="h-3.5 w-3.5 text-white" /> : null}
                  </span>
                  {isAr ? option.ar : option.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Domains and delivery */}
        <div className="space-y-4">
          <SectionHeading
            icon={<Sparkles className="h-4 w-4" />}
            step="4"
            title={isAr ? 'مجالات التدريب وأساليب التنفيذ' : 'Core domains & delivery formats'}
            meta={isAr ? 'القدرات' : 'Capabilities'}
          />
          <div>
            <p className={LABEL_CLASS}>{isAr ? 'مجالات التدريب الأساسية *' : 'Core training domains *'}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DOMAINS.map((option) => {
                const isChecked = domains.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleValue(option.id, setDomains)}
                    aria-pressed={isChecked}
                    className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-start text-xs transition-colors sm:text-[13px] ${
                      isChecked
                        ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                        : 'border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#FF5500]/40'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        isChecked ? 'border-[#FF5500] bg-[#FF5500]' : 'border-slate-600'
                      }`}
                    >
                      {isChecked ? <CheckCircle2 className="h-3.5 w-3.5 text-white" /> : null}
                    </span>
                    {isAr ? option.ar : option.en}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <p className={LABEL_CLASS}>{isAr ? 'أساليب التنفيذ *' : 'Delivery formats *'}</p>
            <div className="grid grid-cols-3 gap-3">
              {DELIVERY_FORMATS.map((option) => {
                const isChecked = deliveryFormats.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleValue(option.id, setDeliveryFormats, true)}
                    aria-pressed={isChecked}
                    className={`rounded-xl border p-3 text-center text-xs font-medium transition-colors sm:text-sm ${
                      isChecked
                        ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                        : 'border-[#1E293B] bg-[#0B1221] text-slate-300 hover:border-[#FF5500]/40'
                    }`}
                  >
                    {isAr ? option.ar : option.en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5. Partnership model */}
        <div className="space-y-4">
          <SectionHeading
            icon={<ShieldCheck className="h-4 w-4" />}
            step="5"
            title={isAr ? 'نموذج الشراكة' : 'Partnership model'}
            meta={isAr ? 'بدون رسوم شهرية' : 'Zero retainer'}
          />
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#1E293B] bg-[#0B1221] p-4">
            <input
              type="checkbox"
              checked={agreementConfirmed}
              onChange={(event) => setAgreementConfirmed(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#0B1221] text-[#FF5500] focus:ring-[#FF5500]/30"
            />
            <span className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {isAr
                ? 'أؤكد أن مؤسستنا تعمل بنموذج بدون رسوم مسبقة أو شهرية، وأن الدفع يتم فقط بعد إغلاق الصفقة مع الشركة.'
                : 'I confirm that our organization operates on a zero-retainer model, with payment only after a deal is closed with the company.'}
            </span>
          </label>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#1E293B] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF5500]" />
            {isAr ? 'بدون رسوم مسبقة · الدفع بعد إغلاق الصفقة' : 'No upfront fees · Pay after a closed deal'}
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-colors hover:bg-[#E64D00] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{isAr ? 'جارٍ الإرسال والتحقق...' : 'Submitting and verifying...'}</span>
              </>
            ) : (
              <>
                <span>{isAr ? 'تقديم طلب الانضمام كشريك' : 'Submit provider application'}</span>
                <ArrowIcon className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
