'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { isArabicLocale } from '@/i18n/config';
import { trackPontLookEvent } from '@/lib/analytics';
import { EARTH_LAND_DATA } from './earthLandData';
import TrustBar from './TrustBar';
import type { Dictionary } from '@/i18n/dictionaries/en';

const DEG = Math.PI / 180;
const LAND_WIDTH = 720;
const LAND_HEIGHT = 360;

/** [label, latitude, longitude, showLabel] */
const CITIES: ReadonlyArray<readonly [string, number, number, number]> = [
  ['Riyadh', 24.7, 46.7, 1],
  ['Jeddah', 21.5, 39.2, 1],
  ['Dubai', 25.2, 55.3, 1],
  ['Doha', 25.3, 51.5, 0],
  ['Kuwait City', 29.4, 48, 0],
  ['Muscat', 23.6, 58.4, 0],
];

const HERO_COPY = {
  en: {
    tabLabel: 'Audience',
    tabs: { co: 'Find Training', pr: 'For Providers' },
    co: {
      h: 'Find corporate training providers suited to your organisation.',
      s: 'Share your corporate training requirement once. We diagnose the need, evaluate suitable providers, and arrange curated introductions at no cost to your organisation.',
      a: 'Find a Training Partner',
      b: 'Join as a Provider',
      ha: 'find-training#request-form',
      hb: 'for-providers#provider-application-form',
    },
    pr: {
      h: 'Meet companies with a real corporate training need.',
      s: 'Skip cold outreach. We introduce you to organisations with a verified training requirement. No upfront or monthly fees: you pay only after a deal is closed.',
      a: 'Join as a Provider',
      b: 'Find a Training Partner',
      ha: 'for-providers#provider-application-form',
      hb: 'find-training#request-form',
    },
  },
  ar: {
    tabLabel: 'الجمهور المستهدف',
    tabs: { co: 'ابحث عن تدريب', pr: 'لمزودي التدريب' },
    co: {
      h: 'اعثر على مزودي تدريب مؤسسي مناسبين لمنشأتك.',
      s: 'تشارك احتياجك التدريبي مرة واحدة. نشخّص الاحتياج، ونقيّم المزودين المناسبين، ونرتّب تقديمات مركزة دون أي تكلفة على منشأتك.',
      a: 'ابحث عن شريك تدريب',
      b: 'انضم كمزود تدريب',
      ha: 'find-training#request-form',
      hb: 'for-providers#provider-application-form',
    },
    pr: {
      h: 'التقِ بشركات لديها احتياج تدريب مؤسسي حقيقي.',
      s: 'تجاوز التواصل البارد. نعرّفك بمنشآت لديها احتياج تدريبي موثّق. بدون رسوم مسبقة أو شهرية: تدفع فقط بعد إغلاق الصفقة.',
      a: 'انضم كمزود تدريب',
      b: 'ابحث عن شريك تدريب',
      ha: 'for-providers#provider-application-form',
      hb: 'find-training#request-form',
    },
  },
} as const;

export interface HeroMarketCopy {
  headline: string;
  subtitle: string;
  providerHeadline: string;
  providerSubtitle: string;
}

interface HeroProps {
  trustBar: Dictionary['trustBar'];
  market?: HeroMarketCopy;
}

