import type { AboutCopy } from './shared';
import s from './WhoRedesign.module.css';

export default function Manifesto({ copy, isAr }: { copy: AboutCopy['why']; isAr: boolean }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  return (
    <section className={`${s.wrap} ${s.manifest}`} id="purpose">
      <div data-rv="">
        <p className={s.label}>{t(copy.eyebrow, 'لماذا أسّسنا بونت لوك')}</p>
      </div>
      <div>
        <h2 data-rv="">
          {t(
            'A course title can hide a world of difference.',
            'قد يحمل برنامجان الاسم نفسه وتختلف التجربة تماماً.'
          )}
        </h2>
        <p className={s.statement} data-rv="">
          {t(
            'Take “leadership training”. A new manager needs to practise giving difficult feedback. A director may need to guide a team through a merger. ',
            'خذ تدريب القيادة مثالاً. يحتاج المدير الجديد إلى التدرّب على تقديم ملاحظات صعبة، بينما قد يحتاج مدير تنفيذي إلى قيادة فريقه خلال عملية اندماج. '
          )}
          <strong>{t('Would you send them to the same workshop?', 'هل ترسلهما إلى الورشة نفسها؟')}</strong>
        </p>
        <div className={s.columns} data-rv="">
          <p>
            {t(
              'HR teams spend weeks comparing proposals that answer different questions. Training firms spend that same time preparing proposals without knowing what the team needs.',
              'تقضي فرق الموارد البشرية أسابيع في مقارنة عروض تتناول أهدافاً مختلفة. ويقضي مزوّدو التدريب وقتاً مماثلاً في إعداد عروض قبل أن تتّضح حاجة الفريق.'
            )}
          </p>
          <p>
            {t(
              'We built PontLook to start that conversation earlier. We ask what people need to do differently at work, then look for providers with experience teaching exactly that.',
              'أسّسنا بونت لوك لبدء هذا الحوار مبكراً. نسأل عمّا يحتاج الفريق إلى تغييره في عمله اليومي، ثم نبحث عن مزوّدين لديهم خبرة في تدريب الفرق على تلك المهارات.'
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
