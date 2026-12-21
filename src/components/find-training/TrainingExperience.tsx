'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Dictionary } from '@/i18n';
import type { SeoCopy } from '@/lib/seo/pages';
import { isArabicLocale, type Locale } from '@/i18n/config';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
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
import './training.css';

export type TrainingProps = {
  lang: Locale;
  copy: Dictionary['pages']['findTraining'];
  seo: SeoCopy;
};

const icons = [Target, ShieldCheck, Handshake, FileText];

export default function TrainingExperience({ lang, copy, seo }: TrainingProps) {
  const ar = isArabicLocale(lang);
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const [brief, setBrief] = useState(emptyBrief);
  const [stage, setStage] = useState(0);
  const [checked, setChecked] = useState<number[]>([]);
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
  const questions = [
    topic
      ? t(topic[3], topic[4])
      : t(
          'What will our team be able to do by the end of the programme?',
          'ماذا سيتمكن فريقنا من إنجازه بنهاية البرنامج؟'
        ),
    t(
      'Which registrations or accreditations apply to our programme, and can we review them?',
      'ما التراخيص والاعتمادات المتعلقة بالبرنامج وهل يمكننا مراجعتها؟'
    ),
    t(
      'Who will teach the sessions? Can you share an example of their work with a similar team?',
      'من سيقدم الجلسات؟ هل يمكنكم مشاركة مثال من عمله مع فريق مماثل؟'
    ),
    virtual
      ? t(
          'How will you facilitate breakout groups and check participation online?',
          'كيف ستديرون مجموعات العمل وتتابعون المشاركة عبر الإنترنت؟'
        )
      : t(
          'Can you confirm trainer availability, venue requirements and travel costs for our location?',
          'هل يمكنكم تأكيد توافر المدرب وتجهيزات القاعة وتكاليف السفر إلى موقعنا؟'
        ),
  ];
  const download = () => {
    const body = [
      'PontLook · ' + t('Training brief', 'ملخص التدريب'),
      '',
      ...summary.map((r) => r.label + ' — ' + r.value),
      '',
      t('Questions for providers', 'أسئلة لمزودي التدريب'),
      ...questions.map(
        (q, i) => `[${checked.includes(i) ? 'x' : ' '}] ${q}\n${t('Notes', 'ملاحظات')} ____________________\n`
      ),
    ].join('\n');
    const url = URL.createObjectURL(new Blob(['\ufeff', body], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PontLook-Training-Brief-' + lang + '.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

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

                    setChecked([]);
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
                  setChecked([]);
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
                  setChecked([]);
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

      <section className="ft-process" data-nav-theme="dark" id="how">
        <div className="ft-wrap ft-split">
          <div>
            <p className="ft-label">{t('How matching works', 'آلية المطابقة')}</p>
            <h2>{seo.h2[1]}</h2>
            <ol>
              {copy.after.steps.map((step, i) => (
                <li key={step.title}>
                  <button
                    type="button"
                    aria-pressed={i === stage}
                    aria-controls="ft-stage"
                    onClick={() => setStage(i)}
                  >
                    <span>0{i + 1}</span>
                    {step.title}
                    <ArrowRight size={18} aria-hidden />
                  </button>
                  {stage === i && <p>{step.desc}</p>}
                </li>
              ))}
            </ol>
          </div>
          <div className="ft-stage" id="ft-stage" aria-live="polite">
            <div className="ft-paper" key={stage}>
              <div className="ft-letterhead">
                <strong>
                  PontLook<span>.</span>
                </strong>
                <span>0{stage + 1} / 03</span>
              </div>
              <h3>{stageTitle[stage]}</h3>
              {stage === 0 ? (
                <dl>
                  {summary.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : stage === 1 ? (
                <ul>
                  {copy.receive.items.map((item) => (
                    <li key={item.title}>
                      <ShieldCheck size={18} aria-hidden />
                      {item.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="ft-quote">
                  <span aria-hidden>“</span>
                  <p>{questions[0]}</p>
                </div>
              )}
              <a href={stage === 0 ? '#training-brief' : '#evaluation'}>
                {stage === 0
                  ? t('Edit brief', 'تعديل الطلب')
                  : t('View comparison checklist', 'عرض قائمة المقارنة')}
                <ArrowRight size={17} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="evaluation" className="ft-wrap ft-split ft-evaluation">
        <div>
          <p className="ft-label">{t('Provider screening', 'مراجعة مزودي التدريب')}</p>
          <h2>{seo.h2[2]}</h2>
          <p>{copy.receive.intro}</p>
          <div className="ft-criteria">
            {copy.receive.items.map((item, i) => (
              <details key={item.title} open={i === 0}>
                <summary>
                  {item.title}
                  <ChevronDown size={18} aria-hidden />
                </summary>
                <p>{item.desc}</p>
              </details>
            ))}
          </div>
          <p className="ft-small">{copy.receive.note}</p>
        </div>
        <div className="ft-list">
          <div className="ft-list-top">
            <FileText size={26} aria-hidden />
            <span aria-live="polite">
              {checked.length} / {questions.length}
            </span>
          </div>
          <h3>{t('Questions to ask providers', 'أسئلة لمزودي التدريب')}</h3>
          <p>
            {t(
              'Check off each answer as you compare proposals. Download your brief to keep a copy.',
              'ضع علامة عند حصولك على كل إجابة أثناء مقارنة العروض. نزّل الملخص للاحتفاظ بنسخة.'
            )}
          </p>
          {questions.map((q, i) => (
            <label key={q}>
              <input
                type="checkbox"
                checked={checked.includes(i)}
                onChange={() =>
                  setChecked((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]))
                }
              />
              <span>{q}</span>
            </label>
          ))}
          <button type="button" className="ft-download" onClick={download}>
            <Download size={17} aria-hidden />
            {t('Download brief & checklist', 'تنزيل الملخص وقائمة المقارنة')}
          </button>
        </div>
        <ProposalComparison ar={ar} summary={summary} questions={questions} />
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
