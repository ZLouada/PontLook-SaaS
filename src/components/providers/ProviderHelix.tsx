'use client';

import { useEffect, useRef } from 'react';

interface ProviderHelixProps {
  active: number;
  isAr?: boolean;
}

const TOPICS_EN = [
  'Pipeline gaps',
  'Compliance',
  'Onboarding',
  'Management',
  'Digital',
  'High turnover',
  'Leadership',
  'Sales',
  'Customer service',
  'Communication',
  'AI adoption',
  'Retention',
];

const TOPICS_AR = [
  'فجوة الصفقات',
  'الامتثال',
  'تأهيل الموظفين',
  'الإدارة',
  'التحول الرقمي',
  'الدوران الوظيفي',
  'القيادة',
  'المبيعات',
  'خدمة العملاء',
  'التواصل',
  'تبني الذكاء الاصطناعي',
  'الاحتفاظ بالموظفين',
];

const NAMES_EN = ['Verified Demand', 'Understood Need', 'Decision-Maker', 'Commercial Terms'];
const NAMES_AR = ['الطلب الموثق', 'الاحتياج المفهوم', 'صانع القرار', 'الشروط التجارية'];

export default function ProviderHelix({ active, isAr = false }: ProviderHelixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const redrawRef = useRef<(() => void) | null>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    activeRef.current = active;
    if (reducedRef.current) redrawRef.current?.();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedRef.current = reduced;

    const topics = isAr ? TOPICS_AR : TOPICS_EN;
    const names = isAr ? NAMES_AR : NAMES_EN;
    const bodyFont = isAr ? 'Cairo, Inter, sans-serif' : 'Inter, sans-serif';
    const nameFont = isAr ? 'Cairo, Poppins, sans-serif' : 'Poppins, sans-serif';

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frameId = 0;
    let visible = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (baseTime: number) => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      const act = activeRef.current;
      const narrow = width < 440;
      const rtl = isAr;
      const cx = width * (rtl ? (narrow ? 0.4 : 0.38) : (narrow ? 0.6 : 0.62));
      const amp = Math.min(width * 0.15, 92);
      const k = 0.0165;
      const zoneH = height / 4;
      const t = baseTime + window.scrollY * 0.0035;

      const colorFor = (y: number) =>
        act >= 0 && Math.floor(y / zoneH) === act ? '255,106,26' : '255,255,255';
      const zoneAlpha = (y: number) =>
        act < 0 ? 1 : Math.floor(y / zoneH) === act ? 1 : 0.22;

      ctx.textBaseline = 'middle';
      ctx.font = `500 12px ${bodyFont}`;

      for (let strand = 0; strand < 2; strand += 1) {
        for (let y = 8; y < height - 8; y += 6) {
          const phase = y * k + t + strand * Math.PI;
          const x = cx + amp * Math.sin(phase);
          const z = (Math.cos(phase) + 1) / 2;
          ctx.fillStyle = `rgba(${colorFor(y)},${(0.1 + 0.75 * z) * zoneAlpha(y)})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.7 + 1.6 * z, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      let index = 0;
      for (let y = 22; y < height - 14; y += 30) {
        const phase = y * k + t;
        const sn = Math.sin(phase);
        const cs = Math.cos(phase);
        const alpha = zoneAlpha(y);
        const x1 = cx + amp * sn;
        const x2 = cx - amp * sn;

        ctx.strokeStyle = `rgba(${colorFor(y)},${0.06 + 0.3 * Math.abs(sn) * alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        ctx.fillStyle = `rgba(${colorFor(y)},${0.3 + 0.6 * Math.abs(cs) * alpha})`;
        [x1, x2].forEach((x) => {
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });

        if (Math.abs(cs) > 0.3) {
          const fx = cs > 0 ? x1 : x2;
          const out = fx > cx ? 1 : -1;
          const labelAlpha = ((Math.abs(cs) - 0.3) / 0.7) * alpha;
          ctx.fillStyle = `rgba(${colorFor(y)},${labelAlpha * 0.9})`;
          ctx.textAlign = out > 0 ? 'left' : 'right';
          ctx.fillText(topics[index % topics.length], fx + out * 13, y);
        }

        index += 1;
      }

      ctx.textAlign = rtl ? 'right' : 'left';
      const labelX = rtl ? width - 4 : 4;
      const tickOuter = rtl ? width : 0;
      const tickInner = rtl ? width - 6 : 6;
      const tickLine = rtl ? width - 1 : 1;
      for (let i = 0; i < 4; i += 1) {
        const on = act === i;
        const yy = zoneH * i + zoneH / 2;

        ctx.fillStyle = on ? '#FF6A1A' : 'rgba(255,255,255,0.35)';
        ctx.font = `${on ? '600' : '500'} 13px ${nameFont}`;
        ctx.fillText(narrow ? `0${i + 1}` : `0${i + 1}  ${names[i]}`, labelX, yy);

        ctx.strokeStyle = on ? 'rgba(255,106,26,0.9)' : 'rgba(255,255,255,0.12)';
        ctx.beginPath();
        ctx.moveTo(tickOuter, zoneH * i + 4);
        ctx.lineTo(tickInner, zoneH * i + 4);
        ctx.moveTo(tickOuter, zoneH * (i + 1) - 4);
        ctx.lineTo(tickInner, zoneH * (i + 1) - 4);
        ctx.moveTo(tickLine, zoneH * i + 4);
        ctx.lineTo(tickLine, zoneH * (i + 1) - 4);
        ctx.stroke();

        ctx.font = `500 12px ${bodyFont}`;
      }
    };

    redrawRef.current = () => draw(0);

    const frame = (ms: number) => {
      if (!visible || document.hidden) {
        frameId = 0;
        return;
      }
      draw(reduced ? 0 : ms * 0.0004);
      frameId = requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !reduced && !frameId) {
          frameId = requestAnimationFrame(frame);
        } else if (!visible && frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
      },
      { threshold: 0 }
    );

    const onResize = () => {
      resize();
      draw(0);
    };
    const onScroll = () => {
      if (reduced) draw(0);
    };

    resize();
    draw(0);
    observer.observe(canvas);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isAr]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={
        isAr
          ? 'رسم حلزوني مزدوج مقسّم إلى أربع مراحل: الطلب الموثق، الاحتياج المفهوم، صانع القرار، والشروط التجارية.'
          : 'A double helix divided into four phases: verified demand, understood need, decision-maker, commercial terms.'
      }
      className="absolute inset-0 h-full w-full"
    />
  );
}
