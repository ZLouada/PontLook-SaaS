import TrackedLink from '@/components/home/TrackedLink';
import { ArrowRight } from '@/components/icons';
import type { Dictionary } from '@/i18n/dictionaries/en';
import s from './WhoRedesign.module.css';

export type AboutCopy = Dictionary['pages']['whoWeAre'];
export type LocaleProps = { lang: string; isAr: boolean };

export function Paths({
  lang,
  company,
  provider,
  section,
}: {
  lang: string;
  company: string;
  provider: string;
  section: string;
}) {
  return (
    <div className={s.actions}>
      <TrackedLink
        href={`/${lang}/find-training#request-form`}
        locale={lang}
        section={section}
        label={company}
        className={s.primary}
      >
        {company}
        <ArrowRight size={18} aria-hidden />
      </TrackedLink>
      <TrackedLink
        href={`/${lang}/for-providers#provider-application-form`}
        locale={lang}
        section={section}
        label={provider}
        className={s.secondary}
      >
        {provider}
        <ArrowRight size={18} aria-hidden />
      </TrackedLink>
    </div>
  );
}
