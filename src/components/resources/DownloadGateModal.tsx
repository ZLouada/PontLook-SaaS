'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getBaseLanguage } from '@/i18n/config';
import {
  isFreeEmailDomain,
  isValidEmailSyntax,
  normalizeEmail,
} from '@/lib/pro-email';
import { ArrowRight, CheckCircle2, Download, Loader2, X } from '@/components/icons';

export const PRO_EMAIL_STORAGE_KEY = 'pontlook_verified_pro_email';

export interface GateResource {
  id: string;
  slug: string;
  title: string;
  requireProEmail: boolean;
  downloadButtonLabel?: string;
}

interface DownloadGateModalProps {
  open: boolean;
  onClose: () => void;
  lang: string;
  resource: GateResource | null;
}

type Copy = {
  title: string;
  eyebrow: string;
  subtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  freeWarning: string;
  invalidEmail: string;
  submit: string;
  submitting: string;
  close: string;
  successTitle: string;
  successBody: string;
  successCta: string;
  successDownload: string;
  privacy: string;
};

const COPY: Record<'en' | 'ar', Copy> = {
  en: {
    eyebrow: 'Pro Mail Access',
    title: 'Enter your professional work email to unlock instant access',
    subtitle: 'Your file is released immediately after verification. No payment required.',
    emailLabel: 'Professional work email',
    emailPlaceholder: 'you@company.com',
    nameLabel: 'Full name',
    namePlaceholder: 'Your full name',
    phoneLabel: 'WhatsApp number',
    phonePlaceholder: '+966 5X XXX XXXX',
    freeWarning:
      'Free inboxes such as gmail.com, yahoo.com and outlook.com cannot unlock this resource.',
    invalidEmail: 'Enter a valid email address.',
    submit: 'Unlock and Download',
    submitting: 'Verifying your email',
    close: 'Close dialog',
    successTitle: 'Access unlocked',
    successBody: 'Your download should start automatically. Keep this window open if it does not.',
    successCta: 'Start your training matchmaking intake',
    successDownload: 'Download again',
    privacy: 'We only use your details to send the resource and follow up on relevant L&D requests.',
  },
  ar: {
    eyebrow: 'وصول بالبريد المهني',
    title: 'أدخل بريدك الإلكتروني المهني للتحميل الفوري',
    subtitle: 'يتم إتاحة الملف فور التحقق من بريدك المهني. لا حاجة لأي دفع.',
    emailLabel: 'البريد الإلكتروني المهني',
    emailPlaceholder: 'you@company.com',
    nameLabel: 'الاسم الكامل',
    namePlaceholder: 'اسمك الكامل',
    phoneLabel: 'رقم الواتساب',
    phonePlaceholder: '+966 5X XXX XXXX',
    freeWarning:
      'لا يمكن تحميل هذا المورد باستخدام الحسابات المجانية مثل gmail.com أو yahoo.com أو outlook.com.',
    invalidEmail: 'أدخل بريداً إلكترونياً صالحاً.',
    submit: 'افتح الوصول وحمّل الملف',
    submitting: 'جارٍ التحقق من بريدك',
    close: 'إغلاق النافذة',
    successTitle: 'تم فتح الوصول',
    successBody: 'سيبدأ التحميل تلقائياً. أبقِ هذه النافذة مفتوحة إذا لم يبدأ.',
    successCta: 'ابدأ طلب مطابقة التدريب',
    successDownload: 'إعادة التحميل',
    privacy: 'نستخدم بياناتك فقط لإرسال المورد ومتابعة احتياجات التدريب والتطوير ذات الصلة.',
  },
};

function NineNodeIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid grid-cols-3 gap-[3px] w-9 h-9 p-[3px] rounded-xl"
      style={{ backgroundColor: '#020617' }}
    >
      {Array.from({ length: 9 }).map((_, index) => (
        <span
          key={index}
          className="block rounded-full"
          style={{ backgroundColor: '#FF5500' }}
        />
      ))}
    </span>
  );
}

