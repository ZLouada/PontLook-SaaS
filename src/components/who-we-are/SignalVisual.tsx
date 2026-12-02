'use client';

import React, { useEffect, useRef } from 'react';

interface SignalVisualProps {
  isAr?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  state: 0 | 1 | 2;
  lane: number;
  alpha: number;
}

export default function SignalVisual({ isAr = false }: SignalVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = false;
    let frameId = 0;

    const lanes = () => [0.28, 0.42, 0.58, 0.72].map((value) => value * height);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) draw(0);
    };

    const spawn = () => {
      if (particles.length < 150) {
        particles.push({
          x: -4,
          y: Math.random() * height * 0.9 + height * 0.05,
          vx: 0.5 + Math.random() * 0.6,
          vy: (Math.random() - 0.5) * 0.8,
          state: 0,
          lane: lanes()[Math.floor(Math.random() * 4)],
          alpha: 1,
        });
      }
    };

    const step = () => {
      if (particles.length < 150 && Math.random() < 0.4) spawn();

      const gate = width * 0.46;
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];

        if (particle.state === 0) {
          particle.vy += (Math.random() - 0.5) * 0.16;
          particle.vy = Math.max(-1.2, Math.min(1.2, particle.vy));
          particle.y += particle.vy;
          if (particle.y < 8 || particle.y > height - 30) particle.vy *= -1;
          particle.x += particle.vx;

          if (particle.x >= gate) {
            if (Math.random() < 0.3) {
              particle.state = 1;
              particle.lane = lanes()[Math.floor(Math.random() * 4)];
            } else {
              particle.state = 2;
            }
          }
        } else if (particle.state === 1) {
          particle.y += (particle.lane - particle.y) * 0.09;
          particle.x += 1.9;
        } else {
          particle.alpha -= 0.06;
          particle.x += particle.vx * 0.3;
        }

        if (particle.x > width + 6 || particle.alpha <= 0) particles.splice(index, 1);
      }
    };

    const draw = (_now: number) => {
      ctx.clearRect(0, 0, width, height);

      const gate = width * 0.46;
      const lanePositions = lanes();

      ctx.lineWidth = 1;
      lanePositions.forEach((lane) => {
        ctx.strokeStyle = 'rgba(255,255,255,.1)';
        ctx.beginPath();
        ctx.moveTo(gate, lane);
        ctx.lineTo(width - 26, lane);
        ctx.stroke();
      });

      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gate, height * 0.12);
      ctx.lineTo(gate, height * 0.88 - 12);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,.3)';
      ctx.beginPath();
      ctx.moveTo(width - 26, lanePositions[0] - 14);
      ctx.lineTo(width - 26, lanePositions[3] + 14);
      ctx.stroke();

      particles.forEach((particle) => {
        ctx.fillStyle =
          particle.state === 1
            ? 'rgba(255,255,255,.95)'
            : particle.state === 0
              ? 'rgba(255,255,255,.45)'
              : `rgba(255,255,255,${0.45 * particle.alpha})`;

        if (particle.state === 1) {
          ctx.fillRect(particle.x - 16, particle.y - 0.5, 16, 1);
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const loop = () => {
      if (!visible || document.hidden) {
        frameId = 0;
        return;
      }
      step();
      draw(performance.now());
      frameId = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible && !reducedMotion && !frameId) {
        frameId = requestAnimationFrame(loop);
      } else if (!visible && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { threshold: 0.1 });

    const onVisibility = () => {
      if (document.hidden && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (!document.hidden && visible && !reducedMotion && !frameId) {
        frameId = requestAnimationFrame(loop);
      }
    };

    resize();
    if (reducedMotion) {
      for (let index = 0; index < 500; index += 1) step();
      draw(0);
    }

    observer.observe(container);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isAr]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={
        isAr
          ? 'رسم توضيحي يحول البحث غير المنظم عن المزودين عبر PontLook إلى مسار منظّم'
          : 'Illustration converting an unstructured provider search through PontLook into a structured route.'
      }
      className="relative aspect-[1/0.9] overflow-hidden rounded-[32px] border border-white/[0.12] bg-[#050506]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-[#A8A8B3]">
        <span>{isAr ? 'بحث غير منظم' : 'Unstructured search'}</span>
        <b className="font-semibold text-white">PontLook</b>
        <span>{isAr ? 'مسار منظم' : 'Structured route'}</span>
      </div>
    </div>
  );
}
