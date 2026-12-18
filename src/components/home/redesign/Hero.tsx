'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackPontLookEvent } from '@/lib/analytics';
import s from './HomeRedesign.module.css';

export interface RedesignHeroProps {
  lang: string;
  lead: string;
  accent: string;
  subtitle: string;
  buyerCta: string;
  providerCta: string;
}

export default function RedesignHero({
  lang,
  lead,
  accent,
  subtitle,
  buyerCta,
  providerCta,
}: RedesignHeroProps) {
  const globeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = globeRef.current;
    if (!host) return;

    // A transferred canvas cannot be reused on a subsequent effect mount.
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block';
    host.append(canvas);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let worker: Worker | undefined;
    let fallback: Awaited<ReturnType<typeof import('./globe').createGlobe>>;

    const update = () => {
      const width = host.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const playing = visible && !document.hidden && !motion.matches;
      worker?.postMessage({ width, dpr, playing });
      fallback?.size(width, dpr);
      fallback?.draw(0);
    };

    if (canvas.transferControlToOffscreen && typeof Worker !== 'undefined') {
      worker = new Worker(new URL('./globe.worker.ts', import.meta.url));
      const surface = canvas.transferControlToOffscreen();
      worker.postMessage({ canvas: surface }, [surface]);
    } else {
      // Older browsers get the same projection as a still image.
      import('./globe').then(async ({ createGlobe }) => {
        fallback = await createGlobe(canvas);
        if (canvas.isConnected) update();
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(host);
    window.addEventListener('resize', update);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
      worker?.terminate();
      canvas.remove();
    };
  }, []);

  const buyerHref = `/${lang}/find-training#request-form`;
  const providerHref = `/${lang}/for-providers#provider-application-form`;

  return (
    <section className={s.hero} id="hero">
      <div ref={globeRef} className={s.globe} aria-hidden="true" />

      <h1 className={s.heroH1}>
        {lead}
        {accent ? <span className={s.o}> {accent}</span> : null}
      </h1>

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
          {buyerCta}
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
          {providerCta}
        </Link>
      </div>

      <div className={s.mark} aria-hidden="true">
        PontLook
      </div>
    </section>
  );
}
