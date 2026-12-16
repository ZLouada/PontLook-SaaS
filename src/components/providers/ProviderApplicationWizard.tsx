'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  Phone,
  Mail,
  Check,
  Video,
  MapPin,
  Layers,
  Building2,
  User,
  Briefcase,
} from '@/components/icons';
import { Seal } from '@/components/shared/Signal';
import CountryFlag from '@/components/shared/CountryFlag';
import { identifyPontLookLead, inferMarket, markLeadCaptured, trackLeadSuccess, trackPontLookEvent } from '@/lib/analytics';
import { submitWeb3Form } from '@/lib/web3forms';
import {
  formCard,
  eyebrowClass,
  fieldLabel,
  inputNormal,
  choiceCard,
  checkBubble,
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
  { id: 'in_person', label: 'In Person Onsite', description: 'Delivered at client premises or a dedicated venue.' },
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
  { value: 'under_2', label: 'Less than 2 years' },
  { value: '2_to_5', label: '2 to 5 years' },
  { value: '5_to_10', label: '5 to 10 years' },
  { value: '10_plus', label: '10+ years' },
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
    markets: ['Saudi Arabia (Riyadh, Eastern Province, Jeddah)'] as string[],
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
          isAr
            ? 'يرجى اختيار تخصص تدريبي واحد على الأقل'
            : 'Please select at least one training specialty'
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
      const stepNames = [
        'Organization & Identity',
        'Capabilities',
        'Markets & Scale',
        'Contact & Verification',
      ];
      trackPontLookEvent({
        action: 'intake_step_completed',
        locale: lang,
        role: 'provider',
        step_number: step,
        step_name: stepNames[step - 1] || `Step ${step}`,
      });

      setStep((s) => s + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrorMessage('');
    if (step > 1) {
      setStep((s) => s - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.businessEmail.trim() || !formData.businessEmail.includes('@')) {
      setErrorMessage(isAr ? 'يرجى إدخال بريد عمل رسمي صحيح' : 'Please enter a valid work email address');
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
        isAr
          ? 'يرجى تأكيد الجاهزية والاعتماد لمتابعة الطلب'
          : 'Please confirm trainer capacity and credentials to proceed'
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
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '8b61988b-d8e3-414b-a843-5ea273292bb5',
      from_name: 'PontLook Provider Qualification Desk',
      subject: `New Provider Application: ${formData.companyName} (${formData.fullName}) · ${ref}`,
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
      business_email: formData.businessEmail,
      email: formData.businessEmail,
      phone: formData.phone,
      referral_source: formData.referralSource,
      reference_code: ref,
      submitted_at: new Date().toISOString(),
      _gotcha: formData._gotcha,
    };

    try {
      const result = await submitWeb3Form(payload);

      if (result.success) {
        setIsSubmitted(true);
        identifyPontLookLead({
          email: formData.businessEmail,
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
        const msg = result.message || (isAr ? 'تعذر إرسال الطلب. يرجى التحقق من البيانات والمحاولة مرة أخرى.' : 'Submission failed. Please verify your details and try again.');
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

          <h2 className="mb-3 font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
            {isAr ? 'تم استلام طلب الشراكة بنجاح' : 'Partner Application Received'}
          </h2>

          <p className="mx-auto mb-8 max-w-lg font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {isAr
              ? 'شكراً لكم. يقوم فريق الشراكات بمراجعة بيانات مؤسستكم التدريبية، وسنتواصل معكم عبر البريد والواتساب خلال يومي عمل لجدولة مكالمة التأهيل وبدء استقبال الفرص.'
              : 'Thank you for applying. Our partnerships team is reviewing your profile and credentials. We will reach out via email and WhatsApp within 2 business days to schedule your qualification call.'}
          </p>

          {/* Roadmap */}
          <div className="mb-8 space-y-4 rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5 text-start sm:p-6">
            <div className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-neutral-500">
              {isAr ? 'مسار التأهيل والاعتماد' : 'Qualification Roadmap'}
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5C00] font-sans text-xs font-bold text-white">
                1
              </span>
              <div>
                <div className="font-sans text-sm font-semibold text-[#0B0B0C]">
                  {isAr ? 'مراجعة الاعتمادات وسجل التدريب' : 'Faculty & Credential Verification'}
                </div>
                <div className="mt-0.5 font-sans text-xs text-neutral-600">
                  {isAr ? 'خلال يومي عمل كحد أقصى' : 'Completed within 2 business days'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white font-sans text-xs font-bold text-neutral-600">
                2
              </span>
              <div>
                <div className="font-sans text-sm font-semibold text-[#0B0B0C]">
                  {isAr ? 'مكالمة التعارف والتوافق 20 دقيقة' : '20 Minute Alignment Consultation'}
                </div>
                <div className="mt-0.5 font-sans text-xs text-neutral-600">
                  {isAr
                    ? 'تحديد مجالات التركيز والميزانيات المستهدفة'
                    : 'Target budget tiers and industry preferences alignment'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white font-sans text-xs font-bold text-neutral-600">
                3
              </span>
              <div>
                <div className="font-sans text-sm font-semibold text-[#0B0B0C]">
                  {isAr ? 'تفعيل العضوية واستقبال الفرص' : 'Network Activation & Lead Delivery'}
                </div>
                <div className="mt-0.5 font-sans text-xs text-neutral-600">
                  {isAr
                    ? 'استلام بيانات أصحاب القرار للشركات المهتمة'
                    : 'Receive verified decision maker opportunities directly'}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`/${lang}/for-providers`}
              className={`${primaryButton} w-full sm:w-auto`}
            >
              <span>{isAr ? 'العودة لصفحة مزودي التدريب' : 'Return to Providers Overview'}</span>
              <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
            </Link>

            <Link
              href={`/${lang}`}
              className={`${secondaryButton} w-full sm:w-auto`}
            >
              <span>{isAr ? 'الصفحة الرئيسية' : 'Homepage'}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-12" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Top Bar Navigation */}
      <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
        <Link
          href={`/${lang}/for-providers`}
          className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-neutral-600 transition-colors hover:text-[#0B0B0C]"
        >
          <ArrowLeft size={15} className={isAr ? 'rotate-180' : ''} />
          <span>{isAr ? 'العودة إلى نظرة عامة' : 'Back to Providers Overview'}</span>
        </Link>

        <span className="rounded-full border border-neutral-200 bg-white px-3 py-1 font-sans text-xs font-semibold text-neutral-600">
          {isAr ? `الخطوة ${step} من 4` : `Step ${step} of 4`}
        </span>
      </div>

      {/* Stepper */}
      <div className="mb-6 grid grid-cols-4 gap-2">
        {STEP_META.map((meta, index) => {
          const stepNumber = index + 1;
          const isComplete = stepNumber < step;
          const isCurrent = stepNumber === step;
          return (
            <div key={meta.en} className="space-y-1.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isComplete || isCurrent ? 'bg-[#FF5C00]' : 'bg-transparent'
                  }`}
                  style={{ width: isComplete || isCurrent ? '100%' : '0%' }}
                />
              </div>
              <span
                className={`hidden font-sans text-[11px] font-semibold sm:block ${
                  isCurrent ? 'text-[#0B0B0C]' : isComplete ? 'text-neutral-600' : 'text-neutral-400'
                }`}
              >
                {isAr ? meta.ar : meta.en}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Card Container */}
      <div id="provider-application-form" className={`${formCard} p-5 sm:p-10`}>
        {/* Step 1: Organization & Identity */}
        {step === 1 && (
          <div>
            <div className="mb-6 sm:mb-8">
              <span className={eyebrowClass}>
                {isAr ? 'الخطوة 1 · معلومات المنشأة' : 'Step 1 · Basic information'}
              </span>
              <h1 className="mt-3 font-heading text-2xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-3xl">
                {isAr ? 'معلومات عن مؤسستكم التدريبية' : 'Tell us about your training organization'}
              </h1>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'نتعاون مع المعاهد التدريبية المعتمدة ومراكز التدريب المتخصصة لتزويدهم بعملاء مؤسسيين مؤهلين.'
                  : 'We partner with accredited boutique academies and enterprise training institutions across the GCC.'}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="provider-company" className={`${fieldLabel} mb-2`}>
                  {isAr ? 'اسم الشركة أو المعهد التدريبي' : 'Company or Institute Name'}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  id="provider-company"
                  type="text"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder={
                    isAr ? 'مثال: أكاديمية المستقبل للتدريب والتطوير' : 'e.g. Apex Executive Academy'
                  }
                  className={inputNormal}
                />
              </div>

              <div>
                <label htmlFor="provider-website" className={`${fieldLabel} mb-2`}>
                  {isAr ? 'الموقع الإلكتروني أو الملف التعريفي' : 'Website or Portfolio Link'}
                </label>
                <input
                  id="provider-website"
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://..."
                  className={inputNormal}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="provider-fullname" className={`${fieldLabel} mb-2`}>
                    {isAr ? 'الاسم الكامل لمسؤول التواصل' : 'Your Full Name'}{' '}
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-neutral-400">
                      <User size={18} />
                    </div>
                    <input
                      id="provider-fullname"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={isAr ? 'الاسم الثلاثي' : 'e.g. Tariq Al Mansoor'}
                      className={`${inputNormal} ps-11`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="provider-role" className={`${fieldLabel} mb-2`}>
                    {isAr ? 'المسمى الوظيفي' : 'Your Job Title / Seniority'}{' '}
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-neutral-400">
                      <Briefcase size={18} />
                    </div>
                    <input
                      id="provider-role"
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder={
                        isAr
                          ? 'مثال: الرئيس التنفيذي، مدير تطوير الأعمال'
                          : 'e.g. Managing Director, Head of Corporate Training'
                      }
                      className={`${inputNormal} ps-11`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <span className={`${fieldLabel} mb-2 block`}>
                  {isAr ? 'سنوات الخبرة في التدريب المؤسسي' : 'Years Operating in Enterprise Training'}
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {yearsOptions.map((opt) => {
                    const isSelected = formData.yearsInBusiness === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, yearsInBusiness: opt.value })}
                        aria-pressed={isSelected}
                        className={choiceCard(isSelected, 'flex items-center justify-between gap-2 px-3.5 py-3')}
                      >
                        <span className={`font-sans text-sm ${isSelected ? 'font-semibold text-[#0B0B0C]' : 'font-medium text-neutral-700'}`}>
                          {opt.label}
                        </span>
                        <span className={checkBubble(isSelected, 'h-4 w-4')}>
                          <Check size={10} strokeWidth={3} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Training Capabilities */}
        {step === 2 && (
          <div>
            <div className="mb-6 sm:mb-8">
              <span className={eyebrowClass}>
                {isAr ? 'الخطوة 2 · مجالات التدريب والتخصص' : 'Step 2 · Capabilities & focus'}
              </span>
              <h1 className="mt-3 font-heading text-2xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-3xl">
                {isAr ? 'ما هي مجالات تخصصكم التدريبي؟' : 'What are your core training specialties?'}
              </h1>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'حدد كافة المجالات التي تمتلكون فيها برامج معتمدة وخبرات تنفيذية مثبتة مع كبرى الشركات.'
                  : 'Select all disciplines where your faculty holds accredited credentials and verified client outcomes.'}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <span className={`${fieldLabel} mb-3 block`}>
                  {isAr ? 'مجالات التدريب الأساسية' : 'Core Training Disciplines'}{' '}
                  <span className="text-rose-500">*</span>
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {domains.map((dom) => {
                    const isSelected = formData.specialties.includes(dom);
                    return (
                      <button
                        key={dom}
                        type="button"
                        onClick={() => toggleSpecialty(dom)}
                        aria-pressed={isSelected}
                        className={choiceCard(isSelected, 'flex items-center justify-between gap-3 p-3.5')}
                      >
                        <span className={`font-sans text-sm leading-snug ${isSelected ? 'font-semibold text-[#0B0B0C]' : 'font-medium text-neutral-700'}`}>
                          {dom}
                        </span>
                        <span className={checkBubble(isSelected)}>
                          <Check size={12} strokeWidth={3} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className={`${fieldLabel} mb-3 block`}>
                  {isAr ? 'طرق التنفيذ والتقديم' : 'Primary Delivery Formats'}{' '}
                  <span className="text-rose-500">*</span>
                </span>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {deliveryModes.map((mode) => {
                    const isSelected = formData.deliveryModes.includes(mode.id);
                    const Icon = DELIVERY_ICONS[mode.id] || MapPin;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => toggleDeliveryMode(mode.id)}
                        aria-pressed={isSelected}
                        className={choiceCard(isSelected, 'flex flex-col justify-between')}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                isSelected ? 'bg-[#FF5C00] text-white' : 'bg-[#F4F3EF] text-neutral-600'
                              }`}
                            >
                              <Icon size={18} />
                            </span>
                            <span className={checkBubble(isSelected)}>
                              <Check size={12} strokeWidth={3} />
                            </span>
                          </div>
                          <div className="mt-3 font-sans text-sm font-semibold text-[#0B0B0C]">
                            {mode.label}
                          </div>
                          <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-500">
                            {mode.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Geographic Reach & Scale */}
        {step === 3 && (
          <div>
            <div className="mb-6 sm:mb-8">
              <span className={eyebrowClass}>
                {isAr ? 'الخطوة 3 · التغطية الجغرافية والحجم' : 'Step 3 · Geographic reach & scale'}
              </span>
              <h1 className="mt-3 font-heading text-2xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-3xl">
                {isAr ? 'أين تنفذون برامجكم التدريبية؟' : 'Where do you deliver corporate programs?'}
              </h1>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'يستقبل بونت لوك طلبات تدريبية مستمرة من جهات وشركات كبرى في مدن الأعمال الخليجية.'
                  : 'PontLook receives corporate training requests across major business hubs in the GCC.'}
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <span className={`${fieldLabel} mb-3 block`}>
                  {isAr ? 'الأسواق والمناطق المستهدفة' : 'Active Target GCC Markets'}{' '}
                  <span className="text-rose-500">*</span>
                </span>
                <div className="space-y-2">
                  {gccMarkets.map((mkt, mktIdx) => {
                    const isSelected = formData.markets.includes(mkt);
                    const flags = MARKET_FLAG_CODES[mktIdx] || [];
                    return (
                      <button
                        key={mkt}
                        type="button"
                        onClick={() => toggleMarket(mkt)}
                        aria-pressed={isSelected}
                        className={choiceCard(isSelected, 'flex w-full items-center justify-between gap-3 p-3.5')}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex shrink-0 items-center gap-1">
                            {flags.map((code) => (
                              <CountryFlag
                                key={code}
                                code={code}
                                className="h-3.5 w-5 rounded-sm shadow-sm ring-1 ring-black/5"
                              />
                            ))}
                          </div>
                          <span className={`truncate font-sans text-sm ${isSelected ? 'font-semibold text-[#0B0B0C]' : 'font-medium text-neutral-700'}`}>
                            {mkt}
                          </span>
                        </div>
                        <span className={checkBubble(isSelected)}>
                          <Check size={12} strokeWidth={3} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className={`${fieldLabel} mb-3 block`}>
                  {isAr ? 'الحجم النموذجي للمجموعات التدريبية' : 'Typical Cohort Engagement Scale'}
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {cohortOptions.map((opt) => {
                    const isSelected = formData.cohortScale === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, cohortScale: opt.value })}
                        aria-pressed={isSelected}
                        className={choiceCard(isSelected, 'flex flex-col justify-between')}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-sans text-sm font-semibold text-[#0B0B0C]">{opt.label}</span>
                            <span className={checkBubble(isSelected)}>
                              <Check size={12} strokeWidth={3} />
                            </span>
                          </div>
                          <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-500">
                            {opt.sublabel}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="provider-differentiators" className={`${fieldLabel} mb-2`}>
                  {isAr ? 'أبرز الاعتمادات أو العملاء السابقين' : 'Notable Accreditations or Past Clients'}
                </label>
                <textarea
                  id="provider-differentiators"
                  rows={3}
                  value={formData.differentiators}
                  onChange={(e) => setFormData({ ...formData, differentiators: e.target.value })}
                  placeholder={
                    isAr
                      ? 'مثال: اعتمادات معهد PMI، هيئات تنظيمية محلية، أو تجارب سابقة مع كبرى الهيئات والشركات...'
                      : 'e.g. PMI, NEBOSH, HRCI accreditations, or notable enterprise and government track record...'
                  }
                  className={`${inputNormal} resize-y`}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Contact & Verification */}
        {step === 4 && (
          <div>
            <div className="mb-6 sm:mb-8">
              <span className={eyebrowClass}>
                {isAr ? 'الخطوة 4 · التواصل والتحقق' : 'Step 4 · Verification & next steps'}
              </span>
              <h1 className="mt-3 font-heading text-2xl font-bold leading-[1.1] tracking-tight text-[#0B0B0C] sm:text-3xl">
                {isAr ? 'بيانات التواصل لاستقبال الفرص' : 'Where should we deliver qualified opportunities?'}
              </h1>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isAr
                  ? 'سيتواصل فريق الشراكات معكم لجدولة مكالمة التحقق ومطابقة أولى الفرص التدريبية المتاحة.'
                  : 'Our partnerships team will reach out directly to finalize accreditation verification and begin lead delivery.'}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="provider-email" className={`${fieldLabel} mb-2`}>
                  {isAr ? 'البريد الإلكتروني الرسمي للعمل' : 'Official Work Email'}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-neutral-400">
                    <Mail size={18} />
                  </div>
                  <input
                    id="provider-email"
                    type="email"
                    required
                    value={formData.businessEmail}
                    onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                    placeholder="partner@institution.com"
                    className={`${inputNormal} ps-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="provider-phone" className={`${fieldLabel} mb-2`}>
                  {isAr ? 'رقم الهاتف المباشر أو الواتساب' : 'Direct Phone or WhatsApp with Country Code'}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-neutral-400">
                    <Phone size={18} />
                  </div>
                  <input
                    id="provider-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+966 50 123 4567"
                    className={`${inputNormal} ps-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="provider-referral" className={`${fieldLabel} mb-2`}>
                  {isAr ? 'كيف سمعتم عن بونت لوك؟' : 'How did you hear about PontLook?'}
                </label>
                <select
                  id="provider-referral"
                  value={formData.referralSource}
                  onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
                  className={`${inputNormal} appearance-none`}
                >
                  {referralOptions.map((opt, idx) => (
                    <option key={REFERRAL_KEYS[idx] || opt} value={REFERRAL_KEYS[idx] || opt} className="bg-white text-[#0B0B0C]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Agreement Checkbox */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={formData.agreementConfirmed}
                    onChange={(e) => setFormData({ ...formData, agreementConfirmed: e.target.checked })}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-neutral-300 accent-[#FF5C00]"
                  />
                  <span className="select-none font-sans text-sm leading-relaxed text-neutral-700">
                    {isAr
                      ? 'أؤكد أن مؤسستنا تمتلك مدربين معتمدين وجاهزية فعلية لتنفيذ برامج التدريب المؤسسي للشركات.'
                      : 'I confirm that our organization has verified trainers and active capacity to deliver corporate training programs.'}
                  </span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Error Notification */}
        {errorMessage && (
          <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 font-sans text-sm font-medium text-rose-700" role="alert">
            {errorMessage}
          </div>
        )}

        {/* Actions Bar: sticky on mobile */}
        <div className="mt-8 border-t border-neutral-200 pt-5 sm:mt-10 sm:pt-6">
          <div className="sticky bottom-0 z-20 -mx-5 border-t border-neutral-200 bg-white/95 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className={`${secondaryButton} w-full px-5 sm:w-auto`}
                >
                  <ArrowLeft size={16} className={isAr ? 'rotate-180' : ''} />
                  <span>{isAr ? 'السابق' : 'Previous'}</span>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className={`${primaryButton} w-full sm:w-auto sm:min-w-[160px]`}
                >
                  <span>{isAr ? 'المتابعة' : 'Continue'}</span>
                  <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`${primaryButton} w-full sm:w-auto sm:min-w-[220px]`}
                >
                  <span>
                    {isSubmitting
                      ? isAr
                        ? 'جارٍ التقديم...'
                        : 'Submitting...'
                      : isAr
                        ? 'إرسال طلب الانضمام للشراكة'
                        : 'Submit Partner Application'}
                  </span>
                  <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Micro-Badges at the bottom */}
      <div className="mt-6 grid grid-cols-1 gap-3 text-center sm:mt-8 sm:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-sm">
          <div className="font-sans text-xs font-semibold text-neutral-700">
            {isAr ? 'بدون رسوم اشتراك' : 'No Subscription Fee'}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-sm">
          <div className="font-sans text-xs font-semibold text-neutral-700">
            {isAr ? 'شركات موثقة فقط' : 'Verified Companies'}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 shadow-sm">
          <div className="font-sans text-xs font-semibold text-neutral-700">
            {isAr ? 'رد عبر البريد أو واتساب' : 'Email or WhatsApp Follow-up'}
          </div>
        </div>
      </div>
    </div>
  );
}
