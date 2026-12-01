'use client';

import { sendGAEvent } from '@next/third-parties/google';
import mixpanel from 'mixpanel-browser';

/**
 * PontLook dual analytics layer (GA4 + Mixpanel).
 *
 * - GA4 receives anonymous, aggregate event payloads only.
 * - Mixpanel receives the same anonymous events plus lead identity stitching
 *   through `identifyPontLookLead`.
 *
 * The buyer and provider funnels intentionally emit different conversion
 * events so acquisition and conversion rates can be measured independently
 * for each locale (`en`, `ar`, `en-sa`, `ar-sa`, `en-ae`, `ar-ae`).
 */
export type PontLookAnalyticsEvent =
  | {
      action: 'company_request_submitted';
      locale: string;
      market?: string;
      training_domain?: string;
      cohort_size_band?: string;
    }
  | {
      action: 'provider_application_submitted';
      locale: string;
      market?: string;
      accreditation?: string;
    }
  | {
      action: 'intake_step_completed';
      locale: string;
      role: 'company' | 'provider';
      step_number: number;
      step_name: string;
    }
  | {
      action: 'cta_clicked';
      locale: string;
      cta_label: string;
      destination: string;
      source_section?: string;
    }
  | {
      action: 'resource_downloaded';
      locale: string;
      slug: string;
      category: string;
      resource_format?: string;
      resource_category?: string;
      resource_slug?: string;
      funnel_side?: 'company' | 'provider' | 'general';
    }
  | {
      action: 'resource_audio_played';
      locale: string;
      slug: string;
      category: string;
      resource_category?: string;
      resource_slug?: string;
      funnel_side?: 'company' | 'provider' | 'general';
    };

export interface PontLookLeadProfile {
  email: string;
  role: 'company' | 'provider';
  locale: string;
  market?: string;
  companyName?: string;
  accreditation?: string;
}

let isMixpanelInitialized = false;

const isProduction = () => process.env.NODE_ENV === 'production';
const isBrowser = () => typeof window !== 'undefined';
const hasAnalyticsConsent = () => {
  if (process.env.NEXT_PUBLIC_ANALYTICS_CONSENT_MODE !== 'on') return true;
  if (!isBrowser()) return true;
  try {
    return localStorage.getItem('pontlook_analytics_consent') !== 'denied';
  } catch {
    return true;
  }
};

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

const PII_KEYS = new Set([
  'email',
  'workemail',
  'work_email',
  'businessemail',
  'business_email',
  'phone',
  'whatsapp',
  'phone_number',
  'whatsappnumber',
  'phonenumber',
  'mobile',
  'mobilenumber',
  'name',
  'fullname',
  'full_name',
  'firstname',
  'lastname',
  'company',
  'companyname',
  'company_name',
  'companyname',
  'organization',
  'organizationname',
  'organization_name',
  'message',
  'challenge',
  'challenges',
  'description',
  'password',
  'payment',
  'payment_details',
  'card',
  'cardnumber',
  'card_number',
  'cvv',
]);

export function sanitizeTrackingParams<T extends Record<string, unknown>>(params: T): T {
  const sanitized: Record<string, unknown> = {};
  Object.entries(params).forEach(([key, value]) => {
    const normalizedKey = key.toLowerCase();
    const piiPattern = /(email|e_mail|phone|whatsapp|mobile|fullname|full_name|(^|_)name($|_)|company|organization|message|password|payment|card|cvv)/i;
    if (PII_KEYS.has(normalizedKey) || piiPattern.test(normalizedKey)) return;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      sanitized[key] = value;
    } else if (value == null) {
      return;
    } else if (Array.isArray(value)) {
      const safeValues = value.filter((item) => typeof item === 'string' || typeof item === 'number');
      if (safeValues.length) sanitized[key] = safeValues.join(', ');
    }
  });
  return sanitized as T;
}

function dispatchDualEvent(
  gaEvent: string,
  metaEvent: string,
  params: Record<string, unknown>,
  dedupeKey?: string
): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent()) return;

  if (dedupeKey) {
    try {
      const marker = `pontlook:tracked:${dedupeKey}`;
      if (sessionStorage.getItem(marker) === '1') return;
      sessionStorage.setItem(marker, '1');
    } catch {
      // Session storage can be unavailable; dispatch remains guarded by the caller.
    }
  }

  const { dedupe_key: _dedupeKey, ...cleanParams } = params as Record<string, unknown> & {
    dedupe_key?: string;
  };
  const safeParams = sanitizeTrackingParams(cleanParams);
  try {
    window.gtag?.('event', gaEvent, safeParams);
  } catch (error) {
    console.warn(`[PontLook Analytics] GA4 dispatch failed: ${gaEvent}`, error);
  }
  try {
    window.fbq?.('track', metaEvent, safeParams);
  } catch (error) {
    console.warn(`[PontLook Analytics] Meta Pixel dispatch failed: ${metaEvent}`, error);
  }
}

export function markLeadCaptured(): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem('pontlook_lead_captured', 'true');
  } catch {
    // Storage can be unavailable in privacy mode; tracking must still be safe.
  }
}

export function isLeadCaptured(): boolean {
  if (!isBrowser()) return false;
  try {
    return localStorage.getItem('pontlook_lead_captured') === 'true';
  } catch {
    return false;
  }
}

