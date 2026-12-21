'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n';
import type { SeoCopy } from '@/lib/seo/pages';
import { isArabicLocale, type Locale } from '@/i18n/config';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  Handshake,
  Layers,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from '@/components/icons';
import { GCC_CITIES, CITY_LABELS_AR } from '@/components/wizard/cities';
import { emptyBrief, formats, groups, presets, requestUrl, topics } from './brief';
import { ProposalComparison } from './ProposalComparison';
import { Screening } from './Screening';
import './training.css';

export type TrainingProps = {
  lang: Locale;
  copy: Dictionary['pages']['findTraining'];
  seo: SeoCopy;
};

const icons = [Target, ShieldCheck, Handshake, FileText];

// Each bundle narrows at a step, with its centre aligned to the button above it.
const strands = Array.from({ length: 25 }, (_, i) => {
  const offset = (i - 12) / 12;
  const bend = Math.sin(offset * Math.PI) * 48;
  return [
    `M0 ${74 + offset * 62} Q94 ${74 + bend} 200 74`,
    `C320 ${74 - offset * 116} 442 ${74 + bend} 600 74`,
    `C750 ${74 - bend} 895 ${74 + offset * 116} 1000 74`,
    `Q1110 ${74 - bend} 1200 ${74 - offset * 62}`,
  ].join(' ');
});

