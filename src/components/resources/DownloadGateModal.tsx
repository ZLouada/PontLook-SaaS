'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { getBaseLanguage } from '@/i18n/config';
import {
  isFreeEmailDomain,
  isValidEmailSyntax,
  normalizeEmail,
} from '@/lib/pro-email';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Loader2, X } from '@/components/icons';

export const PRO_EMAIL_STORAGE_KEY = 'pontlook_verified_pro_email';

export interface GateResource {
  id?: string;
  slug: string;
  title: string;
  requireProEmail: boolean;
  downloadButtonLabel?: string;
  format?: string;
  articleSlug?: string;
  mediaId?: string;
  fileUrl?: string;
}

interface DownloadGateModalProps {
  open: boolean;
  onClose: () => void;
  lang: string;
  resource: GateResource | null;
}

type Copy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  firstNameLabel: string;
  firstNamePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  freeWarning: string;
  invalidEmail: string;
  submit: string;
  submitting: string;
  close: string;
  successTitle: string;
  successBody: string;
  successCta: string;
  successDownload: string;
  trust: string;
  resourceLabel: string;
  fileBadge: string;
};

const COPY: Record<'en' | 'ar', Copy> = {
  en: {
    eyebrow: 'Pro Mail Access',
    title: 'Unlock instant playbook access',
    subtitle: 'Enter your name and work email for immediate PDF delivery.',
    emailLabel: 'Professional work email',
    emailPlaceholder: 'you@company.com',
    firstNameLabel: 'First name',
    firstNamePlaceholder: 'First name',
    lastNameLabel: 'Last name',
    lastNamePlaceholder: 'Last name',
    freeWarning:
      'Please use your company work email. Free inboxes such as gmail.com, yahoo.com and outlook.com are not accepted.',
    invalidEmail: 'Enter a valid email address.',
    submit: 'Unlock and Download',
    submitting: 'Verifying your email',
    close: 'Close dialog',
    successTitle: 'Access unlocked',
    successBody: 'Your download should start automatically. If it does not, use the link below.',
    successCta: 'Start your training matchmaking intake',
    successDownload: 'Download again',
    trust: 'Corporate email required. Instant download, zero spam.',
    resourceLabel: 'Resource',
    fileBadge: 'PDF',
  },
  ar: {
    eyebrow: 'وصول بالبريد المهني',
    title: 'افتح الوصول الفوري للدليل',
    subtitle: 'أدخل اسمك وبريدك المهني لتحميل ملف PDF فوراً.',
    emailLabel: 'البريد الإلكتروني المهني',
    emailPlaceholder: 'you@company.com',
    firstNameLabel: 'الاسم الأول',
    firstNamePlaceholder: 'اسمك الأول',
    lastNameLabel: 'اسم العائلة',
    lastNamePlaceholder: 'اسم العائلة',
    freeWarning:
      'يرجى استخدام بريد العمل الرسمي. لا نقبل الحسابات المجانية مثل gmail.com أو yahoo.com أو outlook.com.',
    invalidEmail: 'أدخل بريداً إلكترونياً صالحاً.',
    submit: 'افتح الوصول وحمّل الملف',
    submitting: 'جارٍ التحقق من بريدك',
    close: 'إغلاق النافذة',
    successTitle: 'تم فتح الوصول',
    successBody: 'سيبدأ التحميل تلقائياً. إذا لم يبدأ، استخدم الرابط أدناه.',
    successCta: 'ابدأ طلب مطابقة التدريب',
    successDownload: 'إعادة التحميل',
    trust: 'مطلوب بريد عمل رسمي. تحميل فوري بدون رسائل مزعجة.',
    resourceLabel: 'المورد',
    fileBadge: 'PDF',
  },
};

const INPUT_CLASS =
  'h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#FF5500] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5500]/15';
const LABEL_CLASS = 'block text-xs font-medium text-slate-700';

