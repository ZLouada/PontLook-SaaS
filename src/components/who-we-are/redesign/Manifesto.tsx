import type { AboutCopy } from './shared';
import s from './WhoRedesign.module.css';

export default function Manifesto({ copy }: { copy: AboutCopy['why'] }) {
  return (
    <section className={`${s.wrap} ${s.manifest}`} id="purpose">
      <p className={s.label} data-rv="">
        {copy.eyebrow}
      </p>
      <div>
        <h2 data-rv="">{copy.heading}</h2>
        <p className={s.statement} data-rv="">
          {copy.body}
        </p>
        <p className={s.note} data-rv="">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
