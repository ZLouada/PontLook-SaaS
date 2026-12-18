'use client';

type MixpanelClient = typeof import('mixpanel-browser').default;

export type Market = 'sa' | 'ae' | 'global';
export type FunnelSide = 'side_a_buyer' | 'side_b_provider' | 'general_contact';
export type ContactMethod = 'phone' | 'email' | 'whatsapp';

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
      funnel_side?: FunnelSide;
    }
  | {
      action: 'resource_audio_played';
      locale: string;
      slug: string;
      category: string;
      resource_category?: string;
      resource_slug?: string;
      funnel_side?: FunnelSide;
    };

export interface PontLookLeadProfile {
  email: string;
  role: 'company' | 'provider';
  locale: string;
  market?: string;
  companyName?: string;
  accreditation?: string;
}

let mixpanel: MixpanelClient | undefined;

const isProduction = () => process.env.NODE_ENV === 'production';
const isBrowser = () => typeof window !== 'undefined';

function hasAnalyticsConsent(): boolean {
  if (process.env.NEXT_PUBLIC_ANALYTICS_CONSENT_MODE !== 'on') return true;
  if (!isBrowser()) return true;
  try {
    return localStorage.getItem('pontlook_analytics_consent') !== 'denied';
  } catch {
    return true;
  }
}

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

const PII_KEY_PATTERN = /^(email|work_?email|business_?email|phone|phone_?number|whatsapp|whatsapp_?number|mobile|mobile_?number|name|full_?name|first_?name|last_?name|company|company_?name|organization|organization_?name|message|challenge|challenges|description|password|.*payment.*|.*card.*|cvv)$/i;
const ISO_4217_CURRENCIES = new Set(('AED AFN ALL AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BOV BRL BSD BTN BWP BYN BZD CAD CDF CHF CHE CHW CLP COU CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MXV MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SLL SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD USN UYI UYW UYU UZS VED VES VND VUV WST XAF XAG XAU XBA XBB XBC XBD XCD XDR XOF XPD XPF XPT XSU XTS XUA XXX YER ZAR ZMW ZWG').split(' '));
const EMAIL_PATTERN = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const PHONE_PATTERN = /(?:\+?\d[\d\s().-]{6,}\d)/g;

function cleanSearchText(value: string): string {
  return value.replace(EMAIL_PATTERN, '').replace(PHONE_PATTERN, '').replace(/\s+/g, ' ').trim();
}

function cleanUrl(value: string): string {
  const trimmed = value.trim();
  if (/^mailto:/i.test(trimmed)) return 'mailto:';
  if (/^tel:/i.test(trimmed)) return 'tel:';
  try {
    const url = new URL(trimmed, isBrowser() ? window.location.origin : 'https://pontlook.com');
    url.search = '';
    url.hash = '';
    if (/wa\.me$/i.test(url.hostname)) url.pathname = '/';
    return url.toString().slice(0, 100);
  } catch {
    return trimmed.split(/[?#]/, 1)[0].slice(0, 100);
  }
}

/** Scrub PII, URL query strings, and invalid GA4 value/currency pairs. */
export function sanitizeTrackingParams<T extends Record<string, unknown>>(params: T): T {
  const sanitized: Record<string, unknown> = {};
  Object.entries(params).forEach(([key, value]) => {
    const normalizedKey = key.toLowerCase();
    if (PII_KEY_PATTERN.test(normalizedKey)) return;
    if (value == null || typeof value === 'object') return;

    if (typeof value === 'string') {
      let cleanValue = value.trim();
      if (normalizedKey === 'link_url' || normalizedKey === 'destination_url' || normalizedKey === 'destination') {
        cleanValue = cleanUrl(cleanValue);
      } else if (normalizedKey === 'search_term' || normalizedKey === 'search_string' || normalizedKey === 'link_text' || normalizedKey === 'cta_name') {
        cleanValue = cleanSearchText(cleanValue);
      }
      if (cleanValue) sanitized[key] = cleanValue.slice(0, 100);
      return;
    }

    if (typeof value === 'number' && Number.isFinite(value)) sanitized[key] = value;
    else if (typeof value === 'boolean') sanitized[key] = value;
  });

  const validValue = typeof sanitized.value === 'number' && Number.isFinite(sanitized.value) && sanitized.value > 0 && sanitized.value !== 1;
  const validCurrency = typeof sanitized.currency === 'string' && ISO_4217_CURRENCIES.has(sanitized.currency.toUpperCase());
  if (validCurrency && typeof sanitized.currency === 'string') sanitized.currency = sanitized.currency.toUpperCase();
  if (!validValue || !validCurrency) {
    delete sanitized.value;
    delete sanitized.currency;
  }

  return sanitized as T;
}

function gaParams(params: Record<string, unknown>): Record<string, unknown> {
  const safe = sanitizeTrackingParams(params) as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(safe)
      .filter(([key]) => key.length <= 40)
      .slice(0, 25)
  );
}

function fireGa(eventName: string, params: Record<string, unknown>): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent() || !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  try {
    window.gtag?.('event', eventName, gaParams(params));
  } catch (error) {
    console.warn(`[PontLook Analytics] GA4 dispatch failed: ${eventName}`, error);
  }
}