export default function DownloadGateModal({
  open,
  onClose,
  lang,
  resource,
}: DownloadGateModalProps) {
  const isAr = getBaseLanguage(lang) === 'ar';
  const copy = COPY[isAr ? 'ar' : 'en'];

  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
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
          fullName,
          whatsappPhone: phone,
          resourceId: resource.id,
          resourceSlug: resource.slug,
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

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-6"
      dir={dir}
      role="presentation"
    >
      <button
        type="button"
        aria-label={copy.close}
        onClick={onClose}
        className="absolute inset-0 bg-[#020617]/70 backdrop-blur-sm cursor-default"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-gate-title"
        className={`relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white text-[#020617] shadow-2xl ${fontClass}`}
        style={{ border: '1px solid #E2E8F0' }}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
          <NineNodeIcon />
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#0F172A] hover:bg-[#E2E8F0] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 pt-5 pb-7 sm:px-8 sm:pb-8">
          {result ? (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 size={20} style={{ color: '#FF5500' }} />
                <span
                  className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]"
                  style={{ color: '#2451BF' }}
                >
                  {copy.eyebrow}
                </span>
              </div>
              <h2
                id="download-gate-title"
                className={`text-2xl sm:text-[28px] font-bold leading-tight tracking-tight ${isAr ? 'font-arabic' : 'font-heading'}`}
              >
                {copy.successTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75">
                {copy.successBody}
              </p>

              <button
                type="button"
                onClick={() => triggerDownload(result.downloadUrl, result.fileName)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: '#2451BF' }}
              >
                <Download size={15} />
                {copy.successDownload}
              </button>

              <Link
                href={`/${lang}/intake`}
                onClick={onClose}
                className="mt-6 flex items-center justify-between gap-3 w-full rounded-2xl px-5 py-4 text-white font-semibold text-sm transition-transform active:scale-[0.99]"
                style={{ backgroundColor: '#FF5500' }}
              >
                <span>{copy.successCta}</span>
                <ArrowRight size={18} className={isAr ? 'rotate-180' : ''} />
              </Link>
            </div>
          ) : (
            <>
              <span
                className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]"
                style={{ color: '#2451BF' }}
              >
                {copy.eyebrow}
              </span>
              <h2
                id="download-gate-title"
                className={`mt-2 text-2xl sm:text-[28px] font-bold leading-tight tracking-tight ${isAr ? 'font-arabic' : 'font-heading'}`}
              >
                {copy.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/70">{copy.subtitle}</p>

              <div
                className="mt-5 rounded-2xl px-4 py-3"
                style={{ backgroundColor: '#0F172A' }}
              >
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                  {isAr ? 'المورد' : 'Resource'}
                </p>
                <p className="mt-1 text-sm font-semibold text-white line-clamp-2">
                  {resource.title}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="gate-email" className="block text-xs font-semibold mb-1.5">
                    {copy.emailLabel}
                  </label>
                  <input
                    ref={emailInputRef}
                    id="gate-email"
                    name="workEmail"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={copy.emailPlaceholder}
                    required
                    className="w-full rounded-xl px-4 py-3 text-sm bg-white outline-none focus:ring-2 focus:ring-[#FF5500]/30 transition-shadow"
                    style={{
                      border: `1px solid ${showFreeWarning ? '#FF5500' : '#E2E8F0'}`,
                      color: '#020617',
                      boxShadow: 'none',
                    }}
                  />
                  {showFreeWarning && (
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: '#FF5500' }}>
                      {copy.freeWarning}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="gate-name" className="block text-xs font-semibold mb-1.5">
                      {copy.nameLabel}
                    </label>
                    <input
                      id="gate-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder={copy.namePlaceholder}
                      className="w-full rounded-xl px-4 py-3 text-sm bg-white outline-none focus:ring-2 focus:ring-[#FF5500]/30 transition-shadow"
                      style={{ border: '1px solid #E2E8F0', color: '#020617' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="gate-phone" className="block text-xs font-semibold mb-1.5">
                      {copy.phoneLabel}
                    </label>
                    <input
                      id="gate-phone"
                      name="whatsappPhone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder={copy.phonePlaceholder}
                      className="w-full rounded-xl px-4 py-3 text-sm bg-white outline-none focus:ring-2 focus:ring-[#FF5500]/30 transition-shadow"
                      style={{ border: '1px solid #E2E8F0', color: '#020617' }}
                    />
                  </div>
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

                {error && (
                  <p className="text-xs leading-relaxed" style={{ color: '#FF5500' }} role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 w-full rounded-full px-5 py-3.5 text-sm font-bold text-[#020617] transition-transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-wait"
                  style={{ backgroundColor: '#FF5500' }}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{copy.submitting}</span>
                    </>
                  ) : (
                    <>
                      <Download size={16} />
                      <span>{copy.submit}</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] leading-relaxed text-[#0F172A]/55">{copy.privacy}</p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