export default function DownloadGateModal({
  open,
  onClose,
  lang,
  resource,
}: DownloadGateModalProps) {
  const isAr = getBaseLanguage(lang) === 'ar';
  const copy = { ...COPY[isAr ? 'ar' : 'en'] };
  if (resource?.format) {
    copy.fileBadge = resource.format;
    copy.title = isAr ? 'تحميل المورد' : 'Download your resource';
    copy.subtitle = isAr ? 'أدخل بريدك الإلكتروني لتحميل الملف.' : 'Enter your email to download the file.';
    if (!resource.requireProEmail) {
      copy.eyebrow = isAr ? 'وصول بالبريد الإلكتروني' : 'Email access';
      copy.emailLabel = isAr ? 'البريد الإلكتروني' : 'Email address';
      copy.trust = isAr ? 'التحميل متاح بعد إدخال البريد الإلكتروني.' : 'Your download starts after you submit your email.';
    }
  }

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ downloadUrl: string; fileName: string } | null>(null);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const triggerDownload = useCallback((url: string, fileName: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName || '';
    anchor.rel = 'noopener noreferrer';
    anchor.target = '_blank';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, []);

  // Prefill a previously verified work email.
  useEffect(() => {
    if (!open) return;
    try {
      const stored = window.localStorage.getItem(PRO_EMAIL_STORAGE_KEY);
      if (stored) setEmail(stored);
    } catch {
      // localStorage can be unavailable in private mode.
    }
    const timer = window.setTimeout(() => emailInputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Reset transient state when the dialog closes.
  useEffect(() => {
    if (open) return;
    setSubmitting(false);
    setError(null);
    setResult(null);
    setHoneypot('');
  }, [open]);

  // Lock scroll and support Escape to close.
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const normalizedEmail = normalizeEmail(email);
  const emailLooksValid = isValidEmailSyntax(normalizedEmail);
  const showFreeWarning =
    resource?.requireProEmail !== false && emailLooksValid && isFreeEmailDomain(normalizedEmail);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!resource || submitting) return;

    if (!emailLooksValid) {
      setError(copy.invalidEmail);
      emailInputRef.current?.focus();
      return;
    }

    if (resource.requireProEmail !== false && isFreeEmailDomain(normalizedEmail)) {
      setError(copy.freeWarning);
      emailInputRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/data-collector', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          workEmail: normalizedEmail,
          fullName:
            [firstName.trim(), lastName.trim()].filter(Boolean).join(' ') || undefined,
          resourceId: resource.id,
          resourceSlug: resource.slug,
          articleSlug: resource.articleSlug,
          mediaId: resource.mediaId,
          fileUrl: resource.fileUrl,
          locale: lang,
          sourcePage:
            typeof window !== 'undefined' ? window.location.pathname : `/${lang}/resources`,
          honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean; downloadUrl?: string; fileName?: string; error?: string }
        | null;

      if (!response.ok || !data?.success || !data.downloadUrl) {
        setError(data?.error || copy.invalidEmail);
        return;
      }

      try {
        window.localStorage.setItem(PRO_EMAIL_STORAGE_KEY, normalizedEmail);
      } catch {
        // Ignore storage failures.
      }

      setResult({ downloadUrl: data.downloadUrl, fileName: data.fileName || resource.title });
      triggerDownload(data.downloadUrl, data.fileName || resource.title);
    } catch {
      setError(copy.invalidEmail);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open || !resource) return null;

  const dir = isAr ? 'rtl' : 'ltr';
  const fontClass = isAr ? 'font-arabic' : 'font-sans';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] overflow-y-auto bg-slate-950/55 backdrop-blur-sm"
      dir={dir}
      role="presentation"
    >
      <button
        type="button"
        aria-label={copy.close}
        onClick={onClose}
        className="fixed inset-0 h-full w-full cursor-default"
      />

      <div className="relative flex min-h-full items-center justify-center p-3 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-gate-title"
          className={`relative z-10 w-full max-w-[460px] rounded-2xl border border-slate-200/90 bg-white p-5 text-slate-950 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] sm:p-7 ${fontClass}`}
        >
          <div className="flex items-center justify-between">
            <Link
              href={`/${lang}`}
              onClick={onClose}
              aria-label="PontLook home"
              className="inline-flex min-w-0 items-center gap-1.5 transition-opacity hover:opacity-80 sm:gap-2"
            >
              <Image
                src="/images/brand/pontlook-icon-orange.png"
                alt=""
                width={28}
                height={27}
                priority
                className="h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7"
              />
              <span className="truncate font-heading text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">
                PontLook
              </span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {result ? (
              <>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF5500]">
                    {copy.eyebrow}
                  </p>
                  <h2
                    id="download-gate-title"
                    className="mt-1.5 flex items-center gap-2 text-xl sm:text-[22px] font-semibold leading-[1.25] tracking-tight text-slate-950"
                  >
                    <CheckCircle2 size={19} className="text-[#FF5500]" />
                    {copy.successTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-500">{copy.successBody}</p>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#0B1221] px-4 py-3 text-white">
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      {copy.resourceLabel}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-sm font-medium text-white">
                      {resource.title}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                    {copy.fileBadge}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => triggerDownload(result.downloadUrl, result.fileName)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF5500] hover:text-[#E04B00]"
                >
                  <Download size={15} />
                  {copy.successDownload}
                </button>

                <Link
                  href={`/${lang}/find-training/request`}
                  onClick={onClose}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#E04B00] active:scale-[0.99]"
                >
                  <span>{copy.successCta}</span>
                  <ArrowIcon size={16} />
                </Link>

                <p className="text-center text-xs text-slate-400">{copy.trust}</p>
              </>
            ) : (
              <>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF5500]">
                    {copy.eyebrow}
                  </p>
                  <h2
                    id="download-gate-title"
                    className="mt-1.5 text-xl sm:text-[22px] font-semibold leading-[1.25] tracking-tight text-slate-950"
                  >
                    {copy.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-500">{copy.subtitle}</p>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#0B1221] px-4 py-3 text-white">
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      {copy.resourceLabel}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-sm font-medium text-white">
                      {resource.title}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                    {copy.fileBadge}
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                    <div>
                      <label htmlFor="gate-first-name" className={LABEL_CLASS}>
                        {copy.firstNameLabel}
                      </label>
                      <input
                        id="gate-first-name"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(event) => setFirstName(event.target.value)}
                        placeholder={copy.firstNamePlaceholder}
                        className={`mt-1.5 ${INPUT_CLASS}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="gate-last-name" className={LABEL_CLASS}>
                        {copy.lastNameLabel}
                      </label>
                      <input
                        id="gate-last-name"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(event) => setLastName(event.target.value)}
                        placeholder={copy.lastNamePlaceholder}
                        className={`mt-1.5 ${INPUT_CLASS}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="gate-email" className={LABEL_CLASS}>
                      {copy.emailLabel}
                    </label>
                    <input
                      ref={emailInputRef}
                      id="gate-email"
                      name="workEmail"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      dir="ltr"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={copy.emailPlaceholder}
                      required
                      className={`mt-1.5 text-start ${INPUT_CLASS}`}
                    />
                    {showFreeWarning && !error && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#FF5500]">
                        {copy.freeWarning}
                      </p>
                    )}
                    {error && (
                      <p className="mt-1.5 text-xs leading-relaxed text-red-600" role="alert">
                        {error}
                      </p>
                    )}
                  </div>

                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="gate-company-website">Company website</label>
                    <input
                      id="gate-company-website"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#E04B00] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>{copy.submitting}</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.submit}</span>
                        <ArrowIcon size={16} />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center text-xs text-slate-400">{copy.trust}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
