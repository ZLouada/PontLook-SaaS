import type { ReactNode } from 'react';
import { Check } from '@/components/icons';

export function Question({ title, hint }: { title: string; hint: string }) {
  return (
    <header className="mx-auto max-w-2xl text-center">
      <h2 className="text-balance font-heading text-[1.75rem] font-bold leading-tight tracking-tight text-[#0B0B0C] sm:text-[2.5rem]">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base">
        {hint}
      </p>
    </header>
  );
}

export function FieldGroup({
  title,
  note,
  children,
  error,
}: {
  title: string;
  note?: string;
  children: ReactNode;
  error?: string;
}) {
  return (
    <fieldset className="min-w-0 border-t border-neutral-200 pt-5">
      <legend className="sr-only">{title}</legend>
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2.65fr)] md:gap-7">
        <div>
          <h3 aria-hidden className="font-heading text-base font-bold leading-snug">
            {title}
          </h3>
          {note && <p className="mt-1 text-sm leading-relaxed text-neutral-600">{note}</p>}
        </div>
        <div className="min-w-0">
          {children}
          {error && (
            <p role="alert" className="mt-2 text-sm text-rose-700">
              {error}
            </p>
          )}
        </div>
      </div>
    </fieldset>
  );
}

export function Choice({
  selected,
  onClick,
  children,
  multiple,
  icon,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  multiple?: boolean;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-12 w-full items-center gap-2.5 rounded-xl border p-3 text-start text-sm font-medium leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0C] ${selected ? 'border-[#FF5C00] bg-[#FFF8F3]' : 'border-neutral-200 bg-white hover:border-neutral-400 hover:bg-[#FAFAF8]'}`}
    >
      {icon}
      <span className="min-w-0 flex-1">{children}</span>
      <span
        aria-hidden
        className={`grid size-[18px] shrink-0 place-items-center border ${multiple ? 'rounded-[5px]' : 'rounded-full'} ${selected ? 'border-[#FF5C00] bg-[#FF5C00]' : 'border-neutral-300 bg-white'}`}
      >
        {selected &&
          (multiple ? <Check size={13} strokeWidth={3} /> : <span className="size-2 rounded-full bg-white" />)}
      </span>
    </button>
  );
}

type Option<T> = { id: T; label: string; hint?: string };

export function Options<T extends string>({
  items,
  value,
  onSelect,
  columns = 2,
}: {
  items: Option<T>[];
  value?: T;
  onSelect: (id: T) => void;
  columns?: 2 | 3;
}) {
  return (
    <div className={`grid gap-2 ${columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {items.map(({ id, label, hint }) => (
        <div
          key={id}
          className={`flex ${items.length % columns === 1 && id === items[items.length - 1].id ? 'sm:col-span-full' : ''}`}
        >
          <Choice selected={value === id} onClick={() => onSelect(id)}>
            {label}
            {hint && (
              <span className="mt-1 block text-xs font-normal leading-relaxed text-neutral-600">{hint}</span>
            )}
          </Choice>
        </div>
      ))}
    </div>
  );
}