export function trackLeadSuccess(params: {
  form_name: string;
  lead_type: 'company' | 'provider' | 'contact' | 'quote' | 'demo';
  locale: string;
  method: 'contact_form' | 'quote_form' | 'demo_request' | 'provider_application' | 'intake_form';
  market?: string;
  service_name?: string;
  funnel_side?: 'company' | 'provider' | 'general';
  dedupe_key: string;
}): void {
  dispatchDualEvent('generate_lead', 'Lead', params, params.dedupe_key);
}

export function trackMeetingBooked(params: {
  locale: string;
  booking_type: string;
  dedupe_key: string;
}): void {
  dispatchDualEvent('generate_lead', 'Schedule', params, params.dedupe_key);
}

export function trackContactClick(
  contactMethod: 'phone' | 'whatsapp' | 'email',
  pageType = 'general'
): void {
  const gaEvent = contactMethod === 'phone'
    ? 'phone_click'
    : contactMethod === 'whatsapp'
      ? 'whatsapp_click'
      : 'email_click';
  dispatchDualEvent(gaEvent, 'Contact', {
    contact_method: contactMethod,
    page_type: pageType,
  });
}

export function trackFileDownload(params: {
  file_name: string;
  file_type: string;
  locale?: string;
  content_id?: string;
  resource_category?: string;
  resource_slug?: string;
  funnel_side?: 'company' | 'provider' | 'general';
}): void {
  dispatchDualEvent('file_download', 'ViewContent', {
    ...params,
    content_type: 'download',
  });
}

export function trackSelectContent(params: {
  content_id: string;
  content_type: string;
  locale?: string;
  service_name?: string;
}): void {
  dispatchDualEvent('select_content', 'ViewContent', params);
}

export function trackSiteSearch(params: {
  search_term: string;
  locale?: string;
  search_string?: string;
}): void {
  dispatchDualEvent('search', 'Search', {
    search_term: params.search_term,
    search_string: params.search_string || params.search_term,
    locale: params.locale,
  });
}

export function trackNewsletterSignup(params: {
  locale: string;
  registration_type: string;
  dedupe_key: string;
}): void {
  dispatchDualEvent('sign_up', 'CompleteRegistration', params, params.dedupe_key);
}

/**
 * Initialise the Mixpanel browser SDK once per session and keep the locale
 * super-properties current across language switches.
 *
 * Safe no-op during SSR, outside production, or when the project token is
 * missing. `/payload-admin` and `/payload-api` never mount the provider, so
 * editor sessions stay out of product analytics.
 */
export function initMixpanelClient(locale: string): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent()) {
    return;
  }

  const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN?.trim();
  if (!token) {
    return;
  }

  try {
    if (!isMixpanelInitialized) {
      mixpanel.init(token, {
        api_host:
          process.env.NEXT_PUBLIC_MIXPANEL_API_HOST?.trim() ||
          'https://api.mixpanel.com',
        track_pageview: 'url-with-path',
        persistence: 'localStorage',
        // No global DOM listeners: keep the main thread free for Smoothness V1.
        autocapture: false,
        ignore_dnt: false,
      });
      isMixpanelInitialized = true;
    }

    mixpanel.register({
      locale,
      base_language: locale.startsWith('ar') ? 'ar' : 'en',
    });
  } catch (error) {
    console.warn('[PontLook Analytics] Failed to initialise Mixpanel:', error);
  }
}

/**
 * Dispatch a typed event to GA4 and Mixpanel.
 *
 * GA4 is skipped when the Measurement ID is absent; Mixpanel is skipped until
 * the provider has initialised it. Analytics must never break a conversion
 * path, so every SDK call is guarded.
 */
export function trackPontLookEvent(payload: PontLookAnalyticsEvent): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent()) {
    return;
  }

  const { action, ...params } = payload;

  if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
    try {
      sendGAEvent('event', action, sanitizeTrackingParams(params));
    } catch (error) {
      console.warn('[PontLook Analytics] Failed to send GA4 event:', action, error);
    }
  }

  try {
    const metaEventByAction: Partial<Record<PontLookAnalyticsEvent['action'], string>> = {
      resource_downloaded: 'ViewContent',
      cta_clicked: 'ViewContent',
      intake_step_completed: 'ViewContent',
      resource_audio_played: 'ViewContent',
    };
    const metaEvent = metaEventByAction[action];
    if (metaEvent) {
      window.fbq?.('track', metaEvent, sanitizeTrackingParams(params));
    }
  } catch (error) {
    console.warn('[PontLook Analytics] Failed to send Meta Pixel event:', action, error);
  }

  if (isMixpanelInitialized) {
    try {
      mixpanel.track(action, sanitizeTrackingParams(params));
    } catch (error) {
      console.warn(
        '[PontLook Analytics] Failed to send Mixpanel event:',
        action,
        error
      );
    }
  }
}

/**
 * Stitch a converted lead to its anonymous Mixpanel profile.
 *
 * Mixpanel-only by design: never forwards email, phone, name, or company name
 * to GA4.
 */
export function identifyPontLookLead(profile: PontLookLeadProfile): void {
  if (!isBrowser() || !isProduction() || !isMixpanelInitialized) {
    return;
  }

  try {
    mixpanel.people.set({
      role: profile.role,
      locale: profile.locale,
      ...(profile.market ? { market: profile.market } : {}),
      ...(profile.accreditation ? { accreditation: profile.accreditation } : {}),
      last_conversion_at: new Date().toISOString(),
    });
  } catch (error) {
    console.warn('[PontLook Analytics] Failed to identify lead:', error);
  }
}