function fireMeta(eventName: string, params: Record<string, unknown>, custom = false): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent()) return;
  try {
    const safeParams = sanitizeTrackingParams(params);
    if (custom) window.fbq?.('trackCustom', eventName, safeParams);
    else window.fbq?.('track', eventName, safeParams);
  } catch (error) {
    console.warn(`[PontLook Analytics] Meta Pixel dispatch failed: ${eventName}`, error);
  }
}

function trackMixpanel(eventName: string, params: Record<string, unknown>): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent() || !mixpanel) return;
  try {
    mixpanel.track(eventName, sanitizeTrackingParams(params));
  } catch (error) {
    console.warn(`[PontLook Analytics] Mixpanel dispatch failed: ${eventName}`, error);
  }
}

function dedupe(key?: string): boolean {
  if (!key || !isBrowser()) return false;
  try {
    const marker = `pontlook:tracked:${key}`;
    if (sessionStorage.getItem(marker) === '1') return true;
    sessionStorage.setItem(marker, '1');
  } catch {
    // Storage can be disabled; avoid breaking the conversion callback.
  }
  return false;
}

export function inferMarket(localeOrMarket?: string): Market {
  const normalized = (localeOrMarket || '').toLowerCase();
  if (/(^|[-_])(sa|ksa|saudi)([-_]|$)|saudi arabia/.test(normalized)) return 'sa';
  if (/(^|[-_])(ae|uae|emirates)([-_]|$)|united arab emirates/.test(normalized)) return 'ae';
  return 'global';
}

export function markLeadCaptured(): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem('pontlook_lead_captured', 'true');
  } catch {
    // Storage can be unavailable in privacy mode.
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
  form_name: 'contact_us' | 'company_intake' | 'provider_application' | string;
  form_id: string;
  lead_type: 'contact' | 'training_request' | 'provider_application';
  lead_source: 'website_contact_form' | 'website_company_intake' | 'website_provider_form';
  locale: string;
  market?: Market;
  funnel_side: FunnelSide;
  service_name?: string;
  dedupe_key: string;
}): void {
  if (dedupe(params.dedupe_key)) return;
  const { dedupe_key: _dedupeKey, ...properties } = params;
  const safe = sanitizeTrackingParams({ ...properties, market: params.market || inferMarket(params.locale) });
  fireGa('generate_lead', safe);
  fireMeta('Lead', safe);
  trackMixpanel('generate_lead', safe);
}

