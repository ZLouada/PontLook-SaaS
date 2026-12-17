'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from '@/components/home/TrackedLink';
import s from './WhoRedesign.module.css';
import { Arrow, WordReveal } from './shared';

type AudiencesCopy = Dictionary['pages']['whoWeAre']['audiences'];

interface AudiencesProps {
  copy: AudiencesCopy;
  cta: Dictionary['pages']['whoWeAre']['cta'];
  lang: string;
  isAr: boolean;
  marqueeText: string;
}

type Row = { label: string; value: string };

function parseRows(body: string, labels: readonly string[]): Row[] {
  const indices = labels.map((label) => body.indexOf(label));
  if (indices.some((index) => index < 0)) return [{ label: '', value: body }];

  return labels.map((label, index) => {
    const start = indices[index] + label.length;
    const end = index + 1 < labels.length ? indices[index + 1] : body.length;
    return {
      label,
      value: body.slice(start, end).replace(/^[:\s]+/, '').trim(),
    };
  });
}

export default function WhoRedesignAudiences({
  copy,
  cta,
  lang,
  isAr,
  marqueeText,
}: AudiencesProps) {
  const [audience, setAudience] = useState<'co' | 'pr'>('co');
  const [switching, setSwitching] = useState(false);
  const timerRef = useRef<number | null>(null);

  const labels = isAr
    ? (['ما تحصل عليه', 'ما تكلفته', 'لماذا ينجح'] as const)
    : (['What you receive', 'What it costs', 'Why it works'] as const);

  const panel = audience === 'pr' ? copy.provider : copy.company;
  const heading =
    audience === 'pr' ? copy.provider.heading : copy.company.heading;
  const chips = audience === 'pr' ? copy.provider.tags : [];
  const rows = parseRows(panel.body, labels);

  const select = (next: 'co' | 'pr') => {
    if (next === audience) return;
    setSwitching(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setAudience(next);
      setSwitching(false);
    }, 320);
  };

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  return (
    <section className={s.section}>
      <div className={s.wrap}>
        <div className={`${s.head} ${s.rv}`} data-rv>
          <div className={s.mono}>{copy.eyebrow}</div>
          <h2 className={s.h2} aria-label={`${copy.headingLead}${copy.headingAccent}`}>
            <WordReveal text={copy.headingLead} />
            <span className={s.o}>
              <WordReveal text={copy.headingAccent} start={copy.headingLead.split(/\s+/).filter(Boolean).length} />
            </span>
          </h2>
        </div>

        <div className={s.tsw} role="tablist" aria-label={copy.eyebrow}>
          <button
            type="button"
            role="tab"
            aria-selected={audience === 'co'}
            className={audience === 'co' ? s.on : ''}
            onClick={() => select('co')}
          >
            {isAr ? 'الشركات' : 'Companies'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={audience === 'pr'}
            className={audience === 'pr' ? s.on : ''}
            onClick={() => select('pr')}
          >
            {isAr ? 'المزودون' : 'Providers'}
          </button>
        </div>

        <div
          className={`${s.apan} ${audience === 'pr' ? s.apanPr : ''} ${
            switching ? s.apanSw : ''
          } ${s.rv}`}
          data-rv
        >
          <div className={s.ac}>
            <small>{panel.label}</small>
            <h3>{heading}</h3>
            {chips.length > 0 ? (
              <div className={s.chips}>
                {chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            ) : null}
          </div>

          <dl className={s.ac}>
            {rows.map((row) => (
              <div key={row.label || row.value}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`${s.flow} ${s.rv}`} data-rv>
          <div className={s.fn}>
            <b>{copy.flow.company}</b>
            <span>{copy.flow.companyNote}</span>
          </div>
          <div className={s.fk}>
            <em>{copy.flow.free}</em>
          </div>
          <div className={`${s.fn} ${s.fnM2}`}>
            <b>{copy.flow.centre}</b>
            <span>{copy.flow.centreNote}</span>
          </div>
          <div className={s.fk}>
            <em>{copy.flow.fee}</em>
          </div>
          <div className={s.fn}>
            <b>{copy.flow.provider}</b>
            <span>{copy.flow.providerNote}</span>
          </div>
        </div>

        <div className={s.mq} aria-hidden="true">
          <div>
            {Array.from({ length: 12 }).map((_, index) => (
              <span key={index}>{marqueeText}</span>
            ))}
          </div>
        </div>

        <div className={`${s.next} ${s.rv}`} data-rv>
          <div className={s.nextTitle}>{cta.ctaHeading}</div>
          <div className={s.cta}>
            <TrackedLink
              href={`/${lang}/find-training#request-form`}
              locale={lang}
              label={cta.companyCta}
              section="who_we_are_next"
              className={`${s.btn} ${s.btnK}`}
            >
              {cta.companyCta}
              <Arrow />
            </TrackedLink>
            <TrackedLink
              href={`/${lang}/for-providers#provider-application-form`}
              locale={lang}
              label={cta.providerCta}
              section="who_we_are_next"
              className={`${s.btn} ${s.btnW}`}
            >
              {cta.providerCta}
            </TrackedLink>
          </div>
          <div className={s.ghost} aria-hidden="true">
            PontLook
          </div>
        </div>
      </div>
    </section>
  );
}
