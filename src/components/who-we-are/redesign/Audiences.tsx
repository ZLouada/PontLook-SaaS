import Image from 'next/image';
import TrackedLink from '@/components/home/TrackedLink';
import { ArrowRight, Check } from '@/components/icons';
import type { AboutCopy } from './shared';
import s from './WhoRedesign.module.css';

export default function Audiences({
  copy,
  lang,
  cta,
}: {
  copy: AboutCopy['audiences'];
  lang: string;
  cta: AboutCopy['cta'];
}) {
  const routes = [
    {
      panel: copy.company,
      label: cta.companyCta,
      href: `/${lang}/find-training#request-form`,
      art: '/images/find-training/bridge-f90855b-720.webp',
      width: 720,
      height: 576,
    },
    {
      panel: copy.provider,
      label: cta.providerCta,
      href: `/${lang}/for-providers#provider-application-form`,
      art: '/images/providers/gateway-960.webp',
      width: 960,
      height: 960,
    },
  ];
  return (
    <section className={`${s.wrap} ${s.audiences}`} id="who-we-serve">
      <p className={s.label} data-rv="">
        {copy.eyebrow}
      </p>
      <h2 data-rv="">
        {copy.headingLead}
        {copy.headingAccent}
      </h2>
      <div className={s.paths}>
        {routes.map(({ panel, label, href, art, width, height }) => (
          <article key={art} data-rv="">
            <div className={s.route}>
              <div className={s.crop}>
                <Image src={art} width={width} height={height} alt="" unoptimized />
              </div>
              <p className={s.label}>{panel.label}</p>
              <h3>{panel.heading}</h3>
            </div>
            <ul className={s.tags}>
              {panel.tags.map((tag) => (
                <li key={tag}>
                  <Check size={18} aria-hidden />
                  <strong>{tag}</strong>
                </li>
              ))}
            </ul>
            <TrackedLink
              href={href}
              locale={lang}
              section="who_we_are_audiences"
              label={label}
              className={s.primary}
            >
              {label}
              <ArrowRight size={18} aria-hidden />
            </TrackedLink>
          </article>
        ))}
      </div>
    </section>
  );
}
