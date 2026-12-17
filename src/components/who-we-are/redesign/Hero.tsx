'use client';

import { useEffect, useRef } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from '@/components/home/TrackedLink';
import s from './WhoRedesign.module.css';
import { Arrow } from './shared';

type HeroCopy = Dictionary['pages']['whoWeAre']['hero'];

interface HeroProps {
  lang: string;
  copy: HeroCopy;
  isAr: boolean;
}

const TAU = Math.PI * 2;

const LABELS = {
  en: { need: 'Company need', fit: 'Provider fit', aligned: 'Aligned' },
  ar: { need: 'احتياج الشركة', fit: 'ملاءمة المزود', aligned: 'متوافق' },
};

export default function WhoRedesignHero({ lang, copy, isAr }: HeroProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const labels = isAr ? LABELS.ar : LABELS.en;
  const wordmark = copy.h1Accent.split(/\s+/).filter(Boolean).pop() ?? copy.h1Accent;

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!box || !canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const font = isAr
      ? 'Cairo, system-ui, sans-serif'
      : 'Poppins, Inter, system-ui, sans-serif';
    const monoFont = isAr ? 'Cairo, system-ui, sans-serif' : "'JetBrains Mono', monospace";

    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;
    let cancelled = false;
    let pointerX = 0;
    let pointerY = 0;

    // Deterministic particle field, same seed for stable SSR-free rendering.
    let seed = 11;
    const random = () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const particles = Array.from({ length: 190 }, (_, i) => ({
      side: i % 2,
      angle: random() * TAU,
      radius: Math.sqrt(random()) * 0.96,
      speed: 0.2 + random() * 0.6,
      phase: random() * TAU,
      size: 0.8 + random() * 1.5,
    }));

    const size = () => {
      const rect = box.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const cubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    const draw = (now: number) => {
      if (cancelled || !width || !height) return;
      const t = now;
      const radius = Math.min(width * 0.27, height * 0.3);
      const overlap =
        (reducedMotion ? 0.62 : cubic(Math.min(1, t / 2600)) * 0.52) +
        pointerX * 0.22 +
        Math.sin(t * 0.0007) * 0.03;
      const distance = 2 * radius * (1.14 - overlap);
      const cx = width * 0.5 + pointerX * 14;
      const cy = height * 0.5 + pointerY * 14;
      const ax = cx - distance / 2;
      const bx = cx + distance / 2;

      ctx.clearRect(0, 0, width, height);

      [ax, bx].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, cy, radius, 0, TAU);
        ctx.fillStyle = 'rgba(255,255,255,.035)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.4)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      ctx.save();
      ctx.beginPath();
      ctx.arc(ax, cy, radius, 0, TAU);
      ctx.clip();
      ctx.beginPath();
      ctx.arc(bx, cy, radius, 0, TAU);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      glow.addColorStop(0, 'rgba(255,106,26,.45)');
      glow.addColorStop(1, 'rgba(255,106,26,.16)');
      ctx.fillStyle = glow;
      ctx.fill();
      ctx.restore();

      [ax, bx].forEach((x, index) => {
        const other = index === 0 ? bx : ax;
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, cy, radius, 0, TAU);
        ctx.clip();
        ctx.beginPath();
        ctx.arc(other, cy, radius, 0, TAU);
        ctx.strokeStyle = '#FF6A1A';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      });

      particles.forEach((particle) => {
        const startX = particle.side ? bx : ax;
        const angle =
          particle.angle + t * 0.00009 * particle.speed * (particle.side ? 1 : -1);
        const rad =
          particle.radius * radius * 0.97 * (1 + Math.sin(t * 0.0006 * particle.speed + particle.phase) * 0.03);
        const x = startX + Math.cos(angle) * rad;
        const y = cy + Math.sin(angle) * rad;
        const lens =
          Math.hypot(x - ax, y - cy) < radius && Math.hypot(x - bx, y - cy) < radius;
        ctx.fillStyle = lens ? '#FF6A1A' : 'rgba(255,255,255,.55)';
        ctx.globalAlpha = lens ? 1 : 0.7;
        ctx.beginPath();
        ctx.arc(x, y, lens ? particle.size + 0.8 : particle.size, 0, TAU);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      ctx.textAlign = 'center';
      ctx.font = `500 11.5px ${monoFont}`;
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      ctx.fillText(labels.need, ax - radius * 0.3, cy - radius - 16);
      ctx.fillText(labels.fit, bx + radius * 0.3, cy - radius - 16);

      const lensWidth = 2 * radius - distance;
      if (lensWidth > radius * 0.45) {
        ctx.fillStyle = '#FF6A1A';
        ctx.font = `600 15px ${font}`;
        ctx.globalAlpha = Math.min(1, (lensWidth - radius * 0.45) / (radius * 0.3));
        ctx.fillText(labels.aligned, cx, cy + 5);
        ctx.globalAlpha = 1;
      }
    };

    const loop = (now: number) => {
      if (cancelled) return;
      draw(now);
      if (!reducedMotion) frame = requestAnimationFrame(loop);
    };

    const onResize = () => {
      size();
      if (reducedMotion) draw(performance.now());
    };

    size();
    window.addEventListener('resize', onResize);

    const onMove = (event: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
    };
    hero.addEventListener('mousemove', onMove);

    const io = new IntersectionObserver((entries) => {
      const next = entries[0].isIntersecting;
      if (next && !visible && !reducedMotion) {
        visible = true;
        frame = requestAnimationFrame(loop);
      } else if (!next) {
        visible = false;
        cancelAnimationFrame(frame);
      }
    });
    io.observe(hero);

    if (reducedMotion) {
      draw(performance.now());
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      hero.removeEventListener('mousemove', onMove);
    };
  }, [isAr, labels.aligned, labels.fit, labels.need]);

  return (
    <section ref={heroRef} className={s.hero} id="hero">
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <div className={s.mono}>{copy.eyebrow}</div>

          <h1
            className={s.heroH1}
            aria-label={`${copy.h1Lead} ${copy.h1Accent}`}
          >
            {copy.h1Lead} <span className={s.o}>{copy.h1Accent}</span>
          </h1>

          <p className={s.lead}>{copy.intro}</p>

          <div className={s.cta}>
            <TrackedLink
              href={`/${lang}/find-training#request-form`}
              locale={lang}
              label={copy.primaryCta}
              section="who_we_are_hero"
              className={`${s.btn} ${s.btnP}`}
            >
              {copy.primaryCta}
              <Arrow />
            </TrackedLink>
            <TrackedLink
              href={`/${lang}/for-providers#provider-application-form`}
              locale={lang}
              label={copy.secondaryCta}
              section="who_we_are_hero"
              className={`${s.btn} ${s.btnG}`}
            >
              {copy.secondaryCta}
            </TrackedLink>
          </div>
        </div>

        <div ref={boxRef} className={s.ringsBox}>
          <canvas
            ref={canvasRef}
            className={s.rings}
            role="img"
            aria-label={
              isAr
                ? 'دائرتان، احتياج الشركة وملاءمة المزود، تتقاربان حتى تتوهج منطقة التوافق بالبرتقالي.'
                : 'Two circles, company need and provider fit, drift together until their overlap, the aligned area, glows orange.'
            }
          />
        </div>
      </div>

      <div className={s.gword} aria-hidden="true">
        {wordmark}
      </div>
    </section>
  );
}
