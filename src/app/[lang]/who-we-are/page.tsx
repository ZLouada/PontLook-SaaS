import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import RaceBridgeCanvas from '@/components/who-we-are/RaceBridgeCanvas';
import PinnedStandards from '@/components/who-we-are/PinnedStandards';
import RoadmapTabs from '@/components/who-we-are/RoadmapTabs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'من نحن | PontLook وكالة مطابقة التدريب المؤسسي في الخليج'
    : 'Who We Are | PontLook Corporate Training Matchmaking Agency';
  const description = isAr
    ? 'تعرف على PontLook، وكالة متخصصة في ربط التدريب المؤسسي تربط الشركات في السعودية والإمارات ودول الخليج بمزودي تدريب موثوقين. المطابقة مجانية للشركات، ويدفع المزودون فقط بعد إغلاق الصفقة.'
    : 'Learn who PontLook is: a corporate training matchmaking agency connecting companies in KSA, the UAE, and the GCC with verified training providers. Free for companies; providers pay only after a deal is closed.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'who-we-are'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/who-we-are`,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-main.png',
          secureUrl: 'https://pontlook.com/images/brand/og-main.png',
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function WhoWeArePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.whoWeAre;

  return (
    <div
      style={
        {
          '--k': '#ffffff',
          '--w': '#000000',
        } as React.CSSProperties
      }
      className="bg-black text-white min-h-screen selection:bg-white selection:text-black font-sans overflow-x-hidden"
    >
      {/* ======================================================== */}
      {/* 1. HERO                                                   */}
      {/* ======================================================== */}
      <section className="overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-12 lg:pb-24 lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="relative z-10">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
              {copy.eyebrow}
            </div>
            <h1 className="mt-5 max-w-[12em] font-heading text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
              {copy.h1}
            </h1>
            <p className="mt-6 max-w-[31em] text-base leading-relaxed text-neutral-300 sm:text-lg">
              {copy.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/find-training`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-[#D8D8DC]"
              >
                {isAr ? 'ابحث عن شريك تدريب' : 'Find a training partner'}
              </Link>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.12] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white"
              >
                {isAr ? 'تحدث مع فريقنا' : 'Talk to our team'}
              </Link>
            </div>
          </div>

          <div
            role="img"
            aria-label={
              isAr
                ? 'توضيح: البحث غير المنظم عن المزودين يمر عبر PontLook ليصبح مساراً منظماً'
                : 'Illustration: an unstructured provider search passes through PontLook and becomes a structured route.'
            }
            className="relative aspect-[1/0.9] overflow-hidden rounded-[32px] border border-white/[0.12] bg-[#050506]"
          >
            <RaceBridgeCanvas isAr={isAr} darkMode={true} />
            <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-neutral-400">
              <span>{isAr ? 'بحث غير منظم' : 'Unstructured search'}</span>
              <b className="font-semibold text-white">PontLook</b>
              <span>{isAr ? 'مسار منظم' : 'Structured route'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. WHAT PONTLOOK IS — AND WHAT WE ARE NOT                 */}
      {/* ======================================================== */}
      <section className="border-t border-white/[0.12] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
            {isAr ? 'دورنا' : 'Our role'}
          </div>
          <h2 className="mt-4 max-w-4xl font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-tight text-white">
            {copy.isNot.title}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {copy.isNot.rows.map((row, index) => (
              <article
                key={row.label}
                className="flex min-h-[280px] flex-col rounded-[28px] border border-white/[0.12] bg-[#0B0B0D] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/40"
              >
                <small className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
                  {String(index + 1).padStart(2, '0')} · {row.label}
                </small>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-white">
                  {row.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {row.is}
                </p>
                <p className="mt-auto border-t border-dashed border-white/[0.12] pt-5 text-sm leading-relaxed text-neutral-400">
                  <span className="me-2 rounded-full border border-white/[0.12] px-2.5 py-1 text-xs text-white">
                    {isAr ? 'ليس' : 'Not'}
                  </span>
                  {row.isNot}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. HOW WE VERIFY & OUR STANDARDS                          */}
      {/* ======================================================== */}
      <section className="border-t border-white/[0.12] px-5 pb-0 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
            {isAr ? 'كيف نتحقق ومعاييرنا' : 'How we verify & our standards'}
          </div>
          <h2 className="mt-4 max-w-4xl font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-tight text-white">
            {isAr ? 'ماذا يعني «مزود موثوق» في PontLook؟' : 'What “verified provider” means at PontLook'}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
            {isAr
              ? 'نراجع المزودين وفق معايير تشغيل واضحة قبل إدراجهم في قائمة مختارة. التحقق عملية فحص وليس تزكية أو ضماناً للنتائج.'
              : 'We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.'}
          </p>
        </div>
      </section>

      <section className="border-t-0 border-white/[0.12]">
        <PinnedStandards isAr={isAr} />
        <div className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <div className="mx-auto max-w-7xl rounded-[20px] border border-dashed border-white/[0.25] px-7 py-6 text-white">
            {isAr
              ? 'لا تقدم PontLook دورات تدريبية بنفسها. نشخّص الاحتياجات، ونبحث عن مزودين مناسبين، ونقيّم الملاءمة، ونيسّر التقديمات.'
              : 'PontLook does not deliver training courses itself. We diagnose requirements, search for suitable providers, evaluate fit, and facilitate introductions.'}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. FOUR-STEP MATCHING PROCESS                             */}
      {/* ======================================================== */}
      <section className="border-t border-white/20 py-16 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <RoadmapTabs isAr={isAr} />
      </section>

      {/* ======================================================== */}
      {/* 5. REGIONAL FOOTPRINT & OPERATING STANDARDS               */}
      {/* ======================================================== */}
      <section className="border-t border-white/[0.12] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
              {isAr ? 'النطاق الإقليمي' : 'Regional footprint'}
            </div>
            <h2 className="mt-4 font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-tight text-white">
              {copy.footprint.title}
            </h2>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {(isAr
                ? ['المملكة العربية السعودية', 'الإمارات العربية المتحدة', 'قطر', 'الكويت', 'البحرين', 'عُمان']
                : ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman']
              ).map((country, index) => (
                <span
                  key={country}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium ${
                    index < 2
                      ? 'border-white bg-white text-black'
                      : 'border-white/[0.12] text-white'
                  }`}
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">
              {copy.footprint.body}
            </p>
            <ul className="mt-7">
              {copy.footprint.points.map((point) => (
                <li
                  key={point}
                  className="border-t border-white/[0.12] py-4 text-sm leading-relaxed text-neutral-300 last:border-b"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. CLOSING CTA                                            */}
      {/* ======================================================== */}
      <section
        data-nav-dark="true"
        className="border-t border-white/[0.12] px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
            {isAr ? 'الخطوة التالية' : 'Next step'}
          </div>
          <h2 className="mt-4 font-heading text-[clamp(34px,5vw,60px)] font-semibold leading-[1.1] tracking-tight text-white">
            {isAr ? 'جاهز للبدء؟' : 'Ready to begin?'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
            {isAr
              ? 'سواء كنت شركة تبحث عن تدريب أو مزوداً يبحث عن فرص ذات صلة، ابدأ بمحادثة قصيرة.'
              : 'Whether you are a company seeking training or a provider looking for relevant opportunities, start with a short conversation.'}
          </p>
          <p className="mt-6 text-sm text-neutral-500">{copy.operatedBy}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/${lang}/find-training`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-[#D8D8DC]"
            >
              {isAr ? 'ابحث عن شريك تدريب' : 'Find a Training Partner'}
            </Link>
            <Link
              href={`/${lang}/for-providers`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.12] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white"
            >
              {isAr ? 'انضم إلى شبكة المزودين' : 'Join the Provider Network'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
