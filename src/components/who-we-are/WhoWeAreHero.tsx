import Link from 'next/link';

interface WhoWeAreHeroProps {
  isAr?: boolean;
  lang: string;
}

export default function WhoWeAreHero({ isAr = false, lang }: WhoWeAreHeroProps) {
  return (
    <section
      id="hero"
      data-nav-light="true"
      data-nav-theme="light"
      className="flex min-h-[max(560px,78svh)] flex-col justify-center overflow-hidden rounded-b-[48px] bg-white pb-20 pt-[140px] text-[#0A0A0B]"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <p className="mb-5 text-sm font-medium text-[#FF6A1A]">
          {isAr ? 'من نحن' : 'Who we are'}
        </p>

        <h1 className="max-w-[15em] font-heading text-[clamp(38px,5.6vw,76px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#0A0A0B]">
          {isAr ? (
            <>
              الجسر بين احتياجات التدريب المؤسسي و
              <span className="text-[#FF6A1A]">المزودين القادرين على تلبيتها.</span>
            </>
          ) : (
            <>
              The bridge between corporate training needs and{' '}
              <span className="text-[#FF6A1A]">the providers who can deliver.</span>
            </>
          )}
        </h1>

        <p className="mt-6 max-w-[34em] text-lg leading-[1.65] text-[#5B5B66]">
          {isAr
            ? 'PontLook وكالة متخصصة في مطابقة التدريب المؤسسي. تستخدم الشركات الخدمة مجاناً، ويدفع المزودون فقط بعد إغلاق الصفقة.'
            : 'PontLook is a corporate training matchmaking agency. Companies use the service free; providers pay only after a deal is closed.'}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href={`/${lang}/find-training#request-form`}
            className="inline-flex items-center justify-center rounded-full border border-[#0A0A0B] bg-[#0A0A0B] px-7 py-[16px] text-base font-semibold text-white transition-colors hover:border-[#FF6A1A] hover:bg-[#FF6A1A]"
          >
            {isAr ? 'ابحث عن شريك تدريب' : 'Find a training partner'}
          </Link>
          <Link
            href={`/${lang}/for-providers#provider-application-form`}
            className="inline-flex items-center justify-center rounded-full border border-black/[0.22] px-7 py-[16px] text-base font-semibold text-[#0A0A0B] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
          >
            {isAr ? 'قدّم للانضمام إلى الشبكة' : 'Apply to join the network'}
          </Link>
        </div>

        <p className="mt-6 text-[13px] text-[#7A7A84]">
          {isAr ? 'مجاني للشركات · رسوم المزودين بعد إغلاق الصفقة' : 'Free for companies · Provider fees after a closed deal'}
        </p>
      </div>
    </section>
  );
}
