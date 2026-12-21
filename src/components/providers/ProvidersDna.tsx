'use client';
import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from '@/components/icons';
import ProviderHelix from './ProviderHelix';
import styles from './ProvidersPage.module.css';

const briefs = {
  en: [
    [
      'Digital skills',
      'Riyadh',
      'Cross-functional teams',
      'Blended',
      'Help teams turn a weekly spreadsheet into a dashboard they can use in Monday’s meeting.',
    ],
    [
      'Employee onboarding',
      'Abu Dhabi',
      'New hires',
      'In person',
      'Give new hires a chance to practise their first client handover before they take a live account.',
    ],
    [
      'Compliance training',
      'Jeddah',
      'Operations staff',
      'Virtual',
      'Teach shift leaders how to spot a reporting issue and escalate it to the right person.',
    ],
    [
      'Customer service',
      'Dubai',
      'Frontline teams',
      'Blended',
      'Rehearse difficult refund conversations using examples from the company’s service desk.',
    ],
  ],
  ar: [
    [
      'المهارات الرقمية',
      'الرياض',
      'فرق من إدارات مختلفة',
      'مدمج',
      'تدريب الفرق على تحويل جدول البيانات الأسبوعي إلى لوحة مؤشرات تُستخدم في اجتماع الإثنين.',
    ],
    [
      'تأهيل الموظفين',
      'أبوظبي',
      'الموظفون الجدد',
      'حضوري',
      'تدريب الموظفين الجدد على تسلّم ملف عميل قبل تولّي أول حساب فعلي.',
    ],
    [
      'التدريب على الامتثال',
      'جدة',
      'فرق العمليات',
      'عن بُعد',
      'تدريب مشرفي الورديات على اكتشاف الأخطاء في التقارير وإحالتها إلى المسؤول المختص.',
    ],
    [
      'خدمة العملاء',
      'دبي',
      'فرق خدمة العملاء',
      'مدمج',
      'محاكاة محادثات صعبة حول استرداد المبالغ باستخدام أمثلة من مركز خدمة العملاء.',
    ],
  ],
};
const chapters = {
  en: [
    [
      'The company shares a brief',
      'We clarify what the team needs to learn, who will attend, where the training will happen and when it needs to start.',
    ],
    [
      'We review the fit',
      'We compare the brief with your trainers’ credentials, relevant accreditations, sector experience and capacity to deliver.',
    ],
    [
      'You decide whether to meet',
      'You see the training objective, audience, format, location and decision-maker involvement. If the opportunity fits, we arrange an introduction.',
    ],
    [
      'You agree the terms',
      'You discuss the programme and pricing directly with the company. The company signs with you and pays you for the training.',
    ],
  ],
  ar: [
    ['تشارك الشركة طلب التدريب', 'نحدّد ما يحتاج الفريق إلى تعلّمه، والفئة المستهدفة، ومكان التدريب وموعد بدئه.'],
    [
      'نراجع مدى التوافق',
      'نقارن الطلب بمؤهلات مدرّبيك والاعتمادات ذات الصلة وخبرتك في القطاع وقدرتك على التنفيذ.',
    ],
    [
      'أنت تقرّر إن كان اللقاء مناسباً',
      'تطّلع على الهدف والفئة وطريقة التقديم والموقع ومدى مشاركة صاحب القرار. إذا ناسبتك الفرصة، نرتّب لقاءً مع الشركة.',
    ],
    [
      'تتفق مع الشركة مباشرةً',
      'تناقش البرنامج والأسعار مع الشركة، وهي تتعاقد معك وتدفع لك مقابل التدريب مباشرةً.',
    ],
  ],
};

export default function ProvidersDna({ isAr, heading }: { isAr: boolean; heading: string }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const rows = briefs[isAr ? 'ar' : 'en'];
  const phases = chapters[isAr ? 'ar' : 'en'];
  const [index, setIndex] = useState(0);
  const [topic, city, team, format, goal] = rows[index];
  const [active, setActive] = useState(0);
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = pin.current,
      panel = stage.current;
    if (!track || !panel) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const room = rect.height - panel.offsetHeight;
      if (room <= 0) return;
      setActive(Math.max(0, Math.min(phases.length - 1, Math.floor((-rect.top / room) * phases.length))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(track);
    resize.observe(panel);
    window.addEventListener('scroll', schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
    };
  }, [phases.length]);

  return (
    <>
      <section id="dna" className={`${styles.wrap} ${styles.spread}`} data-reveal="">
        <div>
          <p className={styles.eyebrow}>{t('Before you commit', 'قبل اتخاذ القرار')}</p>
          <h2>{t('Know what the company needs.', 'اعرف احتياج الشركة أولاً.')}</h2>
          <p className={styles.lead}>
            {t(
              'Decide whether a project suits your trainers before spending time on a proposal. Explore four examples of what a company might ask for.',
              'تحقّق من ملاءمة المشروع لمدرّبيك قبل إعداد العرض. استعرض أربعة أمثلة لطلبات الشركات.'
            )}
          </p>
          <div className={styles.controls}>
            {[-1, 1].map((dir) => (
              <button
                type="button"
                key={dir}
                onClick={() => setIndex((i) => (i + dir + rows.length) % rows.length)}
                aria-controls="provider-brief"
                aria-label={dir < 0 ? t('Previous example', 'المثال السابق') : t('Next example', 'المثال التالي')}
              >
                <ArrowRight size={20} aria-hidden />
              </button>
            ))}
            <bdi dir="ltr">
              0{index + 1} / 0{rows.length}
            </bdi>
          </div>
        </div>
        <div className={styles.sheet} id="provider-brief" aria-live="polite" aria-atomic="true">
          <p className={styles.example}>{t('Illustrative training brief', 'مثال توضيحي لطلب تدريب')}</p>
          <div key={index} className={styles.contents}>
            <h3>{topic}</h3>
            <p>{goal}</p>
            <dl>
              {[
                [t('Location', 'الموقع'), city],
                [t('Audience', 'الفئة'), team],
                [t('Format', 'التنفيذ'), format],
                [t('Decision maker', 'صاحب القرار'), t('Involved', 'مشارك')],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section id="pin" ref={pin} className={styles.story} data-nav-theme="dark">
        <div ref={stage} className={`${styles.wrap} ${styles.sticky}`}>
          <div>
            <p className={styles.eyebrow}>{t('How matching works', 'آلية المطابقة')}</p>
            <h2>{heading}</h2>
            <div className={styles.meter} aria-hidden>
              {phases.map(([name], i) => (
                <span key={name} data-lit={i <= active} />
              ))}
            </div>
            <ol>
              {phases.map(([name, desc], i) => (
                <li key={name} aria-current={i === active ? 'step' : undefined}>
                  <h3>
                    <bdi dir="ltr">0{i + 1}</bdi>
                    {name}
                  </h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
          <ProviderHelix active={active} />
        </div>
      </section>
    </>
  );
}
