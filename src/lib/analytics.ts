'use client';

import { sendGAEvent } from '@next/third-parties/google';

/**
 * PontLook GA4 conversion & funnel events.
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
    }
  | {
      action: 'provider_application_submitted';
      locale: string;
      market?: string;
      accreditation?: string;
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

/**
 * Fire a typed GA4 event.
 *
 * Safe no-op during SSR, outside production, or when the Measurement ID is
 * missing. This keeps local development and `/payload-admin` editor sessions
 * out of production analytics.
 */
export function trackPontLookEvent(payload: PontLookAnalyticsEvent): void {
  if (
    typeof window === 'undefined' ||
    process.env.NODE_ENV !== 'production' ||
    !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  ) {
    return;
  }

  const { action, ...params } = payload;

  try {
    sendGAEvent('event', action, params);
  } catch (error) {
    // Analytics must never break a conversion path.
    console.warn('[PontLook Analytics] Failed to send GA4 event:', action, error);
  }
}
