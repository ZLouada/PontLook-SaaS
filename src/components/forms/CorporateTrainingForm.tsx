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

interface CorporateTrainingFormProps {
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
  { id: 'tvtc_khda', en: 'TVTC / KHDA Accredited', ar: 'اعتماد TVTC أو KHDA' },
  {
    id: 'hrdf_nafis',
    en: 'HRDF (Hadaf) / Nafis Eligible',
    ar: 'مؤهل لبرامج هدف أو نافس',
  },
  {
    id: 'sce_councils',
    en: 'SCE Recognized / Regional Engineering Councils',
    ar: 'معتمد لدى SCE أو الهيئات الهندسية الإقليمية',
  },
  {
    id: 'safety_codes',
    en: 'NEBOSH / ISO / OSHAD / HCIS Safety Codes',
    ar: 'معايير NEBOSH / ISO / OSHAD / HCIS للسلامة',
  },
] as const;

const COHORT_OPTIONS = [
  { id: '1_5_execs', en: '1-5', ar: '1-5' },
  { id: '6_20_team', en: '6-20', ar: '6-20' },
  { id: '21_50_dept', en: '21-50', ar: '21-50' },
  { id: '50_plus_enterprise', en: '50+', ar: '50+' },
] as const;

const TIMELINE_OPTIONS = [
  { id: 'immediate', en: 'Immediate (within 2 weeks)', ar: 'فوري (خلال أسبوعين)' },
  { id: 'within_30_days', en: 'Within 30 days', ar: 'خلال 30 يوماً' },
  { id: 'next_quarter', en: 'Next quarter (30-90 days)', ar: 'الربع القادم (30-90 يوماً)' },
  { id: 'planning', en: 'Annual budget planning', ar: 'تخطيط الميزانية السنوية' },
] as const;

const BUDGET_OPTIONS = [
  { id: 'under_10k', en: 'Under $10,000', ar: 'أقل من 10,000 دولار' },
  { id: '10k_25k', en: '$10,000 - $25,000', ar: 'من 10,000 إلى 25,000 دولار' },
  { id: '25k_50k', en: '$25,000 - $50,000', ar: 'من 25,000 إلى 50,000 دولار' },
  { id: '50k_plus', en: '$50,000+', ar: 'أكثر من 50,000 دولار' },
] as const;

const INPUT_CLASS =
  'w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors focus:border-[#FF5500] focus:ring-2 focus:ring-[#FF5500]/15';
const LABEL_CLASS =
  'mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]';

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
    <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-2.5">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF1E8] text-[#FF5500]">
          {icon}
        </span>
        <h3 className="font-heading text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
          <span className="me-1.5 font-mono text-xs font-semibold text-[#FF5500]">{step}.</span>
          {title}
        </h3>
      </div>
      {meta ? (
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400 sm:block">
          {meta}
        </span>
      ) : null}
    </div>
  );
}

