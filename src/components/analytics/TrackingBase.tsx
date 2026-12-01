'use client';
/* eslint-disable @next/next/no-img-element */

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useEffect, useRef } from 'react';
import { trackContactClick, trackFileDownload } from '@/lib/analytics';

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
  const allowed = typeof window !== 'undefined' && hasAnalyticsConsent();

  useEffect(() => {
    if (!allowed) return;

    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a') : null;
      if (!target) return;
      const href = target.getAttribute('href') || '';

      if (href.startsWith('mailto:')) {
        trackContactClick('email', 'global');
      } else if (href.startsWith('tel:')) {
        trackContactClick('phone', 'global');
      } else if (/wa\.me|whatsapp/i.test(href)) {
        trackContactClick('whatsapp', 'global');
      } else if (/\.(pdf|doc|docx|zip|ppt|pptx)(?:[?#]|$)/i.test(href)) {
        const url = new URL(href, window.location.origin);
        const name = url.pathname.split('/').pop() || 'document';
        trackFileDownload({
          file_name: name,
          file_type: name.split('.').pop() || 'unknown',
          locale: pathname,
          content_id: url.pathname,
          resource_slug: name,
          funnel_side: 'general',
        });
      }
    };

    document.addEventListener('click', onDocumentClick, true);

    if (gaId && typeof window.gtag === 'function' && lastGaPath.current !== pathname) {
      lastGaPath.current = pathname;
      window.gtag('event', 'page_view', {
        page_location: window.location.href,
        page_path: pathname,
        page_title: document.title,
      });
    }

    if (pixelId && typeof window.fbq === 'function' && lastPixelPath.current !== pathname) {
      lastPixelPath.current = pathname;
      window.fbq('track', 'PageView', {
        page_path: pathname,
        page_location: window.location.href,
      });
    }

    return () => document.removeEventListener('click', onDocumentClick, true);
  }, [pathname, allowed]);

  if (!allowed || (!gaId && !pixelId)) return null;

  return (
    <>
      {gaId ? (
        <>
          <Script id="ga4-base" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script
            id="ga4-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${gaId}',{send_page_view:true});`,
            }}
          />
        </>
      ) : null}
      {pixelId ? (
        <>
          <Script
            id="meta-pixel"
            strategy="afterInteractive"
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
