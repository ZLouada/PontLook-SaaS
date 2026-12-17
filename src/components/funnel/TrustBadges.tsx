import React from 'react';
import {
  ShieldCheck,
  Lock,
  BadgeCheck,
} from '@/components/icons';

export function TrustBadges({ isAr = false }: { isAr?: boolean }) {
  const notes = isAr
    ? [
        'مجانية للشركات',
        'تتعاقد مع المزود مباشرة',
        'نستخدم بيانات طلبك لمراجعته والتواصل معك',
      ]
    : [
        'Free for companies',
        'You contract with the provider directly',
        'We use your request details to review and respond',
      ];

  return (
    <div className="w-full font-sans">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-center text-xs text-neutral-600 shadow-sm">
        <div className="flex items-center gap-1.5 font-semibold text-neutral-800">
          <BadgeCheck size={15} className="shrink-0 text-[#FF5C00]" />
          <span>{notes[0]}</span>
        </div>
        <span className="hidden text-neutral-300 sm:inline">•</span>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500">
          <ShieldCheck size={14} className="shrink-0 text-neutral-400" />
          <span>{notes[1]}</span>
        </div>
        <span className="hidden text-neutral-300 sm:inline">•</span>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500">
          <Lock size={12} className="shrink-0 text-neutral-400" />
          <span>{notes[2]}</span>
        </div>
      </div>
    </div>
  );
}

export default TrustBadges;
