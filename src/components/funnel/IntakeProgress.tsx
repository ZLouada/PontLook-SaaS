import { Check, Mail } from '@/components/icons';

type Props = {
  step: number;
  labels: string[];
  isAr: boolean;
  note?: string;
};

export default function IntakeProgress({ step, labels, isAr, note }: Props) {
  return (
    <div className="mb-8 sm:mb-11">
      <ol aria-label={isAr ? 'خطوات الطلب' : 'Application progress'} className="grid grid-cols-4 gap-1.5 sm:gap-3">
        {labels.map((label, index) => {
          const active = step === index + 1;
          const done = step > index + 1;
          return (
            <li key={label} aria-current={active ? 'step' : undefined} className="min-w-0">
              <div className="flex items-center gap-2 pb-3">
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${done ? 'bg-[#FF5C00] text-black' : active ? 'bg-[#0B0B0C] text-white' : 'bg-[#F4F3EF] text-neutral-600'}`}
                >
                  {done ? <Check size={15} aria-label={isAr ? 'مكتمل' : 'Completed'} /> : index + 1}
                </span>
                <span
                  className={`sr-only text-sm sm:not-sr-only ${active ? 'font-bold' : 'font-medium text-neutral-600'}`}
                >
                  {label}
                </span>
              </div>
              <div
                className={`h-1 rounded-full transition-colors ${active || done ? 'bg-[#FF5C00]' : 'bg-neutral-200'}`}
              />
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600">
        <span aria-live="polite" className="font-semibold text-neutral-800 sm:sr-only">
          {labels[step - 1]}
        </span>
        <span className="flex items-center gap-1.5">
          <Mail size={14} />
          {isAr ? 'بريد العمل مطلوب' : 'Work email required'}
        </span>
        {note && (
          <span className="hidden items-center gap-1.5 sm:flex">
            <span className="size-1.5 rounded-full bg-[#FF5C00]" />
            {note}
          </span>
        )}
      </div>
    </div>
  );
}
