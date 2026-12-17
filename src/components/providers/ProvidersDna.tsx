'use client';

import { getSeoCopy } from '@/lib/seo/pages';
import { useEffect, useRef, useState } from 'react';
import ProviderHelix from './ProviderHelix';
import styles from './ProvidersPage.module.css';

interface ProvidersDnaProps {
  isAr?: boolean;
}

interface Phase {
  num: string;
  title: string;
  desc: string;
  chips: string[];
}

const PHASES_EN: Phase[] = [
  {
    num: '01',
    title: 'Defined Demand',
    desc: 'Companies with active corporate training requirements. We clarify the training objective, audience, format, location, and timeline before any provider is suggested.',
    chips: ['Objective', 'Audience', 'Format', 'Location', 'Timeline'],
  },
  {
    num: '02',
    title: 'Understood Need',
    desc: 'We compare accreditation, trainer credentials, sector experience, and delivery capacity against the requirement.',
    chips: ['Accreditation', 'Trainer credentials', 'Sector experience', 'Delivery capacity'],
  },
  {
    num: '03',
    title: 'Decision-Maker',
    desc: 'We introduce providers whose expertise matches the need. You see the topic, audience, format, location, and decision-maker involvement before you engage.',
    chips: ['Topic', 'Audience', 'Format', 'Location', 'Decision-maker'],
  },
  {
    num: '04',
    title: 'Commercial Terms',
    desc: 'The company contracts and pays the provider directly. PontLook’s provider-side fee is triggered only when a deal with an introduced company is closed.',
    chips: ['No joining fee', 'No monthly retainer', 'Fee only after a deal'],
  },
];

const PHASES_AR: Phase[] = [
  {
    num: '01',
    title: 'الطلب المحدد',
    desc: 'شركات لديها احتياجات تدريب مؤسسي فعلية. نوضح هدف التدريب والجمهور والأسلوب والموقع والجدول الزمني قبل اقتراح أي مزود.',
    chips: ['الهدف', 'الجمهور', 'الأسلوب', 'الموقع', 'الجدول'],
  },
  {
    num: '02',
    title: 'الاحتياج المفهوم',
    desc: 'نقارن الاعتماد ومؤهلات المدربين والخبرة القطاعية والقدرة على التنفيذ مع الاحتياج.',
    chips: ['الاعتماد', 'مؤهلات المدربين', 'الخبرة القطاعية', 'القدرة على التنفيذ'],
  },
  {
    num: '03',
    title: 'صانع القرار',
    desc: 'نقدّم مزودين تتوافق خبراتهم مع الاحتياج. ترى الموضوع والجمهور والأسلوب والموقع ومشاركة صانع القرار قبل أن تبدأ.',
    chips: ['الموضوع', 'الجمهور', 'الأسلوب', 'الموقع', 'صانع القرار'],
  },
  {
    num: '04',
    title: 'الشروط التجارية',
    desc: 'تتعاقد الشركة مع المزود وتدفع له مباشرة. رسوم PontLook على المزود تُستحق فقط عند إغلاق صفقة مع شركة تم التقديم إليها.',
    chips: ['بدون رسوم انضمام', 'بدون اشتراك شهري', 'الرسوم فقط بعد الصفقة'],
  },
];

export default function ProvidersDna({ isAr = false }: ProvidersDnaProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const phases = isAr ? PHASES_AR : PHASES_EN;
  const current = phases[active] ?? phases[0];
  const seo = getSeoCopy('for-providers', isAr ? 'ar' : 'en');
  const details = isAr
    ? ['الموضوع', 'الجمهور', 'الأسلوب', 'الموقع', 'مشاركة صانع القرار']
    : ['Topic', 'Audience', 'Format', 'Location', 'Decision maker involvement'];

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = pin.getBoundingClientRect();
      const travel = Math.max(1, pin.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(0.999, -rect.top / travel));
      setActive(Math.min(3, Math.floor(progress * 4)));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section id="dna" className={styles.dnaIntro}>
        <div className={`${styles.wrap} ${styles.dnaGrid}`}>
          <div>
            <p className={styles.eyebrow}>
              {isAr ? 'تفاصيل كل فرصة' : 'The DNA of every opportunity'}
            </p>
            <h2 className={styles.heading}>{seo.h2[0]}</h2>
            <p className={styles.lead}>
              {isAr
                ? 'نراجع كل احتياج تدريبي مؤسسي، ونقيّم المزودين المناسبين، ونرتّب تقديمات ذات صلة.'
                : 'We review each corporate training requirement, evaluate suitable providers, and arrange relevant introductions.'}
            </p>
          </div>
          <div className={styles.spec}>
            <h3>{isAr ? 'ما تعرفه قبل بدء التواصل' : 'Before you engage, you see'}</h3>
            <ol>
              {details.map((detail, index) => (
                <li key={detail}>
                  <span className={styles.index} aria-hidden="true">0{index + 1}</span>
                  <strong>{detail}</strong>
                  <span className={styles.specCheck} aria-hidden="true">✓</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div ref={pinRef} id="pin" data-nav-theme="dark" className={`${styles.dnaPanel} relative h-[480vh]`}>
        <div className="sticky top-0 grid h-[100svh] grid-cols-2 items-center gap-5 pb-5 pt-[70px] max-[860px]:grid-cols-1 max-[860px]:grid-rows-[38%_62%] max-[860px]:gap-0 max-[860px]:pt-[76px]">
          <div className="flex h-full flex-col justify-center pe-6 ps-[max(24px,calc((100vw_-_1120px)/2_+_24px))] max-[860px]:order-last max-[860px]:px-5">
            <div
              key={`num-${active}`}
              className="story-fade mb-5 font-heading text-[clamp(90px,15vw,220px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,106,26,0.7)] max-[860px]:mb-2 max-[860px]:text-[56px]"
            >
              {current.num}
            </div>
            <div key={`copy-${active}`} className="story-fade">
              <h3 className="mb-3 font-heading text-[clamp(26px,3.2vw,40px)] font-semibold leading-[1.1] tracking-tight text-white max-[860px]:mb-1.5 max-[860px]:text-[22px]">
                {current.title}
              </h3>
              <p className="max-w-[26em] text-[17px] leading-[1.7] max-[860px]:text-[13.5px]">
                {current.desc}
              </p>
              <div className="mt-[18px] flex flex-wrap gap-2 max-[860px]:mt-3">
                {current.chips.map((chip) => (
                  <span
                    key={chip}
                    className="whitespace-nowrap rounded-full border border-white/[0.12] px-[15px] py-[7px] text-[13px] text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-[26px] flex gap-2 max-[860px]:mt-4" aria-hidden="true">
              {phases.map((phase, index) => (
                <span
                  key={phase.num}
                  className={`h-[3px] max-w-[72px] flex-1 rounded-full transition-colors duration-300 ${
                    index <= active ? 'bg-[#FF6A1A]' : 'bg-white/[0.12]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative h-full min-h-0 max-[860px]:order-first">
            <ProviderHelix active={active} isAr={isAr} />
          </div>
        </div>
      </div>
    </>
  );
}
