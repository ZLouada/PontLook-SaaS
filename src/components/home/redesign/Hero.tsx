'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowDown } from '@/components/icons';
import { trackPontLookEvent } from '@/lib/analytics';
import { toggleMotion, useMotionPaused, subscribeMotion, motionPaused } from './useHomeMotion';
import s from './HomeRedesign.module.css';

export interface RedesignHeroProps {
  lang: string;
  lead: string;
  accent: string;
  subtitle: string;
  buyerCta: string;
  providerCta: string;
}

// Keep words intact for Arabic shaping and preserve real whitespace for selection.
function Title({ text }: { text: string }) {
  return text.split(' ').map((word, index) => (
    <span key={index}>
      {index > 0 ? ' ' : null}
      <span className={s.heroWord} style={{ '--delay': index * 37 + 'ms' } as CSSProperties}>
        {word}
      </span>
    </span>
  ));
}

export default function RedesignHero({
  lang,
  lead,
  accent,
  subtitle,
  buyerCta,
  providerCta,
}: RedesignHeroProps) {
  const paused = useMotionPaused();
  const arabic = lang.startsWith('ar');
  const pauseLabel = arabic ? 'إيقاف الحركة مؤقتًا' : 'Pause animations';
  const playLabel = arabic ? 'استئناف الحركة' : 'Resume animations';
  const globeRef = useRef<HTMLDivElement>(null);

  const labelsRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const host = globeRef.current;
    if (!host) return;

    const labels = labelsRef.current;
    const resetButton = resetRef.current;
    if (!labels || !resetButton) return;
    const place = (points?: number[]) => {
      labels.hidden = !points?.length;
      if (!points?.length) return;
      Array.from(labels.children).forEach((label, i) => {
        (label as HTMLElement).style.transform =
          `translate(${points[2 * i]}px,${points[2 * i + 1]}px) translate(${i === 1 ? '-100%' : '0'},-50%)`;
      });
    };
    const constrained =
      (navigator.hardwareConcurrency || 8) <= 4 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    let visible = false;
    let worker: Worker | undefined;
    let fallback: Awaited<ReturnType<typeof import('./globe').createGlobe>> | undefined;
    let requestedFallback = false;

    let rotation = 0;
    let drag: { x: number; start: number; id: number } | null = null;
    let pending = 0;
    const update = () => {
      const width = host.clientWidth;
      if (!width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, constrained ? 1.5 : 2, 1600 / width);
      const playing = visible && !document.hidden && !motionPaused();
      worker?.postMessage({
        width,
        dpr,
        playing: playing && !drag,
        fps: constrained ? 18 : 30,
        rotation,
        arabic,
      });
      fallback?.size(width, dpr);
      if (fallback) place(fallback.draw(0, rotation, arabic));
    };

    // A transferred canvas needs replacing if worker startup fails.
    const surface = () => {
      const canvas = document.createElement('canvas');
      host.replaceChildren(canvas);
      return canvas;
    };
    const still = async () => {
      if (requestedFallback || !host.isConnected) return;
      requestedFallback = true;
      worker?.terminate();
      worker = undefined;
      const canvas = surface();
      const { createGlobe } = await import('./globe');
      if (!canvas.isConnected) return;
      fallback = await createGlobe(canvas).catch(() => undefined);
      if (canvas.isConnected) update();
    };
    const canvas = surface();
    if (canvas.transferControlToOffscreen && typeof Worker !== 'undefined') {
      try {
        worker = new Worker(new URL('./globe.worker.ts', import.meta.url));
        worker.onmessage = ({ data }) => {
          if (data === 'unavailable') void still();
          else place(data);
        };
        worker.onerror = () => {
          void still();
        };
        const offscreen = canvas.transferControlToOffscreen();
        worker.postMessage({ canvas: offscreen }, [offscreen]);
      } catch {
        void still();
      }
    } else {
      void still();
    }

    const start = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { x: event.clientX, start: rotation, id: event.pointerId };
      host.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      rotation = drag.start - ((event.clientX - drag.x) * 135) / host.clientWidth;
      if (!pending)
        pending = requestAnimationFrame(() => {
          pending = 0;
          update();
        });
    };
    const stop = () => {
      drag = null;
      update();
    };
    const keys = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') rotation += 10;
      else if (event.key === 'ArrowRight') rotation -= 10;
      else if (event.key === 'Home') rotation = 0;
      else return;
      event.preventDefault();
      update();
    };
    const reset = () => {
      rotation = 0;
      update();
    };
    const handlers = new AbortController();
    const options = { signal: handlers.signal };
    host.addEventListener('pointerdown', start, options);
    host.addEventListener('pointermove', move, options);
    host.addEventListener('lostpointercapture', stop, options);
    host.addEventListener('keydown', keys, options);
    host.addEventListener('dblclick', reset, options);
    resetButton.addEventListener('click', reset, options);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(host);
    const resize = new ResizeObserver(update);
    resize.observe(host);
    document.addEventListener('visibilitychange', update);
    const unsubscribe = subscribeMotion(update);
    return () => {
      handlers.abort();
      cancelAnimationFrame(pending);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange', update);
      unsubscribe();
      worker?.terminate();
      host.replaceChildren();
    };
  }, [arabic]);

  const buyerHref = `/${lang}/find-training#request-form`;
  const providerHref = `/${lang}/for-providers#provider-application-form`;

  return (
    <section className={s.hero} id="hero" data-nav-theme="dark">
      <div className={s.wrap}>
        <div className={s.heroGrid}>
          <div className={s.heroCopy}>
            <span className={s.signature} aria-hidden="true">
              PontLook
            </span>
            <h1 className={s.heroH1}>
              <Title text={lead} />
              {accent ? (
                <span className={s.o}>
                  {' '}
                  <Title text={accent} />
                </span>
              ) : null}
            </h1>
          </div>
          <div className={s.orbit}>
            <div
              className={s.globe}
              ref={globeRef}
              tabIndex={0}
              role="group"
              aria-label={
                arabic
                  ? 'مجسم الأرض. اسحب أو استخدم الأسهم للتدوير، ومفتاح Home للعودة إلى الخليج'
                  : 'Earth at night. Drag or use left and right arrows to rotate. Press Home to return to the Gulf.'
              }
            />
            <div ref={labelsRef} className={s.cities} hidden aria-hidden="true">
              {(arabic ? ['الرياض', 'جدة', 'دبي'] : ['Riyadh', 'Jeddah', 'Dubai']).map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
            <span className={s.sun} aria-hidden="true" />
          </div>
        </div>
        <div className={s.heroFoot}>
          <p className={s.heroSub}>{subtitle}</p>
          <div className={s.heroCta}>
            <Link
              href={buyerHref}
              prefetch={false}
              onClick={() =>
                trackPontLookEvent({
                  action: 'cta_clicked',
                  locale: lang,
                  cta_label: buyerCta,
                  destination: buyerHref,
                  source_section: 'hero',
                })
              }
              className={`${s.btn} ${s.btnP}`}
            >
              {buyerCta} <ArrowUpRight size={17} aria-hidden />
            </Link>
            <Link
              href={providerHref}
              prefetch={false}
              onClick={() =>
                trackPontLookEvent({
                  action: 'cta_clicked',
                  locale: lang,
                  cta_label: providerCta,
                  destination: providerHref,
                  source_section: 'hero',
                })
              }
              className={`${s.btn} ${s.btnG}`}
            >
              {providerCta} <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
        </div>

        <button
          ref={resetRef}
          type="button"
          className={s.recenter}
          aria-label={arabic ? 'إعادة التركيز على الخليج' : 'Recenter on the Gulf'}
        >
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="2" />
            <path d="M12 1v5m0 12v5M1 12h5m12 0h5" />
          </svg>
          {arabic ? 'منطقة الخليج' : 'Gulf region'}
        </button>
        <button
          className={s.motionButton}
          type="button"
          aria-label={paused ? playLabel : pauseLabel}
          onClick={toggleMotion}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 2h3v12H4zM9 2h3v12H9z'} />
          </svg>
        </button>
        <a
          className={s.scrollCue}
          href="#trust"
          aria-label={lang.startsWith('ar') ? 'انتقل إلى القسم التالي' : 'Scroll to next section'}
        >
          <ArrowDown size={18} aria-hidden />
        </a>
      </div>
    </section>
  );
}