export default function Hero({ trustBar, market }: HeroProps) {
  const params = useParams();
  const lang = (params?.lang as string) || 'en';
  const isAr = isArabicLocale(lang);
  const [audience, setAudience] = useState<'co' | 'pr'>('co');
  const copy = HERO_COPY[isAr ? 'ar' : 'en'];
  const active = copy[audience];
  const heading = market
    ? audience === 'co'
      ? market.headline
      : market.providerHeadline
    : active.h;
  const subheading = market
    ? audience === 'co'
      ? market.subtitle
      : market.providerSubtitle
    : active.s;
  const primaryIsProvider = active.ha.startsWith('for-providers');
  const secondaryIsProvider = active.hb.startsWith('for-providers');

  const providerCtaClass =
    'border border-[#FF5C00] bg-[#FF5C00] text-white shadow-lg shadow-orange-500/25 hover:border-[#FF6A1A] hover:bg-[#FF6A1A]';

  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let radius = 0;
    let centerX = 0;
    let centerY = 0;

    let xPoints = new Float32Array(0);
    let yPoints = new Float32Array(0);
    let zPoints = new Float32Array(0);
    let pointCount = 0;

    let frameId = 0;
    let cancelled = false;

    const projectCity = (lat: number, lon: number, l0: number): [number, number, number] => {
      const k = Math.cos(lat);
      const x = k * Math.sin(lon - l0);
      const y = Math.sin(lat);
      const z = k * Math.cos(lon - l0);
      return [x, y * 0.92 + z * 0.39, -0.39 * y + z * 0.92];
    };

    const buildPoints = (mask: Uint8Array) => {
      const xs: number[] = [];
      const ys: number[] = [];
      const zs: number[] = [];
      const step = 0.7;

      for (let lat = -86; lat <= 86; lat += step) {
        const n = Math.round((360 * Math.cos(lat * DEG)) / step);
        for (let j = 0; j < n; j++) {
          const lon = -180 + ((j + 0.5) * 360) / n;
          const col = Math.min(LAND_WIDTH - 1, Math.floor((lon + 180) * 2));
          const row = Math.min(LAND_HEIGHT - 1, Math.floor((90 - lat) * 2));
          const k = row * LAND_WIDTH + col;

          if ((mask[k >> 3] >> (7 - (k & 7))) & 1) {
            const a = lat * DEG;
            const o = lon * DEG;
            xs.push(Math.cos(a) * Math.sin(o));
            ys.push(Math.sin(a));
            zs.push(Math.cos(a) * Math.cos(o));
          }
        }
      }

      xPoints = Float32Array.from(xs);
      yPoints = Float32Array.from(ys);
      zPoints = Float32Array.from(zs);
      pointCount = xs.length;
    };

    const size = () => {
      width = hero.clientWidth;
      radius = Math.min(width * 0.78, 820);
      height = Math.round(radius * 0.62 + 30);
      centerX = width / 2;
      centerY = height + radius * 0.38;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      if (cancelled || !width || !height) return;

      const l0 = (50 + 11 * Math.sin(t / 6000)) * DEG;
      const cosL = Math.cos(l0);
      const sinL = Math.sin(l0);

      ctx.clearRect(0, 0, width, height);

      // Atmospheric sphere
      const glow = ctx.createRadialGradient(
        centerX,
        centerY - radius * 0.9,
        radius * 0.05,
        centerX,
        centerY,
        radius
      );
      glow.addColorStop(0, 'rgba(255,255,255,.16)');
      glow.addColorStop(0.45, 'rgba(255,255,255,.03)');
      glow.addColorStop(1, '#000');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Land points
      ctx.fillStyle = '#fff';
      for (let i = 0; i < pointCount; i++) {
        const x = xPoints[i] * cosL - zPoints[i] * sinL;
        const z = zPoints[i] * cosL + xPoints[i] * sinL;
        const y = yPoints[i] * 0.92 + z * 0.39;
        const depth = -0.39 * yPoints[i] + z * 0.92;

        if (depth > 0 && y > 0.3) {
          ctx.globalAlpha = 0.1 + 0.8 * Math.pow(depth, 0.7) * (0.35 + 0.65 * y);
          ctx.fillRect(centerX + x * radius, centerY - y * radius, 1.7, 1.7);
        }
      }
      ctx.globalAlpha = 1;

      // Horizon rim
      const rim = ctx.createLinearGradient(
        0,
        centerY - radius,
        0,
        centerY - radius * 0.45
      );
      rim.addColorStop(0, 'rgba(255,255,255,.95)');
      rim.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.lineWidth = 2;
      ctx.strokeStyle = rim;
      ctx.shadowColor = 'rgba(255,255,255,.55)';
      ctx.shadowBlur = 46;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;

      const cityPoints = CITIES.map((city) => {
        const p = projectCity(city[1] * DEG, city[2] * DEG, l0);
        return {
          x: centerX + p[0] * radius,
          y: centerY - p[1] * radius,
          depth: p[2],
          label: city[0],
          showLabel: city[3],
        };
      });

      // Connection arcs between GCC hubs
      ctx.strokeStyle = 'rgba(255,255,255,.35)';
      ctx.lineWidth = 1;
      [
        [0, 1],
        [0, 2],
        [0, 3],
      ].forEach(([a, b]) => {
        const from = cityPoints[a];
        const to = cityPoints[b];
        if (from.depth > 0 && to.depth > 0) {
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
        }
      });

      // City markers and pulse rings
      cityPoints.forEach((city, index) => {
        if (city.depth <= 0) return;

        const pulse = (t / 1400 + index * 0.3) % 1;

        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(city.x, city.y, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - pulse)})`;
        ctx.beginPath();
        ctx.arc(city.x, city.y, 3 + pulse * 16, 0, Math.PI * 2);
        ctx.stroke();

        if (city.showLabel) {
          ctx.fillStyle = 'rgba(255,255,255,.85)';
          ctx.font = '500 12px Inter, system-ui, sans-serif';
          ctx.fillText(city.label, city.x + 11, city.y - 9);
        }
      });
    };

    const loop = (t: number) => {
      if (cancelled) return;
      draw(t);
      if (!reducedMotion) {
        frameId = requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      size();
      if (reducedMotion) draw(0);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
      } else if (!reducedMotion) {
        cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(loop);
      }
    };

    size();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const start = () => {
      if (cancelled) return;
      if (reducedMotion) {
        draw(0);
      } else {
        frameId = requestAnimationFrame(loop);
      }
    };

    const landBytes = Uint8Array.from(atob(EARTH_LAND_DATA), (ch) =>
      ch.charCodeAt(0)
    );

    if (typeof DecompressionStream !== 'undefined') {
      new Response(
        new Blob([landBytes]).stream().pipeThrough(new DecompressionStream('deflate'))
      )
        .arrayBuffer()
        .then((buffer) => {
          if (cancelled) return;
          buildPoints(new Uint8Array(buffer));
          start();
        })
        .catch(() => {
          start();
        });
    } else {
      start();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <>
      <section
        ref={heroRef}
        id="hero"
        data-nav-dark="true"
        className="relative flex select-none flex-col items-center overflow-hidden bg-black text-center"
        style={{ minHeight: 'max(900px, 108svh)' }}
      >
      {/* Earth globe */}
      <canvas
        ref={canvasRef}
        id="g"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-[1] w-full"
        style={{
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0, #000 22%)',
          maskImage: 'linear-gradient(180deg, transparent 0, #000 22%)',
        }}
      />

      {/* Hero content */}
      <div className="relative z-[3] mx-auto max-w-[1100px] px-5 pt-[120px]">
        <div
          className="mb-7 inline-flex rounded-full border border-white/10 bg-[#0A0A0B]/80 p-1 backdrop-blur"
          role="tablist"
          aria-label={copy.tabLabel}
        >
          <button
            type="button"
            role="tab"
            aria-selected={audience === 'co'}
            onClick={() => setAudience('co')}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              audience === 'co'
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {copy.tabs.co}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={audience === 'pr'}
            onClick={() => setAudience('pr')}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              audience === 'pr'
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {copy.tabs.pr}
          </button>
        </div>

        <h1 className="mx-auto max-w-[13em] font-heading text-[clamp(34px,5.4vw,66px)] font-bold leading-[1.1] tracking-tight text-white">
          {heading}
        </h1>

        <p className="mx-auto mb-7 mt-5 max-w-[34em] font-sans text-[17px] font-normal leading-relaxed text-[#8C8C96]">
          {subheading}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${lang}/${active.ha}`}
            prefetch={false}
            onClick={() =>
              trackPontLookEvent({
                action: 'cta_clicked',
                locale: lang,
                cta_label: active.a,
                destination: `/${lang}/${active.ha}`,
                source_section: 'hero',
              })
            }
            className={`inline-flex items-center justify-center rounded-full px-[26px] py-[14px] font-sans text-[15px] font-semibold tracking-tight transition-colors duration-200 ${
              primaryIsProvider
                ? providerCtaClass
                : 'border border-white bg-white text-black hover:bg-[#d8d8dc]'
            }`}
          >
            {active.a}
          </Link>
          <Link
            href={`/${lang}/${active.hb}`}
            prefetch={false}
            onClick={() =>
              trackPontLookEvent({
                action: 'cta_clicked',
                locale: lang,
                cta_label: active.b,
                destination: `/${lang}/${active.hb}`,
                source_section: 'hero',
              })
            }
            className={`inline-flex items-center justify-center rounded-full px-[26px] py-[14px] font-sans text-[15px] font-semibold tracking-tight transition-colors duration-200 ${
              secondaryIsProvider
                ? providerCtaClass
                : 'border border-white bg-white text-black hover:bg-[#d8d8dc]'
            }`}
          >
            {active.b}
          </Link>
        </div>

      </div>

      {/* Edge-to-edge PontLook brand typography */}
      <div
        dir="ltr"
        style={{ direction: 'ltr' }}
        className="pointer-events-none absolute inset-x-0 bottom-[-0.15em] z-[2] select-none"
      >
        <div
          id="big"
          dir="ltr"
          role="img"
          aria-label="PontLook"
          style={{ direction: 'ltr' }}
          className="w-full whitespace-nowrap bg-gradient-to-b from-white via-white/55 to-white/[0.04] bg-clip-text text-center font-heading text-[clamp(90px,21vw,320px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent"
        >
          PontLook
        </div>
      </div>
      </section>

      <TrustBar
        copy={trustBar}
        audience={audience}
        onAudienceChange={setAudience}
        isAr={isAr}
        lang={lang}
      />
    </>
  );
}
