'use client';

import { useState } from 'react';
import { trackNewsletterSignup } from '@/lib/analytics';

interface NewsletterSubscribeFormProps {
  locale: string;
  isAr?: boolean;
  compact?: boolean;
  sourcePage?: string;
}

export default function NewsletterSubscribeForm({
  locale,
  isAr = false,
  compact = false,
  sourcePage = `/${locale}/resources`,
}: NewsletterSubscribeFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg(isAr ? 'يرجى إدخال بريد إلكتروني صالح.' : 'Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          locale,
          sourcePage,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error ||
            (isAr
              ? 'تعذر حفظ اشتراكك. يرجى المحاولة مرة أخرى.'
              : 'We could not save your subscription. Please try again.')
        );
      }

      setAlreadySubscribed(Boolean(result.alreadySubscribed));
      setStatus('success');
      trackNewsletterSignup({
        locale,
        registration_type: 'newsletter',
        dedupe_key: `newsletter:${email.trim().toLowerCase()}`,
      });
    } catch (error) {
      setStatus('error');
      setErrorMsg(
        error instanceof Error
          ? error.message
          : isAr
            ? 'تعذر حفظ اشتراكك. يرجى المحاولة مرة أخرى.'
            : 'We could not save your subscription. Please try again.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div className="max-w-md mx-auto rounded-2xl border border-emerald-200 bg-white px-5 py-4 text-sm text-emerald-800 shadow-2xs">
        {alreadySubscribed
          ? isAr
            ? 'أنت مشترك بالفعل. سنرسل العدد القادم إلى بريدك.'
            : "You're already subscribed. We'll send the next issue to your inbox."
          : isAr
            ? 'تم اشتراكك بنجاح. سنرسل العدد القادم إلى بريدك.'
            : "You're subscribed. We'll send the next issue to your inbox."}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`mx-auto flex max-w-md flex-col items-center gap-3 ${compact ? '' : 'sm:flex-row'}`}
      noValidate
    >
      <label htmlFor="newsletter-email" className="sr-only">
        {isAr ? 'البريد الإلكتروني المؤسسي' : 'Corporate email'}
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={compact
          ? (isAr ? 'بريد العمل' : 'Work email')
          : (isAr ? 'أدخل بريدك الإلكتروني المؤسسي' : 'Enter your corporate email')
        }
        className={`w-full min-w-0 ${compact ? 'px-3 py-2.5' : 'px-5 py-3.5'} rounded-full bg-white border border-neutral-300 text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 transition-colors shadow-2xs`}
        required
        disabled={status === 'loading'}
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className={`w-full ${compact ? 'px-3 py-2.5' : 'sm:w-auto px-6 py-3.5'} rounded-full bg-neutral-950 text-white font-semibold text-xs sm:text-sm hover:bg-black transition-all shrink-0 cursor-pointer shadow-sm disabled:opacity-60`}
      >
        {status === 'loading'
          ? isAr
            ? 'جارٍ الاشتراك...'
            : 'Subscribing...'
          : isAr
            ? 'اشترك'
            : 'Subscribe'}
      </button>
      {status === 'error' && errorMsg && (
        <p role="alert" className="w-full text-center text-xs text-red-600">
          {errorMsg}
        </p>
      )}
    </form>
  );
}
