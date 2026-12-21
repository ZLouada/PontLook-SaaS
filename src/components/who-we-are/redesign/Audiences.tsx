import Image from 'next/image';
import { Check } from '@/components/icons';
import type { AboutCopy } from './shared';
import s from './WhoRedesign.module.css';

export default function Audiences({ copy }: { copy: AboutCopy['audiences'] }) {
  const routes = [
    { panel: copy.company, art: '/images/find-training/bridge-f90855b-720.webp', width: 720, height: 576 },
    { panel: copy.provider, art: '/images/providers/gateway.webp', width: 1254, height: 1254 },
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
        {routes.map(({ panel, art, width, height }) => (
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
          </article>
        ))}
      </div>
    </section>
  );
}
