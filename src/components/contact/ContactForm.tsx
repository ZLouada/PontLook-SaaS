'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import { z } from 'zod';
import { Send } from '@/components/icons';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import s from './Contact.module.css';
import { inferMarket, markLeadCaptured, trackLeadSuccess } from '@/lib/analytics';
import { submitWeb3Form } from '@/lib/web3forms';

const contactSchema = (isAr: boolean) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(2, isAr ? 'أدخل اسمك بحرفين على الأقل' : 'Your name is required')
      .max(100, isAr ? 'الاسم طويل جداً' : 'Name is too long'),
    email: z
      .string()
      .trim()
      .max(254, isAr ? 'البريد الإلكتروني طويل جداً' : 'Email is too long')
      .email(isAr ? 'أدخل بريداً إلكترونياً صالحاً' : 'Enter a valid email'),
    company: z
      .string()
      .trim()
      .min(2, isAr ? 'أدخل اسم الشركة بحرفين على الأقل' : 'Company is required')
      .max(150, isAr ? 'اسم الشركة طويل جداً' : 'Company name is too long'),
    topic: z.enum(['provider', 'company', 'partnership', 'media', 'other'], {
      message: isAr ? 'اختر موضوعاً' : 'Select a topic',
    }),
    message: z
      .string()
      .trim()
      .min(5, isAr ? 'أدخل خمسة أحرف على الأقل' : 'Please enter at least 5 characters')
      .max(5000, isAr ? 'الرسالة طويلة جداً' : 'Message is too long'),
    _gotcha: z.string().optional(),
  });

type FormValues = z.infer<ReturnType<typeof contactSchema>>;

export default function ContactForm({ isAr }: { isAr: boolean }) {
  const copy = useDictionary().contact.form;
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(contactSchema(isAr)),
  });

  const onSubmit = async (data: FormValues) => {
    if (data._gotcha) {
      setSubmitted(true);
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const result = await submitWeb3Form({
        from_name: 'PontLook Lead Engine',
        subject: `New Lead Request from PontLook: Contact Form Inquiry (${data.company || data.name})`,
        form_type: 'General Contact Request',
        company_name: data.company,
        company: data.company,
        website: 'N/A',
        full_name: data.name,
        name: data.name,
        business_email: data.email,
        email: data.email,
        replyto: data.email,
        phone_number: 'N/A',
        topic: data.topic,
        specialties: data.topic,
        challenges: data.message,
        challenge_notes: data.message,
        headcount_tier: 'N/A',
        budget: 'N/A',
        timeline: 'N/A',
        description: data.message,
        message: data.message,
        _gotcha: data._gotcha || '',
        submitted_at: new Date().toISOString(),
      });

      if (result.success) {
        markLeadCaptured();
        const locale = document.documentElement.lang || 'en';
        trackLeadSuccess({
          form_name: 'contact_us',
          form_id: 'contact-us-form',
          lead_type: 'contact',
          lead_source: 'website_contact_form',
          locale,
          market: inferMarket(locale),
          funnel_side: 'general_contact',
          dedupe_key: `contact:${Date.now()}`,
        });
        setSubmitted(true);
      } else {
        const message = isAr
          ? 'تعذّر إرسال الرسالة. راجع بياناتك وحاول مرة أخرى.'
          : 'Message submission failed. Please check your details and try again.';
        console.error('Contact submission error:', result.message || message);
        setErrorMsg(message);
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setErrorMsg(
        isAr
          ? 'تعذّر الاتصال. تحقق من اتصالك وحاول مرة أخرى.'
          : 'Network error sending your message. Please check your connection and try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className={`${s.paper} ${s.success}`} role="status">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="24" fill="#ff7429" />
          <path d="m13 24 7 7 15-15" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
        <h2>{copy.successTitle}</h2>
        <p>{copy.successMessage}</p>
      </div>
    );
  }

  const fields = [
    { name: 'name', autoComplete: 'name', placeholder: copy.namePlaceholder },
    { name: 'email', autoComplete: 'email', placeholder: copy.emailPlaceholder },
    { name: 'company', autoComplete: 'organization', placeholder: copy.companyPlaceholder },
  ] as const;

  return (
    <form
      id="contact-us-form"
      onSubmit={handleSubmit(onSubmit)}
      className={s.paper}
      noValidate
      aria-labelledby="message-heading"
    >
      <input type="text" {...register('_gotcha')} hidden tabIndex={-1} autoComplete="off" />
      <header>
        <h2 id="message-heading">{copy.heading}</h2>
        <svg className={s.stamp} viewBox="0 0 136 88" fill="none" aria-hidden="true">
          <g transform="rotate(10 92 44)">
            <rect
              x="61"
              y="8"
              width="62"
              height="72"
              fill="#ff792f"
              stroke="#f9f6ee"
              strokeWidth="6"
              strokeDasharray="3 5"
              strokeLinecap="round"
            />
            <g stroke="currentColor" strokeWidth="1.4">
              <rect x="67" y="14" width="50" height="60" />
              <circle cx="92" cy="44" r="20" />
              <ellipse cx="92" cy="44" rx="10" ry="20" />
              <path d="M72 44h40M92 24v40M75 34q17 6 34 0M75 54q17-6 34 0" />
            </g>
          </g>
          {[34, 41, 48, 55].map((y) => (
            <path
              key={y}
              d={`M3 ${y}q11 -8 24 0t24 0t24 0`}
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </header>
      <div className={s.fields}>
        {fields.map(({ name, autoComplete, placeholder }) => (
          <div key={name}>
            <label htmlFor={name}>{copy[name]}</label>
            <input
              id={name}
              type={name === 'email' ? 'email' : 'text'}
              autoComplete={autoComplete}
              placeholder={placeholder}
              {...register(name)}
              required
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? name + '-error' : undefined}
            />
            {errors[name] && (
              <p id={name + '-error'} role="alert">
                {errors[name]?.message}
              </p>
            )}
          </div>
        ))}
        <div>
          <label htmlFor="topic">{copy.topic}</label>
          <select
            id="topic"
            {...register('topic')}
            required
            aria-invalid={!!errors.topic}
            aria-describedby={errors.topic ? 'topic-error' : undefined}
          >
            <option value="">{copy.topicPlaceholder}</option>
            {Object.entries(copy.topics).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.topic && (
            <p id="topic-error" role="alert">
              {errors.topic.message}
            </p>
          )}
        </div>
        <div className={s.message}>
          <label htmlFor="message">{copy.message}</label>
          <textarea
            id="message"
            rows={3}
            placeholder={copy.messagePlaceholder}
            {...register('message')}
            required
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <p id="message-error" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>
      {errorMsg && <p role="alert">{errorMsg}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? copy.submitting : copy.submit}
        <Send size={19} className="rtl:-scale-x-100" />
      </button>
    </form>
  );
}