export default function CorporateTrainingForm({ lang }: CorporateTrainingFormProps) {
  const isAr = getBaseLanguage(lang) === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const countryCode = getCountryCode(lang);

  const defaultCountryIndex = useMemo(() => {
    if (countryCode === 'ae') return 1;
    return 0;
  }, [countryCode]);

  const [countryIndex, setCountryIndex] = useState(defaultCountryIndex);
  const [fullName, setFullName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [city, setCity] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [accreditations, setAccreditations] = useState<string[]>([]);
  const [cohortSize, setCohortSize] = useState<string>('6_20_team');
  const [timeline, setTimeline] = useState<string>('within_30_days');
  const [budgetBand, setBudgetBand] = useState<string>('10k_25k');
  const [requirements, setRequirements] = useState('');
  const [gotcha, setGotcha] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [leadId, setLeadId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const country = COUNTRIES[countryIndex];

  const toggleAccreditation = (id: string) => {
    setAccreditations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    if (!fullName.trim() || !jobTitle.trim() || !organizationName.trim() || !city.trim()) {
      setErrorMessage(
        isAr
          ? 'يرجى إكمال الاسم الكامل والمسمى الوظيفي واسم المنشأة والمدينة.'
          : 'Please complete your full name, job title, organization name, and city.'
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

    if (gotcha) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    const reference = `PL-${Date.now().toString(36).toUpperCase()}`;

    const accreditationLabels = ACCREDITATIONS.filter((option) => accreditations.includes(option.id)).map(
      (option) => (isAr ? option.ar : option.en)
    );
    const cohortOption = COHORT_OPTIONS.find((option) => option.id === cohortSize);
    const cohortLabel = cohortOption ? (isAr ? cohortOption.ar : cohortOption.en) : cohortSize;
    const timelineOption = TIMELINE_OPTIONS.find((option) => option.id === timeline);
    const timelineLabel = timelineOption ? (isAr ? timelineOption.ar : timelineOption.en) : timeline;
    const budgetOption = BUDGET_OPTIONS.find((option) => option.id === budgetBand);
    const budgetLabel = budgetOption ? (isAr ? budgetOption.ar : budgetOption.en) : budgetBand;
    const phone = `${country.dial} ${phoneNumber}`.trim();

    const messageLines = [
      'New corporate training request',
      '',
      `Reference: ${reference}`,
      `Submitted: ${new Date().toISOString()}`,
      '',
      `Name: ${fullName}`,
      `Job title: ${jobTitle}`,
      `Work email: ${workEmail}`,
      `Organization: ${organizationName}`,
      `Country: ${country.market}`,
      `City: ${city}`,
      `Phone / WhatsApp: ${phone}`,
      '',
      `Required accreditations: ${accreditationLabels.join(', ') || 'None specified'}`,
      `Cohort size: ${cohortLabel}`,
      `Timeline: ${timelineLabel}`,
      `Budget band (USD): ${budgetLabel}`,
      '',
      'Specific requirements:',
      requirements || 'None provided',
    ];

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key:
            process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '8b61988b-d8e3-414b-a843-5ea273292bb5',
          from_name: 'PontLook Corporate Training Desk',
          subject: `New Corporate Training Request: ${organizationName} (${country.market})`,
          form_type: 'Corporate Training Request',
          reference_code: reference,
          full_name: fullName,
          name: fullName,
          job_title: jobTitle,
          work_email: workEmail,
          email: workEmail,
          organization_name: organizationName,
          company: organizationName,
          country: country.market,
          city,
          phone,
          required_accreditations: accreditationLabels.join(', ') || 'None specified',
          cohort_size: cohortLabel,
          timeline: timelineLabel,
          budget_band: `${budgetLabel} (USD)`,
          specific_requirements: requirements || 'None provided',
          submitted_at: new Date().toISOString(),
          botcheck: gotcha,
          _gotcha: gotcha,
          message: messageLines.join('\n'),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success !== true) {
        throw new Error(
          data?.message ||
            (isAr
              ? 'تعذر إرسال الطلب. يرجى التحقق من البيانات والمحاولة مرة أخرى.'
              : 'Failed to submit your request. Please verify your details and try again.')
        );
      }

      setLeadId(reference);
      setIsSubmitted(true);

      const market = country.market;
      markLeadCaptured();
      trackLeadSuccess({
        form_name: 'company_intake',
        form_id: 'company-intake-form',
        lead_type: 'training_request',
        lead_source: 'website_company_intake',
        locale: lang,
        market: inferMarket(market),
        funnel_side: 'side_a_buyer',
        dedupe_key: `intake:${reference}`,
      });
      identifyPontLookLead({
        email: workEmail,
        role: 'company',
        locale: lang,
        market,
        companyName: organizationName || undefined,
      });
      trackPontLookEvent({
        action: 'company_request_submitted',
        locale: lang,
        market,
        training_domain: accreditationLabels.length > 0 ? accreditationLabels.join(', ') : undefined,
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
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF5500]/25 bg-[#FFF1E8] text-[#FF5500]">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E8] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FF5500]">
          <Sparkles className="h-3 w-3" />
          {isAr ? 'تم استلام الطلب' : 'Request received'}
        </span>

        <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          {isAr
            ? 'جارٍ مطابقة احتياجك مع مزودين معتمدين'
            : 'Matching your requirement with accredited providers'}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
          {isAr
            ? 'يراجع فريقنا احتياجك ويتحقق من الاعتمادات المناسبة، ثم يتواصل معك عبر البريد الإلكتروني أو واتساب خلال يومي عمل.'
            : 'Our team is reviewing your requirement and verifying the right accreditations. We will follow up by email or WhatsApp within two business days.'}
        </p>

        <div className="mx-auto mt-6 max-w-md space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-start font-mono text-[11px] text-slate-500">
          <div className="flex items-center justify-between gap-3">
            <span>{isAr ? 'الرقم المرجعي' : 'Reference ID'}</span>
            <span className="font-bold text-[#0F172A]">{leadId}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span>{isAr ? 'السوق / العملة' : 'Market / Currency'}</span>
            <span className="font-bold text-[#FF5500]">{country.market} (USD)</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span>{isAr ? 'البريد الإلكتروني' : 'Contact'}</span>
            <span className="truncate font-semibold text-[#0F172A]">{workEmail}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsSubmitted(false);
            setFullName('');
            setWorkEmail('');
            setOrganizationName('');
            setPhoneNumber('');
            setRequirements('');
          }}
          className="mt-6 font-mono text-xs font-semibold text-[#FF5500] underline-offset-4 hover:underline"
        >
          {isAr ? 'تقديم طلب جديد' : 'Submit another request'}
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-col gap-2 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
            {isAr ? 'خدمة مجانية للشركات' : 'Free for companies'}
          </p>
          <h2 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
            {isAr ? 'اطلب مطابقة التدريب المؤسسي' : 'Request corporate training matches'}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500 sm:self-auto">
          <Clock className="h-3 w-3 text-[#FF5500]" />
          {isAr ? 'نحو دقيقتين' : 'About two minutes'}
        </span>
      </div>

      {errorMessage ? (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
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

        {/* 1. Enterprise and contact profile */}
        <div className="space-y-4">
          <SectionHeading
            icon={<Building2 className="h-4 w-4" />}
            step="1"
            title={isAr ? 'بيانات المنشأة وجهة الاتصال' : 'Enterprise & contact profile'}
            meta={isAr ? 'بيانات العمل' : 'Work details'}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-full-name">
                {isAr ? 'الاسم الكامل *' : 'Full name *'}
              </label>
              <input
                id="ctf-full-name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder={isAr ? 'م. سلطان القحطاني' : 'Eng. Sarah Jenkins'}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-job-title">
                {isAr ? 'المسمى الوظيفي *' : 'Job title *'}
              </label>
              <input
                id="ctf-job-title"
                type="text"
                required
                autoComplete="organization-title"
                value={jobTitle}
                onChange={(event) => setJobTitle(event.target.value)}
                placeholder={isAr ? 'مدير الموارد البشرية' : 'HR Director / HSE Lead'}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-email">
                {isAr ? 'البريد الإلكتروني للعمل *' : 'Corporate work email *'}
              </label>
              <input
                id="ctf-email"
                type="email"
                required
                autoComplete="email"
                value={workEmail}
                onChange={(event) => setWorkEmail(event.target.value)}
                placeholder="name@company.com"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-org">
                {isAr ? 'اسم المنشأة *' : 'Organization name *'}
              </label>
              <input
                id="ctf-org"
                type="text"
                required
                autoComplete="organization"
                value={organizationName}
                onChange={(event) => setOrganizationName(event.target.value)}
                placeholder={isAr ? 'شركة الطاقة والمقاولات' : 'Solar EPC & Engineering Ltd.'}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </div>

        {/* 2. Location and phone */}
        <div className="space-y-4">
          <SectionHeading
            icon={<ShieldCheck className="h-4 w-4" />}
            step="2"
            title={isAr ? 'الموقع والهاتف المباشر' : 'Location & direct phone'}
            meta={isAr ? 'التغطية' : 'Reachability'}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-country">
                {isAr ? 'الدولة *' : 'Country *'}
              </label>
              <select
                id="ctf-country"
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
              <label className={LABEL_CLASS} htmlFor="ctf-city">
                {isAr ? 'المدينة *' : 'City *'}
              </label>
              <input
                id="ctf-city"
                type="text"
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder={
                  countryCode === 'ae'
                    ? isAr
                      ? 'دبي / أبوظبي'
                      : 'Dubai / Abu Dhabi'
                    : isAr
                      ? 'الرياض / جدة / الدمام'
                      : 'Riyadh / Jeddah / Dammam'
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-phone">
                {isAr ? 'واتساب / هاتف مباشر *' : 'Direct WhatsApp / phone *'}
              </label>
              <div className="flex gap-2">
                <span
                  dir="ltr"
                  className="inline-flex shrink-0 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-xs font-semibold text-[#0F172A]"
                >
                  {country.dial}
                </span>
                <input
                  id="ctf-phone"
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

        {/* 3. Required accreditations */}
        <div className="space-y-4">
          <SectionHeading
            icon={<BadgeCheck className="h-4 w-4" />}
            step="3"
            title={isAr ? 'الاعتمادات المطلوبة لدى المزود' : 'Required provider accreditations'}
            meta={isAr ? 'اختر كل ما ينطبق' : 'Select all that apply'}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ACCREDITATIONS.map((option) => {
              const isChecked = accreditations.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => toggleAccreditation(option.id)}
                  aria-pressed={isChecked}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-start transition-colors ${
                    isChecked
                      ? 'border-[#FF5500] bg-[#FFF1E8] text-[#0F172A]'
                      : 'border-[#E2E8F0] bg-white text-slate-600 hover:border-[#FF5500]/40'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      isChecked ? 'border-[#FF5500] bg-[#FF5500]' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isChecked ? <CheckCircle2 className="h-3.5 w-3.5 text-white" /> : null}
                  </span>
                  <span className="text-xs leading-snug sm:text-[13px]">
                    {isAr ? option.ar : option.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Cohort, timeline, budget */}
        <div className="space-y-4">
          <SectionHeading
            icon={<Clock className="h-4 w-4" />}
            step="4"
            title={isAr ? 'نطاق المجموعة والجدول والميزانية' : 'Cohort scope, timeline & budget'}
            meta={isAr ? 'العملة: USD' : 'Currency: USD'}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-cohort">
                {isAr ? 'حجم المجموعة *' : 'Cohort size *'}
              </label>
              <select
                id="ctf-cohort"
                value={cohortSize}
                onChange={(event) => setCohortSize(event.target.value)}
                className={INPUT_CLASS}
              >
                {COHORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {isAr ? option.ar : option.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-timeline">
                {isAr ? 'موعد البدء *' : 'Start timeline *'}
              </label>
              <select
                id="ctf-timeline"
                value={timeline}
                onChange={(event) => setTimeline(event.target.value)}
                className={INPUT_CLASS}
              >
                {TIMELINE_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {isAr ? option.ar : option.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="ctf-budget">
                {isAr ? 'نطاق الميزانية (USD) *' : 'Budget band (USD) *'}
              </label>
              <select
                id="ctf-budget"
                value={budgetBand}
                onChange={(event) => setBudgetBand(event.target.value)}
                className={INPUT_CLASS}
              >
                {BUDGET_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {isAr ? option.ar : option.en}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="ctf-requirements">
              {isAr ? 'متطلبات محددة أو تحديات تدريبية' : 'Specific requirements or workforce challenges'}
            </label>
            <textarea
              id="ctf-requirements"
              rows={3}
              value={requirements}
              onChange={(event) => setRequirements(event.target.value)}
              placeholder={
                isAr
                  ? 'مثال: نحتاج لتأهيل 15 مهندساً في مشاريع الطاقة الشمسية واجتياز اختبارات السلامة قبل التعيين الميداني.'
                  : 'Example: Need 15 engineers certified for solar EPC site mobilization under Mostadam and HCIS standards.'
              }
              className={`${INPUT_CLASS} resize-y`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF5500]" />
            {isAr ? 'مجاني للشركات · تعامل سري بالبيانات' : 'Free for companies · Confidential handling'}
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
                <span>{isAr ? 'إرسال طلب التدريب (مجاناً)' : 'Submit training request (free)'}</span>
                <ArrowIcon className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
