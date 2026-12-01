'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { isArabicLocale } from '@/i18n/config';
import { trackPontLookEvent } from '@/lib/analytics';
import { EARTH_LAND_DATA } from './earthLandData';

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
    tabLabel: 'I am',
    tabs: { co: 'I need training', pr: 'I’m a provider' },
    co: {
      h: 'Find corporate training providers suited to your organisation.',
      s: 'Share your corporate training requirement once. We diagnose the need, evaluate suitable providers, and arrange curated introductions at no cost to your organisation.',
      a: 'Find a Training Partner',
      b: 'Join the Provider Network',
      ha: 'find-training',
      hb: 'for-providers',
    },
    pr: {
      h: 'Meet companies with a real corporate training need.',
      s: 'Skip cold outreach. We introduce you to organisations with a verified training requirement. No upfront or monthly fees: you pay only after a deal is closed.',
      a: 'Join the Provider Network',
      b: 'Find a Training Partner',
      ha: 'for-providers',
      hb: 'find-training',
    },
    note: 'Free for companies · Accreditation reviewed · Curated introductions',
  },
  ar: {
    tabLabel: 'أنا',
    tabs: { co: 'أحتاج إلى تدريب', pr: 'أنا مزود تدريب' },
    co: {
      h: 'اعثر على مزودي تدريب مؤسسي مناسبين لمنشأتك.',
      s: 'تشارك احتياجك التدريبي مرة واحدة. نشخّص الاحتياج، ونقيّم المزودين المناسبين، ونرتّب تقديمات مركزة دون أي تكلفة على منشأتك.',
      a: 'ابحث عن شريك تدريب',
      b: 'انضم إلى شبكة المزودين',
      ha: 'find-training',
      hb: 'for-providers',
    },
    pr: {
      h: 'التقِ بشركات لديها احتياج تدريب مؤسسي حقيقي.',
      s: 'تجاوز التواصل البارد. نعرّفك بمنشآت لديها احتياج تدريبي موثّق. بدون رسوم مسبقة أو شهرية: تدفع فقط بعد إغلاق الصفقة.',
      a: 'تقدّم إلى شبكة المزودين',
      b: 'ابحث عن شريك تدريب',
      ha: 'for-providers',
      hb: 'find-training',
    },
    note: 'مجاني للشركات · مراجعة الاعتماد · تقديمات مركزة',
  },
} as const;

export default function Hero() {
  const params = useParams();
  const lang = (params?.lang as string) || 'en';
  const isAr = isArabicLocale(lang);
  const [audience, setAudience] = useState<'co' | 'pr'>('co');
  const copy = HERO_COPY[isAr ? 'ar' : 'en'];
  const active = copy[audience];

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
      <div className="relative z-[3] mx-auto max-w-[1100px] px-5 pt-[150px]">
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
          {active.h}
        </h1>

        <p className="mx-auto mb-7 mt-5 max-w-[34em] font-sans text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">
          {active.s}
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
            className="inline-flex items-center justify-center rounded-full border border-white bg-white px-6 py-3 font-sans text-sm font-semibold tracking-tight text-black transition-colors duration-200 hover:bg-neutral-200"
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
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/40 px-6 py-3 font-sans text-sm font-semibold tracking-tight text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white hover:text-black"
          >
            {active.b}
          </Link>
        </div>

        <p className="mt-5 text-[13px] text-neutral-400">{copy.note}</p>
      </div>

      {/* Lowered edge-to-edge PontLook brand typography (unchanged) */}
      <div
        dir="ltr"
        style={{ direction: 'ltr' }}
        className="absolute inset-x-0 bottom-0 z-10 overflow-hidden px-[1vw] pointer-events-none select-none sm:bottom-[0.5vh] sm:px-[1.5vw]"
      >
        <h1
          id="big"
          dir="ltr"
          style={{ direction: 'ltr' }}
          className="flex w-full items-baseline justify-between whitespace-nowrap font-heading text-[clamp(4.2rem,22vw,25.5vw)] font-light leading-[0.78] tracking-tight text-[#DCDCDC] select-none"
          aria-label="PontLook"
        >
          {['P', 'o', 'n', 't', 'L', 'o', 'o', 'k'].map((char, idx) => (
            <b
              key={idx}
              className="inline-block shrink-0 animate-[in_0.5s_cubic-bezier(0.2,0.8,0.2,1)_forwards]"
              style={{ animationDelay: `${idx * 0.04}s` }}
            >
              <i
                className="inline-block not-italic will-change-transform"
                style={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
              >
                {char}
              </i>
            </b>
          ))}
        </h1>
      </div>
    </section>
  );
}
