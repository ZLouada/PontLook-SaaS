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

  useEffect(() => {
    const host = globeRef.current;
    if (!host) return;

    const section = host.closest('section');
    if (!section) return;
    let visible = false;
    let worker: Worker | undefined;
    let fallback: Awaited<ReturnType<typeof import('./globe').createGlobe>>;
    let requestedFallback = false;
    let frame = 0;
    let aim = 0;

    const update = () => {
      const width = host.clientWidth;
      if (!width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2, 1600 / width);
      const playing = visible && !document.hidden && !motionPaused();
      worker?.postMessage({ width, dpr, playing });
      fallback?.size(width, dpr);
      fallback?.draw(0);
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
      fallback = await createGlobe(canvas);
      if (canvas.isConnected) update();
    };
    const canvas = surface();
    if (canvas.transferControlToOffscreen && typeof Worker !== 'undefined') {
      try {
        worker = new Worker(new URL('./globe.worker.ts', import.meta.url));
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

    const point = (event: PointerEvent) => {
      if (!visible || motionPaused() || event.pointerType === 'touch' || !worker) return;
      aim = event.type === 'pointerleave' ? 0 : (event.clientX / window.innerWidth) * 2 - 1;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        worker?.postMessage({ aim });
      });
    };
    section.addEventListener('pointermove', point);
    section.addEventListener('pointerleave', point);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(host);
    window.addEventListener('resize', update);
    document.addEventListener('visibilitychange', update);
    const unsubscribe = subscribeMotion(update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      document.removeEventListener('visibilitychange', update);
      unsubscribe();
      worker?.terminate();
      section.removeEventListener('pointermove', point);
      section.removeEventListener('pointerleave', point);
      cancelAnimationFrame(frame);
      host.replaceChildren();
    };
  }, []);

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
          <div className={s.orbit} aria-hidden="true">
            <div className={s.globe} ref={globeRef} />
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
