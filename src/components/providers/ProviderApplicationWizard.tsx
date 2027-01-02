'use client';

import React, { useState } from 'react';
import WorkEmailField from '@/components/funnel/WorkEmailField';
import { workEmailSchema } from '@/lib/workEmail';
import Link from 'next/link';
import { ArrowRight, Video, MapPin, Layers } from '@/components/icons';
import { Seal } from '@/components/shared/Signal';
import CountryFlag from '@/components/shared/CountryFlag';
import {
  identifyPontLookLead,
  inferMarket,
  markLeadCaptured,
  trackLeadSuccess,
  trackPontLookEvent,
} from '@/lib/analytics';
import { submitIntake } from '@/actions/submitIntake';
import { Question, Choice, FieldGroup, Options } from '@/components/funnel/IntakeControls';
import { StepNavigation } from '@/components/wizard/fields';
import IntakeProgress from '@/components/funnel/IntakeProgress';
import {
  formCard,
  intakeShell,
  intakePanel,
  fieldLabel,
  inputNormal,
  primaryButton,
  secondaryButton,
} from '@/components/funnel/formStyles';

interface ProviderApplicationWizardProps {
  lang: string;
  isAr: boolean;
}

const STEP_META = [
  { en: 'Organization', ar: 'المنشأة' },
  { en: 'Capabilities', ar: 'القدرات' },
  { en: 'Markets & Scale', ar: 'الأسواق والحجم' },
  { en: 'Contact', ar: 'التواصل' },
];

const DOMAINS_EN = [
  'Executive Leadership & Strategy',
  'Artificial Intelligence & Digital Skills',
  'Sales & Commercial Performance',
  'QHSE, Safety & Industrial Standards',
  'Banking, Finance & Risk Compliance',
  'Customer Experience & Service Excellence',
  'Saudization & National Workforce Enablement',
  'Project Management & Agile Operations',
];

const DOMAINS_AR = [
  'القيادة التنفيذية والاستراتيجية',
  'الذكاء الاصطناعي والمهارات الرقمية',
  'مبيعات وأداء الفرق التجارية',
  'السلامة والصحة المهنية والمعايير الصناعية',
  'المالية والمصرفية والامتثال',
  'تجربة العملاء والتميز المؤسسي',
  'برامج التوطين وتأهيل الكفاءات الوطنية',
  'إدارة المشاريع والتحول المؤسسي',
];

const DELIVERY_MODES_EN = [
  {
    id: 'in_person',
    label: 'In Person Onsite',
    description: 'Delivered at client premises or a dedicated venue.',
  },
  { id: 'virtual', label: 'Virtual Live Interactive', description: 'Live instructor-led sessions online.' },
  { id: 'blended', label: 'Blended Executive Format', description: 'Combined in-person and live online modules.' },
];

const DELIVERY_MODES_AR = [
  { id: 'in_person', label: 'تدريب حضوري مباشر', description: 'يُقدَّم في مقر العميل أو قاعة مخصصة.' },
  { id: 'virtual', label: 'تدريب افتراضي تفاعلي', description: 'جلسات مباشرة عبر الإنترنت بقيادة مدرب.' },
  { id: 'blended', label: 'تدريب مدمج هجين', description: 'يجمع بين اللقاءات الحضورية والجلسات الرقمية.' },
];

const DELIVERY_ICONS: Record<string, typeof MapPin> = {
  in_person: MapPin,
  virtual: Video,
  blended: Layers,
};

const GCC_MARKETS_EN = [
  'Saudi Arabia (Riyadh, Eastern Province, Jeddah)',
  'United Arab Emirates (Dubai, Abu Dhabi)',
  'Qatar',
  'Kuwait',
  'Bahrain & Oman',
];

const GCC_MARKETS_AR = [
  'المملكة العربية السعودية (الرياض، الشرقية، جدة)',
  'الإمارات العربية المتحدة (دبي، أبوظبي)',
  'دولة قطر',
  'دولة الكويت',
  'البحرين وسلطنة عمان',
];

// Map each market label (EN index) to its flag code(s)
const MARKET_FLAG_CODES: Record<number, string[]> = {
  0: ['SA'],
  1: ['AE'],
  2: ['QA'],
  3: ['KW'],
  4: ['BH', 'OM'],
};

const YEARS_OPTIONS_EN = [
  { value: 'under_2', label: 'Under 2' },
  { value: '2_to_5', label: '2–5' },
  { value: '5_to_10', label: '5–10' },
  { value: '10_plus', label: '10+' },
];