export function trackMeetingBooked(params: {
  locale: string;
  market?: Market;
  booking_type: string;
  dedupe_key: string;
}): void {
  if (dedupe(params.dedupe_key)) return;
  const { dedupe_key: _dedupeKey, ...properties } = params;
  const safe = { ...properties, market: params.market || inferMarket(params.locale), appointment_status: 'confirmed' };
  fireGa('meeting_booked', safe);
  fireMeta('Schedule', safe);
  trackMixpanel('meeting_booked', safe);
}

export function trackContactClick(params: {
  contact_method: ContactMethod;
  link_url: string;
  link_text: string;
  cta_name: string;
  cta_location: string;
  locale?: string;
  market?: Market;
}): void {
  const properties = {
    ...params,
    market: params.market || inferMarket(params.locale),
  };
  fireGa('contact_click', properties);
  fireMeta('Contact', properties);
  trackMixpanel('contact_click', properties);
}

export function trackFileDownload(params: {
  file_name: string;
  file_extension: string;
  link_url: string;
  download_category: string;
  locale?: string;
  resource_category?: string;
  resource_slug?: string;
  funnel_side?: FunnelSide;
}): void {
  const fileExtension = params.file_extension.replace(/^\./, '').toLowerCase();
  const properties = {
    file_name: params.file_name,
    file_extension: fileExtension,
    link_url: params.link_url,
    download_category: params.download_category,
    ...(params.locale ? { locale: params.locale } : {}),
    ...(params.resource_category ? { resource_category: params.resource_category } : {}),
    ...(params.resource_slug ? { resource_slug: params.resource_slug } : {}),
    ...(params.funnel_side ? { funnel_side: params.funnel_side } : {}),
  };
  fireGa('file_download', properties);
  fireMeta('FileDownload', {
    file_name: properties.file_name,
    file_extension: properties.file_extension,
    content_category: properties.download_category,
    link_url: properties.link_url,
  }, true);
  trackMixpanel('file_download', properties);
}

export function trackStaticPdfDownload(params: {
  file_name: string;
  link_url: string;
}): void {
  fireMeta('FileDownload', {
    file_name: params.file_name,
    file_extension: 'pdf',
    content_category: 'document',
    link_url: params.link_url,
  }, true);
}

export function trackSiteSearch(params: {
  search_term: string;
  locale: string;
  market?: Market;
}): void {
  const safe = sanitizeTrackingParams({
    search_term: params.search_term,
    locale: params.locale,
    market: params.market || inferMarket(params.locale),
  });
  fireGa('search', safe);
  fireMeta('Search', {
    search_string: safe.search_term,
    locale: safe.locale,
    market: safe.market,
  });
  trackMixpanel('search', safe);
}

export function trackServiceView(params: {
  service_name: string;
  service_category: string;
  content_id: string;
  content_name: string;
  content_category: string;
  page_type: string;
  content_kind: string;
  locale: string;
  market?: Market;
}): void {
  const safe = { ...params, market: params.market || inferMarket(params.locale) };
  fireGa('view_service', safe);
  fireMeta('ViewContent', safe);
  trackMixpanel('view_service', safe);
}

export function trackCtaClick(params: {
  cta_name: string;
  cta_location: string;
  link_url: string;
  link_text: string;
  locale?: string;
  market?: Market;
}): void {
  fireGa('cta_click', params);
  fireMeta('CTA_Click', params, true);
  trackMixpanel('cta_click', params);
}

export function trackResourceShare(params: {
  method: string;
  content_type: string;
  item_id: string;
  locale?: string;
}): void {
  fireGa('share', params);
  trackMixpanel('share', params);
}

export function trackSelectContent(params: {
  content_id: string;
  content_type: string;
  locale?: string;
  service_name?: string;
}): void {
  fireGa('select_content', params);
  fireMeta('ViewContent', {
    content_name: params.service_name || params.content_id,
    content_category: params.content_type,
    page_type: 'content',
    content_kind: params.content_type,
    content_id: params.content_id,
  });
  trackMixpanel('select_content', params);
}

