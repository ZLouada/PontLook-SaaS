import React from 'react';
import {
  ShieldCheck,
  Lock,
  BadgeCheck,
} from '@/components/icons';

const ACCREDITATIONS = [
  { name: 'SHRM', desc: 'Recertification Aligned', descAr: 'متوافق مع إعادة الاعتماد' },
  { name: 'PMI', desc: 'PMP / Authorized Partner', descAr: 'PMP / شريك معتمد' },
  { name: 'ICF', desc: 'Executive Coaching', descAr: 'تدريب تنفيذي' },
  { name: 'ATD', desc: 'Talent Development', descAr: 'تطوير المواهب' },
  { name: 'ILM', desc: 'Leadership & Mgmt', descAr: 'القيادة والإدارة' },
] as const;

export function TrustBadges({ isAr = false }: { isAr?: boolean }) {
  return (
    <div className="w-full space-y-3 font-sans">
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-center text-xs text-neutral-600 shadow-sm">
        <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
          <ShieldCheck size={15} />
          <span>{isAr ? 'التزام بالسرية' : 'Confidentiality Commitment'}</span>
        </div>
        <span className="hidden text-neutral-300 sm:inline">•</span>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500">
          <Lock size={12} className="shrink-0 text-neutral-400" />
          <span>
            {isAr
              ? 'متوافق مع نظام حماية البيانات الشخصية السعودي (PDPL) ومعايير البيانات المؤسسية الخليجية'
              : 'Aligned with KSA Personal Data Protection Law (PDPL) & GCC Corporate Data Standards'}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
            <BadgeCheck size={16} className="shrink-0 text-[#FF5C00]" />
            <span>
              {isAr ? 'معايير واعتمادات المدربين في الشبكة' : 'Network Faculty Standards & Accreditations'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {ACCREDITATIONS.map((acc) => (
              <div
                key={acc.name}
                className="group flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-[#FAFAF8] px-2.5 py-1 text-[11px] transition-colors hover:border-neutral-400"
                title={`${acc.name} · ${isAr ? acc.descAr : acc.desc}`}
              >
                <span className="font-semibold text-[#0B0B0C]">{acc.name}</span>
                <span className="text-[10px] text-neutral-500">{isAr ? acc.descAr : acc.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustBadges;