const YEARS_OPTIONS_AR = [
  { value: 'under_2', label: 'أقل من سنتين' },
  { value: '2_to_5', label: 'من 2 إلى 5 سنوات' },
  { value: '5_to_10', label: 'من 5 إلى 10 سنوات' },
  { value: '10_plus', label: 'أكثر من 10 سنوات' },
];

const COHORT_OPTIONS_EN = [
  { value: 'exec_1_5', label: 'Executive 1 to 5 Leaders', sublabel: 'C-suite and senior leadership cohorts' },
  { value: 'dept_6_20', label: 'Department Teams 6 to 20 Participants', sublabel: 'Focused team upskilling' },
  { value: 'cross_20_50', label: 'Cross Functional 20 to 50 Participants', sublabel: 'Multi-department programs' },
  { value: 'large_50_plus', label: 'Large Scale 50+ Workforce', sublabel: 'Enterprise-wide rollouts' },
];

const COHORT_OPTIONS_AR = [
  { value: 'exec_1_5', label: 'قيادات تنفيذية 1 إلى 5', sublabel: 'الإدارة العليا والقيادات' },
  { value: 'dept_6_20', label: 'فرق وأقسام 6 إلى 20 مشاركاً', sublabel: 'تطوير فريق أو إدارة محددة' },
  { value: 'cross_20_50', label: 'إدارات مشتركة 20 إلى 50 مشاركاً', sublabel: 'برامج متعددة الإدارات' },
  { value: 'large_50_plus', label: 'كوادر ومجموعات كبرى 50 فأكثر', sublabel: 'تعميم على مستوى المنشأة' },
];

const REFERRAL_OPTIONS_EN = [
  'LinkedIn',
  'Executive Referral',
  'Google Search',
  'Industry Conference or Event',
  'Other',
];

const REFERRAL_OPTIONS_AR = [
  'لينكد إن',
  'توصية من زميل أو شريك أعمال',
  'محرك بحث جوجل',
  'مؤتمر أو فعالية متخصصة',
  'مصدر آخر',
];

const REFERRAL_KEYS = REFERRAL_OPTIONS_EN;

