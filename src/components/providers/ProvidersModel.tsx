import { getSeoCopy } from '@/lib/seo/pages';
interface ProvidersModelProps {
  isAr?: boolean;
}

const ITEMS_EN = [
  {
    title: 'No upfront or monthly fees',
    desc: 'There is no joining fee and no monthly retainer to remain in the network.',
  },
  {
    title: 'Pay only after a deal is closed',
    desc: 'PontLook’s provider-side fee is triggered only when a deal with an introduced company is closed.',
  },
  {
    title: 'Built for the GCC',
    desc: 'Focused on Saudi Arabia and the UAE, with wider GCC requests reviewed based on provider availability.',
  },
];

const ITEMS_AR = [
  {
    title: 'بدون رسوم مسبقة أو شهرية',
    desc: 'لا توجد رسوم انضمام ولا اشتراك شهري للبقاء في الشبكة.',
  },
  {
    title: 'الدفع فقط بعد إغلاق الصفقة',
    desc: 'تستحق رسوم PontLook على المزود فقط عند إغلاق صفقة مع شركة تم التقديم إليها.',
  },
  {
    title: 'مصممة لواقع الخليج',
    desc: 'التركيز على السعودية والإمارات، مع مراجعة طلبات الخليج الأوسع وفق توافر المزودين.',
  },
];

export default function ProvidersModel({ isAr = false }: ProvidersModelProps) {
  const items = isAr ? ITEMS_AR : ITEMS_EN;
  const seo = getSeoCopy('for-providers', isAr ? 'ar' : 'en');

  return (
    <section className="py-[120px]">
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <div className="rv">
          <h2 className="max-w-[14em] font-heading text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {seo.h2[1]}
          </h2>
        </div>

        <div className="rv mt-[52px] grid grid-cols-3 border-t border-white/[0.12] max-[760px]:grid-cols-1">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`py-[34px] pe-[30px] max-[760px]:border-b max-[760px]:border-white/[0.12] max-[760px]:py-[26px] max-[760px]:pe-0 ${
                index > 0
                  ? 'border-s border-white/[0.12] ps-[30px] max-[760px]:border-s-0 max-[760px]:ps-0'
                  : ''
              }`}
            >
              <i className="mb-3.5 block font-heading text-sm font-medium not-italic text-[#FF6A1A]">
                0{index + 1}
              </i>
              <h3 className="mb-2.5 font-heading text-[22px] font-semibold leading-[1.15] tracking-tight text-white">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#A8A8B3]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
