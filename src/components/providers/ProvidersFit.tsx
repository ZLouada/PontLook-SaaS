'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './ProvidersPage.module.css';

const fitCopy = {
  en: {
    eyebrow: 'Who should apply',
    heading: 'Check how you fit',
    instructions: 'Select each statement that describes your organisation.',
    apply: 'Apply as a provider',
    selected: (count: number) => `${count} of 3 selected`,
    complete: 'Your organisation matches all three criteria.',
    criteria: [
      ['Corporate training organisations', 'We have training programmes and trainers who can deliver them to companies.'],
      ['Clear focus and expertise', 'We specialise in one or more areas of corporate training.'],
      ['Delivery capacity in the GCC', 'We can deliver face to face, virtually, or through a blend of both.'],
    ],
  },
  ar: {
    eyebrow: 'من يناسبه التسجيل؟',
    heading: 'تحقّق من ملاءمة مؤسستك',
    instructions: 'اختر كل عبارة تنطبق على مؤسستك.',
    apply: 'قدّم كمزود تدريب',
    selected: (count: number) => `تم اختيار ${count} من 3`,
    complete: 'تنطبق المعايير الثلاثة على مؤسستك.',
    criteria: [
      ['مؤسسات تدريب مؤسسي', 'لدينا برامج تدريبية ومدربون قادرون على تقديمها للشركات.'],
      ['تخصص وخبرة واضحة', 'نتخصص في مجال واحد أو أكثر من مجالات التدريب المؤسسي.'],
      ['قدرة على التنفيذ في الخليج', 'نقدّم التدريب حضورياً أو افتراضياً أو بأسلوب مدمج.'],
    ],
  },
};

export default function ProvidersFit({ isAr, lang }: { isAr: boolean; lang: string }) {
  const [selected, setSelected] = useState<number[]>([]);
  const copy = isAr ? fitCopy.ar : fitCopy.en;

  return (
    <section id="who-should-apply" className={styles.fitSection}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 className={styles.heading}>{copy.heading}</h2>
        <p className={styles.lead}>{copy.instructions}</p>
        <div className={styles.fitCards}>
          {copy.criteria.map(([title, description], index) => (
            <button
              key={title}
              type="button"
              className={styles.fitCard}
              aria-pressed={selected.includes(index)}
              onClick={() => setSelected((items) => items.includes(index)
                ? items.filter((item) => item !== index)
                : [...items, index])}
            >
              <span className={styles.index} aria-hidden="true">0{index + 1}</span>
              <span className={styles.fitCheck} aria-hidden="true">✓</span>
              <strong>{title}</strong>
              <span className={styles.fitDescription}>{description}</span>
            </button>
          ))}
        </div>
        <div className={styles.fitResult}>
          <div>
            <p role="status"><strong>{copy.selected(selected.length)}</strong>
              {selected.length === copy.criteria.length && <> · {copy.complete}</>}
            </p>
            <progress max={copy.criteria.length} value={selected.length} aria-label={copy.instructions} />
          </div>
          <Link className={styles.button} href={`/${lang}/for-providers/apply`}>
            {copy.apply}<span aria-hidden="true">{isAr ? '←' : '→'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
