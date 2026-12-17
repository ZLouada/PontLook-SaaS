import type { Dictionary } from '@/i18n/dictionaries/en';
import TrackedLink from '@/components/home/TrackedLink';
import s from './WhoRedesign.module.css';
import { Arrow, CheckIcon, CrossIcon, WordReveal } from './shared';

type RoleCopy = Dictionary['pages']['whoWeAre']['role'];

interface IsIsNotProps {
  copy: RoleCopy;
  lang: string;
  isAr: boolean;
}

/** Split a paragraph of full sentences into list items, newest-locale safe. */
function toPoints(body: string): string[] {
  const parts = body
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 1 ? parts : [body];
}

export default function WhoRedesignIsIsNot({ copy, lang, isAr }: IsIsNotProps) {
  const isPoints = toPoints(copy.is.body);
  const isNotPoints = toPoints(copy.isNot.body);

  return (
    <section className={s.section} style={{ paddingTop: 30 }}>
      <div className={s.wrap}>
        <div className={`${s.head} ${s.rv}`} data-rv>
          <div className={s.mono}>{copy.eyebrow}</div>
          <div className={s.h2} aria-label={copy.heading}>
            <WordReveal text={copy.heading} />
          </div>
          <p>{copy.intro}</p>
        </div>

        <div className={`${s.duo} ${s.rv}`} data-rv>
          <div className={`${s.half} ${s.halfIs}`}>
            <span className={s.gw} aria-hidden="true">
              {isAr ? 'هي' : 'Is'}
            </span>
            <span className={s.pill}>{copy.is.label}</span>
            <h3>{copy.is.title}</h3>
            <ul>
              {isPoints.map((point) => (
                <li key={point}>
                  <CheckIcon />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <TrackedLink
              href={`/${lang}/find-training#request-form`}
              locale={lang}
              label={copy.is.cta}
              section="who_we_are_role"
              className={s.go}
            >
              {copy.is.cta}
              <Arrow />
            </TrackedLink>
          </div>

          <div className={`${s.half} ${s.halfNo}`}>
            <span className={s.gw} aria-hidden="true">
              {isAr ? 'ليست' : 'Not'}
            </span>
            <span className={s.pill}>{copy.isNot.label}</span>
            <h3>{copy.isNot.title}</h3>
            <ul>
              {isNotPoints.map((point) => (
                <li key={point}>
                  <CrossIcon />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <TrackedLink
              href={`/${lang}/for-providers#provider-application-form`}
              locale={lang}
              label={copy.isNot.cta}
              section="who_we_are_role"
              className={s.go}
            >
              {copy.isNot.cta}
              <Arrow />
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
