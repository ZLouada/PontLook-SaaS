import { Check, Mail, ShieldCheck } from '@/components/icons';
import { formCard } from './formStyles';

type Props = {
  step: number;
  labels: string[];
  isAr: boolean;
  savingLabel?: string;
};

export default function IntakeProgress({ step, labels, isAr, savingLabel }: Props) {
  return (
    <div className={`${formCard} overflow-hidden`}>
      <ol className="flex items-start px-2 py-4 sm:py-5" aria-label={isAr ? 'خطوات الطلب' : 'Application progress'}>
        {labels.map((label, index) => {
          const current = index + 1 === step;
          const complete = index + 1 < step;
          return (
            <li key={label} aria-current={current ? 'step' : undefined}
              className="relative flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
              {index > 0 && <span aria-hidden className={`absolute end-1/2 top-4 h-0.5 w-full ${index < step ? 'bg-[#FF5C00]' : 'bg-neutral-200'}`} />}
              <span className={`relative grid h-8 w-8 place-items-center rounded-full text-sm font-bold ring-4 ring-white ${
                current ? 'bg-[#191919] text-white' : complete ? 'bg-[#FF5C00] text-white' : 'bg-neutral-100 text-neutral-600'
              }`}>
                {complete ? <Check size={16} aria-label={isAr ? 'مكتمل' : 'Complete'} /> : index + 1}
              </span>
              <span className={`px-1 text-[11px] font-semibold leading-tight sm:text-sm ${current ? 'text-[#C2410C]' : 'text-neutral-600'}`}>{label}</span>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-orange-100 bg-[#FFF8F3] px-4 py-3 text-xs font-medium text-neutral-700 sm:px-6">
        <span className="flex items-center gap-2">
          <Mail size={16} className="shrink-0 text-[#C2410C]" />
          {isAr ? 'ستحتاج إلى بريد العمل في الخطوة الأخيرة.' : 'You’ll need your work email for the last step.'}
        </span>
        {savingLabel && <span className="flex items-center gap-1 text-emerald-800"><ShieldCheck size={14} />{savingLabel}</span>}
      </div>
    </div>
  );
}
