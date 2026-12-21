'use client';

import { useState } from 'react';
import { ArrowRight, Scale } from '@/components/icons';

type Props = {
  ar: boolean;
  summary: { label: string; value: string }[];
  questions: string[];
};

type Offer = { name: string; quote: string; ratings: number[] };

const currencies = ['SAR', 'AED', 'QAR', 'KWD', 'BHD', 'OMR', 'USD'];
const letters = ['A', 'B', 'C'];

function amount(value: string) {
  const number = Number(value);
  return value.trim() && Number.isFinite(number) && number >= 0 ? number : null;
}

export function weightedScore(ratings: number[], weights: number[]) {
  if (!weights.length || ratings.length !== weights.length || ratings.some((r) => r < 1 || r > 5)) return null;
  const total = weights.reduce((sum, w) => sum + w, 0);
  return Math.round((20 * ratings.reduce((sum, r, i) => sum + r * weights[i], 0)) / total);
}

export function ProposalComparison({ ar, summary, questions }: Props) {
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const criteria = [
    t('Fit with your goals', 'ملاءمة الأهداف'),
    t('Credentials', 'الاعتمادات'),
    t('Trainer experience', 'خبرة المدرب'),
    t('Delivery capacity', 'القدرة على التنفيذ'),
  ];
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState('');
  const [currency, setCurrency] = useState('SAR');
  const [weights, setWeights] = useState([1, 1, 1, 1]);
  const [offers, setOffers] = useState<Offer[]>(() =>
    letters.map(() => ({ name: '', quote: '', ratings: [0, 0, 0, 0] }))
  );
  const update = (index: number, patch: Partial<Offer>) =>
    setOffers((prev) => prev.map((o, i) => (i === index ? { ...o, ...patch } : o)));
  const money = new Intl.NumberFormat(ar ? 'ar' : 'en', { style: 'currency', currency, currencyDisplay: 'code' });
  const people = amount(count);
  const validCount = people !== null && people > 0 && Number.isSafeInteger(people);
  const names = offers.map((o, i) => o.name.trim() || t('Provider ', 'المزود ') + letters[i]);
  const scores = offers.map((o) => weightedScore(o.ratings, weights));
  const printTitle = t('Provider comparison', 'مقارنة مزودي التدريب');
  return (
    <div className="ft-compare">
      <button
        type="button"
        aria-controls="ft-scoring"
        aria-expanded={open}
        className="ft-toggle"
        onClick={() => setOpen(!open)}
      >
        <Scale aria-hidden size={28} />
        <span>
          <strong>{t('Compare training proposals', 'قارن عروض التدريب')}</strong>
          <small>
            {t(
              'Compare pricing and score up to three providers using your own priorities.',
              'قارن الأسعار وقيّم حتى ثلاثة مزودين وفق أولوياتك.'
            )}
          </small>
        </span>
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      <div id="ft-scoring" hidden={!open}>
        <div className="ft-print-only">
          <h2>PontLook · {printTitle}</h2>
          <p>{summary.map((s) => s.label + ' — ' + s.value).join(' · ')}</p>
        </div>
        <div className="ft-basics">
          <label>
            {t('Participants', 'عدد المشاركين')}
            <input
              type="number"
              value={count}
              min={1}
              step={1}
              placeholder={t('Number', 'العدد')}
              aria-invalid={!!count && !validCount}
              onChange={(e) => setCount(e.target.value)}
            />
          </label>
          <label>
            {t('Quote currency', 'عملة العروض')}
            <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {currencies.map((code) => (
                <option key={code}>{code}</option>
              ))}
            </select>
          </label>
          <p>
            {t(
              'Use the same currency for all quotes. Amounts are not converted. Your entries stay in this tab until you leave or reload.',
              'استخدم عملة واحدة لجميع العروض. لا يتم تحويل المبالغ. تبقى بياناتك في هذه الصفحة حتى مغادرتها أو إعادة تحميلها.'
            )}
          </p>
        </div>
        {count && !validCount && (
          <p role="alert">
            {t('Enter a whole number of participants above zero.', 'أدخل عدداً صحيحاً من المشاركين أكبر من صفر.')}
          </p>
        )}
        <div className="ft-offers">
          {offers.map((offer, i) => {
            const quote = amount(offer.quote);
            return (
              <fieldset key={letters[i]}>
                <legend>
                  {t('Provider ', 'المزود ')}
                  {letters[i]}
                </legend>
                <label>
                  {t('Name', 'الاسم')}
                  <input
                    value={offer.name}
                    maxLength={60}
                    placeholder={names[i]}
                    onChange={(e) => update(i, { name: e.target.value })}
                  />
                </label>
                <label>
                  {t('Total quote', 'إجمالي العرض')} ({currency})
                  <input
                    type="number"
                    min={0}
                    step="any"
                    placeholder="—"
                    aria-invalid={!!offer.quote && quote === null}
                    value={offer.quote}
                    onChange={(e) => update(i, { quote: e.target.value })}
                  />
                </label>
                {offer.quote && quote === null && (
                  <p role="alert">{t('Enter a non-negative amount.', 'أدخل قيمة غير سالبة.')}</p>
                )}
                <p>
                  {t('Per participant', 'لكل مشارك')}{' '}
                  <bdi>{quote !== null && validCount ? money.format(quote / people) : '—'}</bdi>
                </p>
              </fieldset>
            );
          })}
        </div>
        <p className="ft-rating-help">
          {t(
            'Rate each criterion from 1 (weak) to 5 (excellent). Increase its weight to make it count twice or three times. The score is the weighted average out of 100. Price is shown separately.',
            'قيّم كل معيار من ١ (ضعيف) إلى ٥ (ممتاز). يمكنك مضاعفة وزنه مرتين أو ثلاثاً. النتيجة متوسط مرجح من ١٠٠ والسعر معروض بشكل منفصل.'
          )}
        </p>
        <div className="ft-score-row ft-score-head">
          <strong>{t('Criteria', 'المعايير')}</strong>
          {names.map((name, i) => (
            <strong key={i}>
              <bdi>{name}</bdi>
            </strong>
          ))}
        </div>
        {criteria.map((criterion, j) => (
          <div key={j} className="ft-score-row">
            <label>
              {criterion}
              <select
                aria-label={criterion + ' ' + t('weight', 'الوزن')}
                value={weights[j]}
                onChange={(e) => setWeights(weights.map((w, k) => (k === j ? Number(e.target.value) : w)))}
              >
                {[1, 2, 3].map((w) => (
                  <option key={w} value={w}>
                    {w}×
                  </option>
                ))}
              </select>
            </label>
            {offers.map((offer, i) => (
              <select
                key={i}
                aria-label={names[i] + ' · ' + criterion}
                value={offer.ratings[j]}
                onChange={(e) =>
                  update(i, { ratings: offer.ratings.map((r, k) => (j === k ? Number(e.target.value) : r)) })
                }
              >
                <option value="0">—</option>
                {[1, 2, 3, 4, 5].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            ))}
          </div>
        ))}
        <div className="ft-score-row ft-results" aria-live="polite">
          <strong>{t('Score / 100', 'النتيجة من ١٠٠')}</strong>
          {scores.map((score, i) => (
            <div key={i}>
              <output aria-label={names[i]}>{score ?? '—'}</output>
              <div aria-hidden>
                <span style={{ width: (score ?? 0) + '%' }} />
              </div>
            </div>
          ))}
        </div>
        <div className="ft-compare-actions">
          <p>
            {t(
              'Complete all four ratings for a score. Ratings are yours and do not represent a PontLook endorsement.',
              'أكمل المعايير الأربعة للحصول على النتيجة. تعبّر الدرجات عن تقييمك الشخصي ولا تمثل توصية من بونت لوك.'
            )}
          </p>
          <button type="button" className="ft-action" onClick={() => window.print()}>
            {t('Print or save as PDF', 'طباعة أو حفظ PDF')}
            <ArrowRight size={17} aria-hidden />
          </button>
        </div>
        <div className="ft-print-only">
          <h3>{t('Questions for providers', 'أسئلة للمزودين')}</h3>
          <ol>
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
