import type { Dictionary } from '@/i18n/dictionaries/en';

type Audience = 'co' | 'pr';

interface TrustBarProps {
  copy: Dictionary['trustBar'];
  audience: Audience;
  onAudienceChange: (audience: Audience) => void;
  isAr: boolean;
}

const MODE_LABELS = {
  en: { buyer: 'Find Training', provider: 'For Providers' },
  ar: { buyer: 'ابحث عن تدريب', provider: 'لمزودي التدريب' },
} as const;

export default function TrustBar({
  copy,
  audience,
  onAudienceChange,
  isAr,
}: TrustBarProps) {
  const mode = audience === 'co' ? 'buyer' : 'provider';
  const labels = MODE_LABELS[isAr ? 'ar' : 'en'];
  const eyebrow = mode === 'buyer' ? copy.buyerEyebrow : copy.providerEyebrow;
  const items = mode === 'buyer' ? copy.buyerItems : copy.providerItems;

  return (
    <section
      data-nav-light="true"
      aria-label={isAr ? 'شريط الثقة' : 'Trust bar'}
      className="bg-white px-5 pb-4 pt-10 sm:px-6 sm:pt-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_70px_-46px_rgba(2,6,23,0.5)]">
          <div className="flex flex-col gap-4 border-b border-[#E2E8F0] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p
              className={`font-mono text-[10px] font-semibold leading-relaxed tracking-[0.08em] text-slate-500 sm:text-[11px] ${
                isAr ? '' : 'uppercase'
              }`}
            >
              {eyebrow}
            </p>

            <div className="inline-flex w-fit shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
              <button
                type="button"
                aria-pressed={audience === 'co'}
                onClick={() => onAudienceChange('co')}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-tight transition-colors duration-200 ${
                  audience === 'co'
                    ? 'bg-[#020617] text-white'
                    : 'text-slate-500 hover:text-[#020617]'
                }`}
              >
                {labels.buyer}
              </button>
              <button
                type="button"
                aria-pressed={audience === 'pr'}
                onClick={() => onAudienceChange('pr')}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-tight transition-colors duration-200 ${
                  audience === 'pr'
                    ? 'bg-[#020617] text-white'
                    : 'text-slate-500 hover:text-[#020617]'
                }`}
              >
                {labels.provider}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.title} className="min-h-[116px] bg-white px-6 py-5">
                <h3 className="font-heading text-[15px] font-bold tracking-tight text-[#020617]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
