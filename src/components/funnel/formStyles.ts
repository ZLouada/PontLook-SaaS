export const formCard = 'rounded-3xl border border-neutral-200 bg-white shadow-sm';
export const intakeShell = 'mx-auto max-w-[880px] scroll-mt-28 font-sans';
export const intakePanel = 'min-w-0 [&_input]:scroll-my-28 [&_textarea]:scroll-my-28 [&_select]:scroll-my-28';
export const fieldLabel = 'block font-sans text-sm font-medium text-[#0B0B0C]';

const inputBase =
  'w-full rounded-xl border px-4 py-3 font-sans text-base text-[#0B0B0C] placeholder:text-neutral-500 transition-colors focus:outline-none focus:ring-4';
export const inputNormal = `${inputBase} border-neutral-300 bg-[#FAFAF8] hover:border-neutral-400 focus:bg-white focus:border-[#FF5C00] focus:ring-[#FF5C00]/10`;
export const inputError = `${inputBase} border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/10`;

const button =
  'inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 font-sans text-sm font-semibold transition-colors focus-visible:outline-offset-4 disabled:opacity-60 touch-manipulation';
export const primaryButton = `${button} bg-[#FF5C00] text-[#0B0B0C] hover:bg-[#FF762B]`;
export const secondaryButton = `${button} border border-neutral-200 bg-white text-[#0B0B0C] hover:border-neutral-400`;
