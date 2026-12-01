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
    }
  | {
      action: 'resource_audio_played';
      locale: string;
      slug: string;
      category: string;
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
  if (!isBrowser()) return false;
  try {
    return localStorage.getItem('pontlook_analytics_consent') === 'granted';
  } catch {
    return false;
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
  'work_email',
  'business_email',
  'phone',
  'phone_number',
  'name',
  'full_name',
  'company_name',
  'organization_name',
  'password',
  'payment',
]);

export function sanitizeTrackingParams<T extends Record<string, unknown>>(params: T): T {
  const sanitized: Record<string, unknown> = {};
  Object.entries(params).forEach(([key, value]) => {
    const normalizedKey = key.toLowerCase();
    if (PII_KEYS.has(normalizedKey)) return;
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
    const marker = `pontlook:tracked:${dedupeKey}`;
    if (sessionStorage.getItem(marker) === '1') return;
    sessionStorage.setItem(marker, '1');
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

export function trackLeadSuccess(params: {
  form_name: string;
  lead_type: 'company' | 'provider' | 'contact' | 'quote' | 'demo';
  locale: string;
  method: 'contact_form' | 'quote_form' | 'demo_request' | 'provider_application' | 'intake_form';
  market?: string;
  service_name?: string;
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
      company_request_submitted: 'Lead',
      provider_application_submitted: 'Lead',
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
    const normalizedEmail = profile.email.trim().toLowerCase();
    if (!normalizedEmail) {
      return;
    }

    mixpanel.identify(normalizedEmail);
    mixpanel.people.set({
      $email: normalizedEmail,
      role: profile.role,
      locale: profile.locale,
      ...(profile.market ? { market: profile.market } : {}),
      ...(profile.companyName ? { company_name: profile.companyName } : {}),
      ...(profile.accreditation ? { accreditation: profile.accreditation } : {}),
      last_conversion_at: new Date().toISOString(),
    });
  } catch (error) {
    console.warn('[PontLook Analytics] Failed to identify lead:', error);
  }
}
