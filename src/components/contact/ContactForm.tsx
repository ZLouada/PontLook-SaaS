'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, Send, Loader2 } from '@/components/icons';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Signal, { Seal } from '@/components/shared/Signal';
import { inferMarket, markLeadCaptured, trackLeadSuccess } from '@/lib/analytics';

const schema = z.object({
  name: z.string().trim().min(2, 'Your name is required').max(100, 'Name is too long'),
  email: z.string().trim().max(254, 'Email is too long').email('Enter a valid email'),
  company: z.string().trim().min(2, 'Company is required').max(150, 'Company name is too long'),
  topic: z.enum(['provider', 'company', 'partnership', 'media', 'other'], {
    message: 'Select a topic',
  }),
  message: z.string().trim().min(20, 'Give us at least a couple of sentences (20+ characters)').max(5000, 'Message is too long'),
  _gotcha: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const dict = useDictionary();
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    if (data._gotcha) {
      setSubmitted(true);
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '8b61988b-d8e3-414b-a843-5ea273292bb5',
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
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success === true) {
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
          dedupe_key: `contact:${result?.submission_id || result?.transaction_id || Date.now()}`,
        });
        setSubmitted(true);
      } else {
        const msg = result?.message || 'Message submission failed. Please check your details and try again.';
        console.error('Web3Forms contact submission error:', msg);
        setErrorMsg('Message submission failed. Please check your details and try again.');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setErrorMsg('Network error sending your message. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="card text-center !p-6 sm:!p-12 relative overflow-hidden">
        <div className="flex justify-center mb-6">
          <Seal size={56} />
        </div>
        <h3 className="mt-2 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white">{dict.contact.form.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-neutral-400">
          {dict.contact.form.successMessage}
        </p>
      </div>
    );
  }

  return (
    <form id="contact-us-form" onSubmit={handleSubmit(onSubmit)} className="card !p-4 xs:!p-5 sm:!p-10" noValidate>
      {/* Invisible spam honeypot */}
      <input type="text" {...register('_gotcha')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">{dict.contact.form.name}</label>
          <input id="name" type="text" placeholder={dict.contact.form.namePlaceholder} className="field-input" {...register('name')} />
          {errors.name && <p className="field-error" role="alert">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="field-label">{dict.contact.form.email}</label>
          <input id="email" type="email" placeholder={dict.contact.form.emailPlaceholder} className="field-input" {...register('email')} />
          {errors.email && <p className="field-error" role="alert">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="company" className="field-label">{dict.contact.form.company}</label>
          <input id="company" type="text" placeholder={dict.contact.form.companyPlaceholder} className="field-input" {...register('company')} />
          {errors.company && <p className="field-error" role="alert">{errors.company.message}</p>}
        </div>
        <div>
          <label htmlFor="topic" className="field-label">{dict.contact.form.topic}</label>
          <select id="topic" className="field-input" {...register('topic')}>
            <option value="" className="bg-[#16171B] text-white">{dict.contact.form.topicPlaceholder}</option>
            <option value="provider" className="bg-[#16171B] text-white">{dict.contact.form.topics.provider}</option>
            <option value="company" className="bg-[#16171B] text-white">{dict.contact.form.topics.company}</option>
            <option value="partnership" className="bg-[#16171B] text-white">{dict.contact.form.topics.partnership}</option>
            <option value="media" className="bg-[#16171B] text-white">{dict.contact.form.topics.media}</option>
            <option value="other" className="bg-[#16171B] text-white">{dict.contact.form.topics.other}</option>
          </select>
          {errors.topic && <p className="field-error" role="alert">{errors.topic.message}</p>}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="field-label">{dict.contact.form.message}</label>
        <textarea id="message" rows={5} placeholder={dict.contact.form.messagePlaceholder} className="field-input" {...register('message')} />
        {errors.message && <p className="field-error" role="alert">{errors.message.message}</p>}
      </div>
      {errorMsg && (
        <p role="alert" className="mt-4 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-400">
          {errorMsg}
        </p>
      )}
      <button type="submit" disabled={isLoading} className="btn-primary mt-7 w-full sm:w-auto min-h-[48px] py-3.5 sm:py-3 font-sans text-sm font-semibold tracking-tight disabled:opacity-60 inline-flex items-center justify-center gap-2.5 active:scale-[0.98] touch-manipulation">
        {isLoading ? (
          <>
            <Signal />
            <span className="text-shimmer" data-text={dict.contact.form.submitting}>{dict.contact.form.submitting}</span>
          </>
        ) : (
          <>
            <span>{dict.contact.form.submit}</span>
            <Send size={16} className="rtl:-scale-x-100" />
          </>
        )}
      </button>
    </form>
  );
}
