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

/**
 * Initialise the Mixpanel browser SDK once per session and keep the locale
 * super-properties current across language switches.
 *
 * Safe no-op during SSR, outside production, or when the project token is
 * missing. `/payload-admin` and `/payload-api` never mount the provider, so
 * editor sessions stay out of product analytics.
 */
export function initMixpanelClient(locale: string): void {
  if (!isBrowser() || !isProduction()) {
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
  if (!isBrowser() || !isProduction()) {
    return;
  }

  const { action, ...params } = payload;

  if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
    try {
      sendGAEvent('event', action, params);
    } catch (error) {
      console.warn('[PontLook Analytics] Failed to send GA4 event:', action, error);
    }
  }

  if (isMixpanelInitialized) {
    try {
      mixpanel.track(action, params);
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