function MatchingFlow({ stage }: { stage: number }) {
  const graphic = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const node = graphic.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('ft-flow-ready');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.classList.add('ft-flow-ready');
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <svg
      ref={graphic}
      className="ft-flow"
      aria-hidden="true"
      viewBox="0 0 1200 148"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="ft-filaments" gradientUnits="userSpaceOnUse" x2="1200">
          <stop stopColor="#ff5c00" stopOpacity="0" />
          <stop offset=".16" stopColor="#ff5c00" />
          <stop offset=".5" stopColor="#ff9a50" />
          <stop offset=".84" stopColor="#ff5c00" />
          <stop offset="1" stopColor="#ff5c00" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#ft-filaments)" strokeWidth=".85" opacity=".65">
        {strands.map((d) => (
          <path d={d} key={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g key={stage} className="ft-trace-lines" stroke="#ffb276" strokeWidth="1.5">
        {[2, 8, 16, 22].map((i, n) => (
          <path
            key={i}
            d={strands[i]}
            pathLength="100"
            strokeDasharray="6 104"
            strokeDashoffset="6"
            style={{ animationDelay: `${n * 0.12}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

function useMatchingStage(count: number) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const track = section.current;
    const pinned = panel.current;
    if (!track || !pinned) return;

    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      const bounds = track.getBoundingClientRect();
      const view = pinned.getBoundingClientRect();
      // Read actual sticky travel, including the first and last resting positions.
      const travel = bounds.height - view.height;
      if (travel <= 0) return;
      const progress = (view.top - bounds.top) / travel;
      const next = Math.min(count - 1, Math.max(0, Math.floor(progress * count)));
      if (previous !== next) {
        previous = next;
        setStage(next);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      // On smaller screens let the heading pass before holding the timeline.
      pinned.style.top = Math.min(0, window.innerHeight - pinned.offsetHeight) + 'px';
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(pinned);
    observer.observe(track);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return { section, panel, stage };
}

export default function TrainingExperience({ lang, copy, seo }: TrainingProps) {
  const ar = isArabicLocale(lang);
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const [brief, setBrief] = useState(emptyBrief);
  const { section, panel, stage } = useMatchingStage(copy.after.steps.length);
  const example = presets.findIndex(
    ([topic, mode, city, group]) =>
      brief.topic === topic &&
      brief.mode === mode &&
      (brief.mode === 'virtual' || brief.city === city) &&
      brief.group === group
  );
  const virtual = brief.mode === 'virtual';
  const request = requestUrl(lang, brief);
  const topic = topics.find((row) => row[0] === brief.topic);
  const undecided = t('To decide', 'لم يُحدد بعد');
  const choices = (rows: ReadonlyArray<readonly [string, string, string, ...string[]]>) =>
    rows.map((row) => ({ id: row[0], label: t(row[1], row[2]) }));
  const fields = [
    {
      key: 'topic',
      label: t('Training topic', 'موضوع التدريب'),
      placeholder: t('Select topic', 'اختر المجال'),
      icon: Target,
      options: choices(topics),
    },
    {
      key: 'mode',
      label: t('Format', 'طريقة التدريب'),
      placeholder: t('Select', 'اختر الطريقة'),
      icon: Layers,
      options: choices(formats),
    },
    {
      key: 'city',
      label: t('Location', 'الموقع'),
      placeholder: virtual ? t('Online', 'عن بُعد') : t('Select city', 'اختر المدينة'),
      icon: MapPin,
      options: GCC_CITIES.map((city) => ({ id: city, label: ar ? CITY_LABELS_AR[city] : city })),
    },
    {
      key: 'group',
      label: t('Group size', 'حجم المجموعة'),
      placeholder: t('Participants', 'عدد المشاركين'),
      icon: Users,
      options: choices(groups),
    },
  ] as const;
  const summary = fields.map((field) => ({
    label: field.label,
    value:
      field.key === 'city' && virtual
        ? field.placeholder
        : field.options.find((o) => o.id === brief[field.key])?.label || undecided,
  }));
  const conversationPrompt = topic
    ? t(topic[3], topic[4])
    : t(
        'What will our team be able to do by the end of the programme?',
        'ماذا سيتمكن فريقنا من إنجازه بنهاية البرنامج؟'
      );

  const cta = (label: string) => (
    <Link className="ft-action" prefetch={false} href={request}>
      {label}
      <ArrowRight size={19} aria-hidden />
    </Link>
  );
  const stageTitle = [
    t('Your training brief', 'ملخص طلبكم'),
    t('What we check', 'ما نراجعه'),
    t('Your first conversation', 'لقاؤكم الأول'),
  ];
  return (
    <div className="ft" dir={ar ? 'rtl' : 'ltr'} data-nav-theme="light" data-nav-light="true">
      <section className="ft-hero" aria-labelledby="ft-title">
        {/* Each candidate is encoded once from the original render. Avoid a second lossy pass. */}
        <picture className="ft-backdrop">
          <source
            media="(min-width: 1051px)"
            type="image/webp"
            srcSet="/images/find-training/bridge-1080.webp 1080w, /images/find-training/bridge-1402.webp 1402w"
            sizes="(min-width: 1321px) 700px, 53vw"
          />
          <source
            type="image/webp"
            srcSet="/images/find-training/bridge-720.webp 720w, /images/find-training/bridge-1080.webp 1080w, /images/find-training/bridge-1402.webp 1402w"
            sizes="(max-width: 620px) 100vw, (max-width: 740px) 620px, 53vw"
          />
          <Image
            src="/images/find-training/bridge-1402.webp"
            width={1402}
            height={1122}
            alt=""
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div className="ft-wrap ft-intro">
          <p className="ft-label">{t('Corporate training · GCC', 'التدريب المؤسسي · الخليج')}</p>
          <h1 id="ft-title">{seo.h1}</h1>
          <p className="ft-lead">
            {t(
              'Share one brief. We’ll compare training providers and introduce you to the ones that fit your team.',
              'شاركنا احتياجك مرة واحدة. نقارن مزودي التدريب ونعرّفك بمن يناسب فريقك.'
            )}
          </p>
          <div className="ft-proof">
            <span>
              <Check size={18} aria-hidden />
              {t('Free matching for companies', 'مطابقة مجانية للشركات')}
            </span>
            <a href="#how">
              {copy.ctaSecondary}
              <ChevronDown size={14} aria-hidden />
            </a>
          </div>
        </div>
        <div className="ft-wrap ft-start" id="training-brief">
          <div className="ft-finder" role="group" aria-label={t('Start a training brief', 'ابدأ طلب تدريب')}>
            {fields.map(({ key, label, options, placeholder, icon: Icon }) => (
              <label key={key} className="ft-field">
                <span>
                  <Icon size={17} aria-hidden />
                  {label}
                </span>
                <select
                  name={key}
                  disabled={virtual && key === 'city'}
                  value={key === 'city' && virtual ? '' : brief[key]}
                  onChange={(e) => {
                    const value = e.target.value;
                    setBrief((prev) => ({ ...prev, [key]: value }));
                  }}
                >
                  <option value="">{placeholder}</option>
                  {options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} aria-hidden />
              </label>
            ))}
            {cta(t('Start request', 'ابدأ الطلب'))}
          </div>
          <div className="ft-presets">
            <span>{t('Try an example', 'جرّب مثالاً')}</span>
            {presets.map(([id, mode, city, group], i) => (
              <button
                type="button"
                key={id}
                aria-pressed={example === i}
                onClick={() => {
                  setBrief({ topic: id, mode, city, group });
                }}
              >
                {
                  [
                    t('Leadership in Riyadh', 'القيادة في الرياض'),
                    t('AI in Dubai', 'الذكاء الاصطناعي في دبي'),
                    t('Online sales training', 'تدريب المبيعات عن بُعد'),
                  ][i]
                }
              </button>
            ))}
            {Object.values(brief).some(Boolean) && (
              <button
                className="ft-reset"
                type="button"
                onClick={() => {
                  setBrief(emptyBrief);
                }}
              >
                {t('Reset', 'مسح')}
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="ft-wrap ft-benefits">
        <h2>{seo.h2[0]}</h2>
        <div>
          {copy.pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <article key={p.title}>
                <Icon size={26} aria-hidden />
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ft-wrap ft-routes" aria-label={copy.journeys.title}>
        <a href="#training-brief">
          <span>{copy.journeys.company.label}</span>
          <strong>{t('Build your brief', 'حدّد احتياجك التدريبي')}</strong>
          <p>{copy.journeys.company.desc}</p>
          <ArrowUpRight aria-hidden size={22} />
        </a>
        <Link href={`/${lang}/for-providers`}>
          <span>{copy.journeys.provider.label}</span>
          <strong>{t('Explore partnerships', 'استكشف فرص الشراكة')}</strong>
          <p>{copy.journeys.provider.desc}</p>
          <ArrowUpRight aria-hidden size={22} />
        </Link>
      </section>

      <section
        ref={section}
        className="ft-process"
        data-nav-theme="dark"
        id="how"
        aria-labelledby="ft-matching-title"
      >
        <div ref={panel} className="ft-wrap ft-pin">
          <p className="ft-label">{t('How matching works', 'آلية المطابقة')}</p>
          <h2 id="ft-matching-title">{seo.h2[1]}</h2>
          <div className="ft-track">
            <MatchingFlow stage={stage} />
            <ol>
              {copy.after.steps.map((step, i) => (
                <li key={step.title} aria-current={i === stage ? 'step' : undefined}>
                  <span className="ft-stop" dir="ltr">
                    0{i + 1}
                  </span>
                  <span className="ft-stop-title">{step.title}</span>
                  <span className="ft-stop-short">
                    {[t('Brief', 'الطلب'), t('Review', 'المراجعة'), t('Meeting', 'اللقاء')][i]}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div id="ft-stage" aria-live="polite" aria-atomic="true">
            {copy.after.steps.map((step, i) => (
              <div className="ft-stage" key={step.title} data-current={i === stage}>
                <div className="ft-step-copy">
                  <h3>{stageTitle[i]}</h3>
                  <p>{step.desc}</p>
                  {i === 2 ? (
                    <Link href={request} prefetch={false}>
                      {t('Request an introduction', 'اطلب التواصل مع مزوّد')}
                      <ArrowUpRight size={17} aria-hidden />
                    </Link>
                  ) : (
                    <a href={i === 0 ? '#training-brief' : '#evaluation'}>
                      {i === 0
                        ? t('Edit brief', 'تعديل الطلب')
                        : t('See evaluation criteria', 'عرض معايير التقييم')}
                      <ArrowRight size={17} aria-hidden />
                    </a>
                  )}
                </div>
                {i === 0 ? (
                  <dl>
                    {summary.map((row) => (
                      <div key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : i === 1 ? (
                  <ul>
                    {copy.receive.items.map((item) => (
                      <li key={item.title}>
                        <ShieldCheck size={21} aria-hidden />
                        {item.title}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <blockquote className="ft-quote">
                    <span aria-hidden>“</span>
                    <p>{conversationPrompt}</p>
                  </blockquote>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="evaluation" className="ft-wrap ft-evaluation">
        <Screening ar={ar} receive={copy.receive} heading={seo.h2[2]} />
        <ProposalComparison ar={ar} summary={summary} />
      </section>

      <section className="ft-fees">
        <div className="ft-wrap ft-split">
          <div aria-hidden className="ft-zero">
            0<span>%</span>
          </div>
          <div>
            <p className="ft-label">{t('Your matching fee', 'رسوم المطابقة لشركتك')}</p>
            <h2>{seo.h2[3]}</h2>
            <p>{copy.gcc.body}</p>
            <Link href={`/${lang}/who-we-are`}>
              {t('About PontLook', 'عن بونت لوك')}
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section id="request-form" className="ft-wrap ft-final">
        <h2>{seo.h2[4]}</h2>
        <p>{copy.freeNote}</p>
        {cta(copy.cta)}
        <div>
          <Link href={`/${lang}/faq`}>{copy.faqLink}</Link>
          <Link href={`/${lang}/resources`}>{copy.resourcesLink}</Link>
        </div>
      </section>
    </div>
  );
}
