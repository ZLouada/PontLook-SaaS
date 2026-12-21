import s from './WhoRedesign.module.css';
import type { AboutCopy, LocaleProps } from './shared';
import TrackedLink from '@/components/home/TrackedLink';
import { ArrowRight } from '@/components/icons';

export default function Role({ copy, lang, isAr }: LocaleProps & { copy: AboutCopy['role'] }) {
  return (
    <section className={s.role} id="our-role">
      <div className={`${s.wrap} ${s.roleGrid}`}>
        <div data-rv="">
          <p className={s.label}>{copy.eyebrow}</p>
          <h2>{copy.heading}</h2>
          <p>{copy.intro}</p>
        </div>
        <ol className={s.roles}>
          {[copy.is, copy.isNot].map((item, i) => (
            <li data-rv="" key={item.title}>
              <span className={s.number} aria-hidden>
                {(isAr ? ['هي', 'ليست'] : ['Is', 'Not'])[i]}
              </span>
              <div>
                <p>{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <TrackedLink
                  section="who_we_are_role"
                  label={item.cta}
                  href={
                    i === 0
                      ? `/${lang}/find-training#request-form`
                      : `/${lang}/for-providers#provider-application-form`
                  }
                  locale={lang}
                  className={s.inline}
                >
                  {item.cta}
                  <ArrowRight size={18} aria-hidden />
                </TrackedLink>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