export default function ProviderApplicationWizard({ lang, isAr }: ProviderApplicationWizardProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailAttempted, setEmailAttempted] = useState(false);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const [applicationRef, setApplicationRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    // Step 1: Organization & Identity
    companyName: '',
    website: '',
    fullName: '',
    role: '',
    yearsInBusiness: '2_to_5',

    // Step 2: Capabilities
    specialties: [] as string[],
    deliveryModes: ['in_person'] as string[],

    // Step 3: Markets & Scale
    markets: [isAr ? GCC_MARKETS_AR[0] : GCC_MARKETS_EN[0]],
    cohortScale: 'dept_6_20',
    differentiators: '',

    // Step 4: Contact & Verification
    businessEmail: '',
    phone: '',
    referralSource: 'LinkedIn',
    agreementConfirmed: false,

    // Honeypot
    _gotcha: '',
  });

  const domains = isAr ? DOMAINS_AR : DOMAINS_EN;
  const deliveryModes = isAr ? DELIVERY_MODES_AR : DELIVERY_MODES_EN;
  const gccMarkets = isAr ? GCC_MARKETS_AR : GCC_MARKETS_EN;
  const yearsOptions = isAr ? YEARS_OPTIONS_AR : YEARS_OPTIONS_EN;
  const cohortOptions = isAr ? COHORT_OPTIONS_AR : COHORT_OPTIONS_EN;
  const referralOptions = isAr ? REFERRAL_OPTIONS_AR : REFERRAL_OPTIONS_EN;

  const toggleSpecialty = (domain: string) => {
    setFormData((prev) => {
      const exists = prev.specialties.includes(domain);
      const next = exists ? prev.specialties.filter((item) => item !== domain) : [...prev.specialties, domain];
      return { ...prev, specialties: next };
    });
  };

  const toggleDeliveryMode = (id: string) => {
    setFormData((prev) => {
      const exists = prev.deliveryModes.includes(id);
      if (exists && prev.deliveryModes.length === 1) return prev; // keep at least one
      const next = exists ? prev.deliveryModes.filter((item) => item !== id) : [...prev.deliveryModes, id];
      return { ...prev, deliveryModes: next };
    });
  };

  const toggleMarket = (market: string) => {
    setFormData((prev) => {
      const exists = prev.markets.includes(market);
      if (exists && prev.markets.length === 1) return prev; // keep at least one
      const next = exists ? prev.markets.filter((item) => item !== market) : [...prev.markets, market];
      return { ...prev, markets: next };
    });
  };

  const handleNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage('');

    // Step validations
    if (step === 1) {
      if (!formData.companyName.trim()) {
        setErrorMessage(isAr ? 'يرجى إدخال اسم المنشأة التدريبية' : 'Please enter your organization name');
        return;
      }
      if (!formData.fullName.trim()) {
        setErrorMessage(isAr ? 'يرجى إدخال الاسم الكامل' : 'Please enter your full name');
        return;
      }
      if (!formData.role.trim()) {
        setErrorMessage(isAr ? 'يرجى إدخال المسمى الوظيفي' : 'Please enter your job role or title');
        return;
      }
    }

    if (step === 2) {
      if (formData.specialties.length === 0) {
        setErrorMessage(
          isAr ? 'يرجى اختيار تخصص تدريبي واحد على الأقل' : 'Please select at least one training specialty'
        );
        return;
      }
    }

    if (step === 3) {
      if (formData.markets.length === 0) {
        setErrorMessage(
          isAr ? 'يرجى اختيار سوق خليجي واحد على الأقل' : 'Please select at least one target market'
        );
        return;
      }
    }

    if (step < 4) {
      const stepNames = ['Organization & Identity', 'Capabilities', 'Markets & Scale', 'Contact Details'];
      trackPontLookEvent({
        action: 'intake_step_completed',
        locale: lang,
        role: 'provider',
        step_number: step,
        step_name: stepNames[step - 1] || `Step ${step}`,
      });

      setStep((s) => s + 1);
      document.getElementById('provider-intake')?.scrollIntoView({ block: 'start' });
    }
  };

  const handleBack = () => {
    setErrorMessage('');
    if (step > 1) {
      setStep((s) => s - 1);
      document.getElementById('provider-intake')?.scrollIntoView({ block: 'start' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    setEmailAttempted(true);
    if (!workEmailSchema.safeParse(formData.businessEmail).success) {
      emailRef.current?.focus();
      return;
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setErrorMessage(
        isAr ? 'يرجى إدخال رقم هاتف أو واتساب صحيح' : 'Please enter a valid phone or WhatsApp number'
      );
      return;
    }

    if (!formData.agreementConfirmed) {
      setErrorMessage(
        isAr ? 'يرجى تأكيد صحة المعلومات للمتابعة' : 'Please confirm the information is accurate to proceed'
      );
      return;
    }

    if (formData._gotcha) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);

    const ref = `PL PRV ${Date.now().toString(36).toUpperCase()}`;
    setApplicationRef(ref);

    const payload = {
      form_type: 'Training Provider Partnership Application',
      company_name: formData.companyName,
      website: formData.website || 'N/A',
      full_name: formData.fullName,
      role: formData.role,
      years_in_business: formData.yearsInBusiness,
      specialties: formData.specialties.join(', '),
      delivery_modes: formData.deliveryModes.join(', '),
      markets: formData.markets.join(', '),
      cohort_scale: formData.cohortScale,
      differentiators: formData.differentiators || 'None specified',
      email: formData.businessEmail.trim(),
      phone: formData.phone,
      referral_source: formData.referralSource,
      reference_code: ref,
      _gotcha: formData._gotcha,
    };

    try {
      const result = await submitIntake(payload);

      if (result.success) {
        setIsSubmitted(true);
        identifyPontLookLead({
          email: formData.businessEmail.trim(),
          role: 'provider',
          locale: lang,
          market: formData.markets.join(', ') || undefined,
          companyName: formData.companyName || undefined,
        });
        trackPontLookEvent({
          action: 'provider_application_submitted',
          locale: lang,
          market: formData.markets.join(', ') || undefined,
        });
        markLeadCaptured();
        trackLeadSuccess({
          form_name: 'provider_application',
          form_id: 'provider-application-form',
          lead_type: 'provider_application',
          lead_source: 'website_provider_form',
          locale: lang,
          market: inferMarket(formData.markets.join(', ') || lang),
          funnel_side: 'side_b_provider',
          dedupe_key: `provider:${ref}`,
        });
        window.scrollTo({ top: 100, behavior: 'smooth' });
      } else {
        const msg = isAr
          ? 'تعذر إرسال الطلب. يرجى التحقق من البيانات والمحاولة مرة أخرى.'
          : 'Submission failed. Please verify your details and try again.';
        setErrorMessage(msg);
      }
    } catch (err) {
      console.error('Provider application submission error:', err);
      setErrorMessage(
        isAr
          ? 'حدث خطأ في الاتصال بالشبكة. يرجى إعادة المحاولة.'
          : 'Network connection issue. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14" dir={isAr ? 'rtl' : 'ltr'}>
        <div className={`${formCard} p-8 text-center sm:p-12`}>
          <div className="mb-6 flex justify-center">
            <Seal size={56} tone="orange" label={applicationRef || undefined} />
          </div>

          <h3 className="mb-3 font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
            {isAr ? 'تم استلام طلب الشراكة بنجاح' : 'Partner Application Received'}
          </h3>

          <p className="mx-auto mb-8 max-w-lg font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {isAr
              ? 'شكراً لكم. سيراجع فريقنا بيانات مؤسستكم ونتواصل معكم عبر البريد أو واتساب لمناقشة الخطوات التالية.'
              : 'Thank you for applying. Our team will review your organisation’s details and contact you by email or WhatsApp to discuss next steps.'}
          </p>

          {/* Next steps */}
          <div className="mb-8 space-y-4 rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5 text-start sm:p-6">
            <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-neutral-500">
              {isAr ? 'الخطوات التالية' : 'Next steps'}
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C00] font-sans text-xs font-bold text-white">
                1
              </span>
              <div>
                <div className="font-sans text-sm font-semibold text-[#0B0B0C]">
                  {isAr ? 'مراجعة الطلب' : 'Application review'}
                </div>
                <div className="mt-0.5 font-sans text-xs text-neutral-600">
                  {isAr
                    ? 'نراجع المعلومات التي شاركتموها عن مؤسستكم وخدماتها.'
                    : 'We review the information you shared about your organisation and services.'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white font-sans text-xs font-bold text-neutral-600">
                2
              </span>
              <div>
                <div className="font-sans text-sm font-semibold text-[#0B0B0C]">
                  {isAr ? 'متابعة أولية' : 'Follow-up conversation'}
                </div>
                <div className="mt-0.5 font-sans text-xs text-neutral-600">
                  {isAr
                    ? 'نتواصل معكم لمناقشة مجالات التدريب وقدرة التنفيذ.'
                    : 'We contact you to discuss your training areas and delivery capacity.'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white font-sans text-xs font-bold text-neutral-600">
                3
              </span>
              <div>
                <div className="font-sans text-sm font-semibold text-[#0B0B0C]">
                  {isAr ? 'الخطوات التالية' : 'Next steps'}
                </div>
                <div className="mt-0.5 font-sans text-xs text-neutral-600">
                  {isAr
                    ? 'إذا كان هناك توافق مع طلبات الشركات، نوضح كيفية التواصل والرسوم.'
                    : 'If there is a fit with company requests, we explain how introductions and fees work.'}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={`/${lang}/for-providers`} className={`${primaryButton} w-full sm:w-auto`}>
              <span>{isAr ? 'العودة لصفحة مزودي التدريب' : 'Return to Providers Overview'}</span>
              <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
            </Link>

            <Link href={`/${lang}`} className={`${secondaryButton} w-full sm:w-auto`}>
              <span>{isAr ? 'الصفحة الرئيسية' : 'Homepage'}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const t = (en: string, ar: string) => (isAr ? ar : en);
  const details = [
    [
      'company',
      'companyName',
      t('Organization name', 'اسم المؤسسة'),
      'organization',
      t('Your company or academy', 'اسم الشركة أو الأكاديمية'),
    ],
    ['website', 'website', t('Website or portfolio', 'الموقع أو ملف الأعمال'), 'url', 'https://'],
    [
      'fullname',
      'fullName',
      t('Full name', 'الاسم الكامل'),
      'name',
      t('First and last name', 'الاسم الشخصي والعائلي'),
    ],
    [
      'role',
      'role',
      t('Job title', 'المسمى الوظيفي'),
      'organization-title',
      t('e.g. Training director', 'مثلاً مدير التدريب'),
    ],
  ] as const;

  const renderDetail = ([id, key, label, autoComplete, placeholder]: (typeof details)[number]) => (
    <label key={key} className={fieldLabel}>
      {label}
      {key === 'website' && <span className="ms-2 text-xs text-neutral-500">{t('Optional', 'اختياري')}</span>}
      <input
        id={`provider-${id}`}
        name={key}
        autoComplete={autoComplete}
        required={key !== 'website'}
        inputMode={key === 'website' ? 'url' : 'text'}
        dir={key === 'website' ? 'ltr' : undefined}
        maxLength={key === 'fullName' ? 200 : 5000}
        placeholder={placeholder}
        value={formData[key]}
        className={`${inputNormal} mt-2 font-normal`}
        onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
      />
    </label>
  );

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} id="provider-intake" className={intakeShell}>
      <IntakeProgress
        step={step}
        labels={STEP_META.map((meta) => t(meta.en, meta.ar))}
        isAr={isAr}
        note={t('No upfront fees', 'لا رسوم مسبقة')}
      />
      <form
        noValidate
        onSubmit={step === 4 ? handleSubmit : handleNext}
        id="provider-application-form"
        className={`${intakePanel} space-y-7`}
      >
        {step === 1 && (
          <>
            <Question
              title={t('Introduce your organization', 'عرّفنا بمؤسستكم')}
              hint={t(
                'Tell us who you represent and who will handle training requests.',
                'أخبرنا عن مؤسستكم ومن سيتولى متابعة طلبات التدريب.'
              )}
            />
            <FieldGroup
              title={t('Organization', 'المؤسسة')}
              note={t('Use the name clients know you by.', 'استخدم الاسم الذي يعرفكم به عملاؤكم.')}
            >
              <div className="grid gap-4 sm:grid-cols-2">{details.slice(0, 2).map(renderDetail)}</div>
            </FieldGroup>
            <FieldGroup
              title={t('Primary contact', 'مسؤول التواصل')}
              note={t('We’ll ask for your work email at the end.', 'سنطلب بريد العمل في الخطوة الأخيرة.')}
            >
              <div className="grid gap-4 sm:grid-cols-2">{details.slice(2).map(renderDetail)}</div>
            </FieldGroup>
            <FieldGroup title={t('Years in corporate training', 'سنوات التدريب المؤسسي')}>
              <div className="grid grid-cols-2 gap-1 rounded-2xl bg-[#F4F3EF] p-1 sm:grid-cols-4">
                {yearsOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    aria-pressed={formData.yearsInBusiness === opt.value}
                    onClick={() => setFormData({ ...formData, yearsInBusiness: opt.value })}
                    className="min-h-11 rounded-xl px-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-white/60 aria-pressed:bg-[#0B0B0C] aria-pressed:text-white"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </FieldGroup>
          </>
        )}
        {step === 2 && (
          <>
            <Question
              title={t('What do you teach?', 'ما مجالات تخصصكم؟')}
              hint={t(
                'Choose the subjects and formats you offer to corporate teams.',
                'اختر المجالات وطرق التدريب التي تقدمونها لفرق الشركات.'
              )}
            />
            <FieldGroup
              title={t('Specialties', 'التخصصات')}
              note={t('Choose all that apply.', 'يمكن اختيار أكثر من مجال.')}
            >
              <div className="grid gap-2 sm:grid-cols-2">
                {domains.map((domain) => (
                  <Choice
                    key={domain}
                    multiple
                    selected={formData.specialties.includes(domain)}
                    onClick={() => toggleSpecialty(domain)}
                  >
                    {domain}
                  </Choice>
                ))}
              </div>
            </FieldGroup>
            <FieldGroup
              title={t('Delivery formats', 'طرق التدريب')}
              note={t('Select at least one.', 'اختر طريقة واحدة على الأقل.')}
            >
              <div className="grid gap-2">
                {deliveryModes.map((mode) => {
                  const Icon = DELIVERY_ICONS[mode.id];
                  return (
                    <Choice
                      key={mode.id}
                      multiple
                      icon={<Icon size={20} className="shrink-0" />}
                      selected={formData.deliveryModes.includes(mode.id)}
                      onClick={() => toggleDeliveryMode(mode.id)}
                    >
                      {mode.label}
                      <span className="mt-1 block text-xs font-normal text-neutral-600">{mode.description}</span>
                    </Choice>
                  );
                })}
              </div>
            </FieldGroup>
          </>
        )}
        {step === 3 && (
          <>
            <Question
              title={t('Where can you deliver training?', 'أين يمكنكم تقديم التدريب؟')}
              hint={t(
                'Choose your markets and the group size you usually teach.',
                'حدد الأسواق التي تعملون فيها والحجم المعتاد للمجموعات.'
              )}
            />
            <FieldGroup
              title={t('GCC markets', 'أسواق الخليج')}
              note={t('Choose all that apply.', 'يمكن اختيار أكثر من سوق.')}
            >
              <div className="grid gap-2">
                {gccMarkets.map((market, i) => (
                  <Choice
                    key={market}
                    multiple
                    selected={formData.markets.includes(market)}
                    onClick={() => toggleMarket(market)}
                    icon={
                      <span className="flex gap-1">
                        {MARKET_FLAG_CODES[i].map((code) => (
                          <CountryFlag key={code} code={code} className="h-4 w-6 rounded-sm" />
                        ))}
                      </span>
                    }
                  >
                    {market}
                  </Choice>
                ))}
              </div>
            </FieldGroup>
            <FieldGroup title={t('Typical group size', 'حجم المجموعة المعتاد')}>
              <Options
                items={cohortOptions.map((o) => ({ id: o.value, label: o.label, hint: o.sublabel }))}
                value={formData.cohortScale}
                onSelect={(cohortScale) => setFormData({ ...formData, cohortScale })}
              />
            </FieldGroup>
            <FieldGroup title={t('Credentials', 'الاعتمادات')} note={t('Optional', 'اختياري')}>
              <label className={fieldLabel}>
                {t('Accreditations or past clients', 'أبرز الاعتمادات أو العملاء السابقين')}
                <textarea
                  rows={3}
                  className={`${inputNormal} mt-2 font-normal`}
                  maxLength={5000}
                  value={formData.differentiators}
                  onChange={(e) => setFormData({ ...formData, differentiators: e.target.value })}
                />
              </label>
            </FieldGroup>
          </>
        )}
        {step === 4 && (
          <>
            <Question
              title={t('How can we reach you?', 'كيف نتواصل معكم؟')}
              hint={t('We’ll contact you after reviewing your application.', 'سنتواصل معكم بعد مراجعة طلبكم.')}
            />
            <FieldGroup title={t('Contact details', 'بيانات التواصل')}>
              <div className="grid gap-5">
                <WorkEmailField
                  ref={emailRef}
                  id="provider-email"
                  isAr={isAr}
                  value={formData.businessEmail}
                  showError={emailAttempted}
                  onChange={(businessEmail) => setFormData({ ...formData, businessEmail })}
                />
                <label className={fieldLabel}>
                  {t('Phone or WhatsApp with country code', 'الهاتف أو واتساب مع رمز الدولة')}
                  <input
                    id="provider-phone"
                    autoComplete="tel"
                    type="tel"
                    dir="ltr"
                    required
                    placeholder="+966 50 123 4567"
                    className={`${inputNormal} mt-2 font-normal`}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </label>
              </div>
            </FieldGroup>
            <FieldGroup title={t('One last detail', 'معلومة أخيرة')}>
              <label className={fieldLabel}>
                {t('How did you hear about PontLook?', 'كيف سمعتم عن بونت لوك؟')}
                <select
                  id="provider-referral"
                  value={formData.referralSource}
                  onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
                  className={`${inputNormal} mt-2 font-normal`}
                >
                  {referralOptions.map((opt, i) => (
                    <option key={opt} value={REFERRAL_KEYS[i]}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </FieldGroup>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#FAFAF8] p-4 text-sm leading-relaxed">
              <input
                type="checkbox"
                className="mt-0.5 size-5 shrink-0 accent-[#FF5C00]"
                checked={formData.agreementConfirmed}
                onChange={(e) => setFormData({ ...formData, agreementConfirmed: e.target.checked })}
              />
              {t(
                'I confirm that the information provided is accurate and that our organisation can deliver corporate training programs.',
                'أؤكد أن المعلومات المقدمة صحيحة وأن مؤسستنا قادرة على تقديم برامج التدريب المؤسسي.'
              )}
            </label>
          </>
        )}
        {errorMessage && (
          <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
            {errorMessage}
          </p>
        )}
        <StepNavigation
          onBack={step > 1 ? handleBack : undefined}
          backLabel={t('Back', 'السابق')}
          nextLabel={step === 4 ? t('Submit application', 'إرسال الطلب') : t('Continue', 'متابعة')}
          submittingLabel={t('Submitting…', 'جارٍ الإرسال…')}
          isSubmitting={isSubmitting}
          submissionLocale={step === 4 ? lang : undefined}
        />
      </form>
    </div>
  );
}
