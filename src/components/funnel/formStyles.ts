/**
 * Shared light-theme styling for the two intake funnels
 * (company training request + training provider application).
 * Keeps inputs, choice cards, and buttons consistent and easy to scan.
 */

export const formCard =
  'rounded-3xl border border-neutral-200 bg-white shadow-[0_18px_50px_-28px_rgba(11,11,16,0.22)]';

export const eyebrowClass =
  'inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C2410C]';

export const fieldLabel = 'block font-sans text-sm font-semibold text-[#0B0B0C]';

export const inputBase =
  'w-full rounded-xl border bg-white px-4 py-3.5 font-sans text-base text-[#0B0B0C] placeholder:text-neutral-400 shadow-sm transition-all focus:outline-none focus:ring-4';

export const inputNormal =
  `${inputBase} border-neutral-300 hover:border-neutral-400 focus:border-[#FF5C00] focus:ring-[#FF5C00]/10`;

export const inputError =
  `${inputBase} border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/10`;

export function choiceCard(selected: boolean, extra = '') {
  return [
    'relative rounded-2xl border p-4 text-start transition-all duration-200 active:scale-[0.99] touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF5C00]/20',
    selected
      ? 'border-[#FF5C00] bg-[#FFF8F3] shadow-[0_8px_24px_-14px_rgba(255,92,0,0.55)]'
      : 'border-neutral-200 bg-white hover:border-neutral-400 hover:bg-[#FAFAF8]',
    extra,
  ]
    .filter(Boolean)
    .join(' ');
}

export function checkBubble(selected: boolean, extra = '') {
  return [
    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all',
    selected ? 'border-[#FF5C00] bg-[#FF5C00] text-white' : 'border-neutral-300 bg-white text-transparent',
    extra,
  ]
    .filter(Boolean)
    .join(' ');
}

export const primaryButton =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5C00] px-7 py-3.5 min-h-[48px] font-sans text-sm font-semibold tracking-tight text-[#0B0B0C] shadow-md shadow-orange-500/15 transition-all hover:bg-[#FF762B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 touch-manipulation';

export const secondaryButton =
  'inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3.5 min-h-[48px] font-sans text-sm font-semibold tracking-tight text-[#0B0B0C] transition-all hover:border-[#0B0B0C] hover:bg-[#FAFAF8] active:scale-[0.99] touch-manipulation';

export const softButton =
  'inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-[#F4F3EF] px-5 py-2.5 font-sans text-xs font-semibold text-[#0B0B0C] transition-colors hover:border-neutral-400 hover:bg-white';
