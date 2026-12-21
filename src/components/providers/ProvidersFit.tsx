'use client';

import { Check } from '@/components/icons';
import { useState } from 'react';
import styles from './ProvidersPage.module.css';

const fitCopy = {
  en: {
    instructions: 'Select each statement that describes your organisation.',
    selected: (count: number) => `${count} of 3 selected`,
    complete: 'Your organisation matches all three criteria.',
    criteria: [
      [
        'Corporate training organisations',
        'We have training programmes and trainers who can deliver them to companies.',
      ],
      ['Clear focus and expertise', 'We specialise in one or more areas of corporate training.'],
      ['Delivery capacity in the GCC', 'We can deliver face to face, virtually, or through a blend of both.'],
    ],
  },
  ar: {
    instructions: 'اختر كل عبارة تنطبق على مؤسستك.',
    selected: (count: number) => `تم اختيار ${count} من 3`,
    complete: 'تنطبق المعايير الثلاثة على مؤسستك.',
    criteria: [
      ['مؤسسات تدريب مؤسسي', 'لدينا برامج تدريبية ومدربون قادرون على تقديمها للشركات.'],
      ['تخصص وخبرة واضحة', 'نتخصص في مجال واحد أو أكثر من مجالات التدريب المؤسسي.'],
      ['قدرة على التنفيذ في الخليج', 'نقدّم التدريب حضورياً أو افتراضياً أو بأسلوب مدمج.'],
    ],
  },
};

export default function ProvidersFit({ isAr, heading }: { isAr: boolean; heading: string }) {
  const [selected, setSelected] = useState<number[]>([]);
  const copy = isAr ? fitCopy.ar : fitCopy.en;
  return (
    <section id="who-should-apply" className={styles.fitSection}>
      <div className={`${styles.wrap} ${styles.fitGrid}`} data-reveal="">
        <div>
          <p className={styles.eyebrow}>{isAr ? 'تقييم ذاتي' : 'Provider self-check'}</p>
          <h2>{heading}</h2>
          <p className={styles.lead}>{copy.instructions}</p>
          <p>
            {isAr
              ? 'نركّز على السعودية والإمارات، ونراجع الطلبات من باقي دول الخليج بحسب توفّر المزوّدين.'
              : 'Our focus is Saudi Arabia and the UAE. We review requests elsewhere in the GCC based on provider availability.'}
          </p>
        </div>
        <div>
          {copy.criteria.map(([title, description], i) => (
            <button
              key={title}
              className={styles.fitCard}
              type="button"
              aria-pressed={selected.includes(i)}
              onClick={() =>
                setSelected((list) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]))
              }
            >
              <span className={styles.fitCheck}>
                <Check size={18} aria-hidden />
              </span>
              <span>
                <strong>{title}</strong>
                {description}
              </span>
            </button>
          ))}
          <div className={styles.result}>
            <progress max={copy.criteria.length} value={selected.length} aria-label={copy.instructions} />
            <p role="status">
              {selected.length === copy.criteria.length ? copy.complete : copy.selected(selected.length)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