export function trackNewsletterSignup(params: {
  locale: string;
  registration_type: string;
  dedupe_key: string;
}): void {
  if (dedupe(params.dedupe_key)) return;
  const { dedupe_key: _dedupeKey, ...properties } = params;
  fireGa('sign_up', properties);
  fireMeta('CompleteRegistration', properties);
  trackMixpanel('sign_up', properties);
}

/**
 * Initialise Mixpanel once and update locale super-properties. Autocapture remains
 * disabled to protect Smoothness V1 and avoid unreviewed DOM collection.
 */
export async function initMixpanelClient(locale: string): Promise<void> {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent()) return;
  const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN?.trim();
  if (!token) return;

  try {
    const { default: client } = await import('mixpanel-browser');
    if (!hasAnalyticsConsent()) return;
    if (!mixpanel) {
      client.init(token, {
        api_host: process.env.NEXT_PUBLIC_MIXPANEL_API_HOST?.trim() || 'https://api.mixpanel.com',
        track_pageview: false,
        persistence: 'localStorage',
        autocapture: false,
        ignore_dnt: false,
      });
      mixpanel = client;
    }
    mixpanel.register({ locale, base_language: locale.startsWith('ar') ? 'ar' : 'en' });
  } catch (error) {
    console.warn('[PontLook Analytics] Failed to initialise Mixpanel:', error);
  }
}

/** Legacy events retained for Mixpanel compatibility; conversions use trackLeadSuccess. */
export function trackPontLookEvent(payload: PontLookAnalyticsEvent): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent()) return;
  const { action, ...params } = payload;

  if (action === 'cta_clicked') {
    const ctaEvent = payload as Extract<PontLookAnalyticsEvent, { action: 'cta_clicked' }>;
    const ctaParams = {
      cta_name: ctaEvent.cta_label,
      cta_location: ctaEvent.source_section || 'unknown',
      link_url: ctaEvent.destination,
      link_text: ctaEvent.cta_label,
      locale: ctaEvent.locale,
    };
    fireGa('cta_click', ctaParams);
    fireMeta('CTA_Click', ctaParams, true);
    trackMixpanel('cta_clicked', sanitizeTrackingParams(params));
    return;
  }

  if (action === 'resource_downloaded') {
    // Download handlers use trackFileDownload to avoid Enhanced Measurement duplication.
    trackMixpanel(action, sanitizeTrackingParams(params));
    return;
  }

  if (action === 'company_request_submitted' || action === 'provider_application_submitted') {
    // Keep legacy event only in Mixpanel; the standard GA4/Meta conversion is sent once by trackLeadSuccess.
    trackMixpanel(action, sanitizeTrackingParams(params));
    return;
  }

  const safe = sanitizeTrackingParams(params);
  fireGa(action, safe);
  if (action === 'resource_audio_played') {
    const audioEvent = payload as Extract<PontLookAnalyticsEvent, { action: 'resource_audio_played' }>;
    fireMeta('ViewContent', {
      content_name: audioEvent.slug,
      content_category: audioEvent.resource_category || audioEvent.category,
      content_id: audioEvent.resource_slug || audioEvent.slug,
      page_type: 'resource',
      content_kind: 'audio',
    });
  }
  trackMixpanel(action, safe);
}

/** No raw identifier is forwarded to analytics; segmentation remains anonymous. */
export function identifyPontLookLead(profile: PontLookLeadProfile): void {
  if (!isBrowser() || !isProduction() || !hasAnalyticsConsent() || !mixpanel) return;
  try {
    mixpanel.people.set({
      role: profile.role,
      locale: profile.locale,
      market: inferMarket(profile.market || profile.locale),
      ...(profile.accreditation ? { accreditation: profile.accreditation } : {}),
      last_conversion_at: new Date().toISOString(),
    });
  } catch (error) {
    console.warn('[PontLook Analytics] Failed to update anonymous lead profile:', error);
  }
}
