'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import s from './DownloadGateModal.module.css';
import { getBaseLanguage } from '@/i18n/config';
import { isFreeEmailDomain, isValidEmailSyntax, normalizeEmail } from '@/lib/pro-email';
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

const COPY = {
  en: {
    emailLabel: 'Work email',
    emailPlaceholder: 'you@company.com',
    firstNameLabel: 'First name',
    firstNamePlaceholder: 'First name',
    lastNameLabel: 'Last name',
    lastNamePlaceholder: 'Last name',
    freeWarning:
      'Please use your company work email. Free inboxes such as gmail.com, yahoo.com and outlook.com are not accepted.',
    invalidEmail: 'Enter a valid email address.',
    submit: 'Download file',
    submitting: 'Verifying your email',
    close: 'Close dialog',
    successTitle: 'Your file is ready',
    successBody: 'Your download should start automatically. If it does not, use the link below.',
    successCta: 'Start your training matchmaking intake',
    successDownload: 'Download again',
    fileBadge: 'PDF',
  },
  ar: {
    emailLabel: 'البريد الإلكتروني المهني',
    emailPlaceholder: 'you@company.com',
    firstNameLabel: 'الاسم الأول',
    firstNamePlaceholder: 'اسمك الأول',
    lastNameLabel: 'اسم العائلة',
    lastNamePlaceholder: 'اسم العائلة',
    freeWarning:
      'يرجى استخدام بريد العمل الرسمي. لا نقبل الحسابات المجانية مثل gmail.com أو yahoo.com أو outlook.com.',
    invalidEmail: 'أدخل بريداً إلكترونياً صالحاً.',
    submit: 'تحميل الملف',
    submitting: 'جارٍ التحقق من بريدك',
    close: 'إغلاق النافذة',
    successTitle: 'ملفك جاهز',
    successBody: 'سيبدأ التحميل تلقائياً. إذا لم يبدأ، استخدم الرابط أدناه.',
    successCta: 'ابدأ طلب مطابقة التدريب',
    successDownload: 'إعادة التحميل',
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
  const copy = COPY[isAr ? 'ar' : 'en'];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const workOnly = resource?.requireProEmail !== false;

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
  }, [open]);

  // Reset transient state when the dialog closes.
  useEffect(() => {
    if (open) return;
    setSubmitting(false);
    setError(null);
    setResult(null);
    setHoneypot('');
  }, [open]);

  // Native modal focus containment and restoration, including keyboard dismissal.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const original = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector<HTMLInputElement>('#gate-first-name')?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = original;
    };
  }, [open, resource]);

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
          fullName: [firstName.trim(), lastName.trim()].filter(Boolean).join(' ') || undefined,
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

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        downloadUrl?: string;
        fileName?: string;
        error?: string;
      } | null;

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
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  return createPortal(
    <dialog
      ref={dialogRef}
      dir={dir}
      className={s.dialog}
      aria-labelledby="gate-title"
      aria-describedby="gate-description"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={s.panel}>
        <div className={s.head}>
          <span className={s.brand}>
            <Image src="/images/brand/pontlook-icon-orange.png" alt="" width={28} height={28} />
            PontLook
          </span>
          <button type="button" className={s.close} onClick={onClose} aria-label={copy.close}>
            <X size={19} />
          </button>
        </div>
        <div className={s.file}>
          {result ? <CheckCircle2 size={17} /> : <Download size={16} />}
          {resource.format || copy.fileBadge} · {isAr ? 'موارد بونت لوك' : 'PontLook resources'}
        </div>
        <h2 id="gate-title" dir="auto">
          {result ? copy.successTitle : resource.title}
        </h2>
        <p id="gate-description" role="status">
          {result
            ? copy.successBody
            : workOnly
              ? isAr
                ? 'أدخل بريد العمل لتحميل الملف مباشرة.'
                : 'Enter your work email to start the download.'
              : isAr
                ? 'أدخل بريدك الإلكتروني لتحميل الملف مباشرة.'
                : 'Enter your email to start the download.'}
        </p>
        {result ? (
          <>
            <button
              type="button"
              className={s.again}
              onClick={() => triggerDownload(result.downloadUrl, result.fileName)}
            >
              <Download size={17} />
              {copy.successDownload}
            </button>
            <Link className={s.primary} href={`/${lang}/find-training/request`} onClick={onClose}>
              {copy.successCta}
              <ArrowIcon size={17} />
            </Link>
          </>
        ) : (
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
                {workOnly ? copy.emailLabel : isAr ? 'البريد الإلكتروني' : 'Email address'}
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
                <p className="mt-1.5 text-xs leading-relaxed text-[#FF5500]">{copy.freeWarning}</p>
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

            <button type="submit" disabled={submitting} className={s.primary}>
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>{copy.submitting}</span>
                </>
              ) : (
                <>
                  <span>{copy.submit}</span>
                  <Download size={18} aria-hidden />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
