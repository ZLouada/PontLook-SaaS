'use client';
/* eslint-disable @next/next/no-img-element */

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { GoogleTagManager } from '@next/third-parties/google';
import { useEffect, useRef, useState } from 'react';
import { inferMarket, trackContactClick, trackServiceView, trackStaticPdfDownload } from '@/lib/analytics';

const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || '';
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
const consentEnabled = process.env.NEXT_PUBLIC_ANALYTICS_CONSENT_MODE === 'on';

function hasAnalyticsConsent(): boolean {
  if (!consentEnabled) return true;
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem('pontlook_analytics_consent') !== 'denied';
  } catch {
    return true;
  }
}

export default function TrackingBase() {
  const pathname = usePathname();
  const lastGaPath = useRef<string | null>(pathname);
  const lastPixelPath = useRef<string | null>(pathname);
  const lastServiceViewPath = useRef<string | null>(null);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(hasAnalyticsConsent());
  }, [pathname]);

  useEffect(() => {
    if (!allowed) return;

    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a') : null;
      if (!target) return;
      const href = target.getAttribute('href') || '';
      let resolvedUrl: URL | null = null;
      try {
        resolvedUrl = new URL(href, window.location.origin);
      } catch {
        // Ignore malformed anchors; contact links still use their scheme prefix below.
      }
      if (resolvedUrl?.pathname.toLowerCase().endsWith('.pdf')) {
        const fileName = resolvedUrl.pathname.split('/').pop() || 'download.pdf';
        trackStaticPdfDownload({
          file_name: fileName,
          link_url: href,
        });
        return;
      }

      const linkText = target.getAttribute('data-cta-name') || target.textContent?.trim() || 'Contact link';
      const ctaName = target.getAttribute('data-cta-name') || linkText;
      const ctaLocation = target.getAttribute('data-cta-location') || pathname;
      const base = {
        link_url: href,
        link_text: linkText,
        cta_name: ctaName,
        cta_location: ctaLocation,
        locale: document.documentElement.lang || 'en',
        market: inferMarket(document.documentElement.lang || pathname),
      };

      if (href.startsWith('mailto:')) {
        trackContactClick({ ...base, contact_method: 'email' });
      } else if (href.startsWith('tel:')) {
        trackContactClick({ ...base, contact_method: 'phone' });
      } else if (/wa\.me|whatsapp/i.test(href)) {
        trackContactClick({ ...base, contact_method: 'whatsapp' });
      }
    };

    document.addEventListener('click', onDocumentClick, true);

    if (gaId && typeof window.gtag === 'function' && lastGaPath.current !== pathname) {
      lastGaPath.current = pathname;
      window.gtag('event', 'page_view', {
        page_location: `${window.location.origin}${pathname}`,
        page_path: pathname,
        page_title: document.title,
      });
    }

    if (pixelId && typeof window.fbq === 'function' && lastPixelPath.current !== pathname) {
      lastPixelPath.current = pathname;
      window.fbq('track', 'PageView', {
        page_path: pathname,
        page_location: `${window.location.origin}${pathname}`,
      });
    }

    if (lastServiceViewPath.current !== pathname) {
      const segments = pathname.split('/').filter(Boolean);
      const routeSegments = segments.slice(1);
      const route = routeSegments.join('/');
      const locale = segments[0] || 'en';
      const market = inferMarket(locale);
      const resourceReserved = new Set(['blog', 'downloads', 'podcasts', 'events']);
      let serviceView: Parameters<typeof trackServiceView>[0] | null = null;

      if (route === 'find-training') {
        serviceView = {
          service_name: 'Corporate Training Matchmaking',
          service_category: 'Training Request',
          content_id: pathname,
          content_name: 'Find Training',
          content_category: 'Corporate Training',
          page_type: 'service',
          content_kind: 'service',
          locale,
          market,
        };
      } else if (route === 'for-providers') {
        serviceView = {
          service_name: 'Training Provider Network',
          service_category: 'Provider Partnership',
          content_id: pathname,
          content_name: 'For Training Providers',
          content_category: 'Provider Services',
          page_type: 'service',
          content_kind: 'service',
          locale,
          market,
        };
      } else if (route.startsWith('resources/') && routeSegments.length === 2 && !resourceReserved.has(routeSegments[1])) {
        const resourceSlug = routeSegments[1];
        serviceView = {
          service_name: 'PontLook Resource',
          service_category: 'Corporate Training Resources',
          content_id: resourceSlug,
          content_name: resourceSlug,
          content_category: 'Resources',
          page_type: 'resource_detail',
          content_kind: 'resource',
          locale,
          market,
        };
      }

      if (serviceView) trackServiceView(serviceView);
      lastServiceViewPath.current = pathname;
    }

    return () => document.removeEventListener('click', onDocumentClick, true);
  }, [pathname, allowed]);

  if (!allowed || (!gtmId && !gaId && !pixelId)) return null;

  return (
    <>
      {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
      {gaId ? (
        <>
          <Script id="ga4-base" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
          <Script
            id="ga4-init"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${gaId}',{send_page_view:true,page_location:location.origin+location.pathname,page_path:location.pathname});`,
            }}
          />
        </>
      ) : null}
      {pixelId ? (
        <>
          <Script
            id="meta-pixel"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`,
            }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              alt=""
              src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
            />
          </noscript>
        </>
      ) : null}
    </>
  );
}
