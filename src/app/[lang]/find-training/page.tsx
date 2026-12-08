import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import CorporateTrainingForm from '@/components/forms/CorporateTrainingForm';
import {
  ArrowRight,
  Building2,
  FileText,
  GraduationCap,
  Handshake,
  ShieldCheck,
  Target,
} from '@/components/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'ابحث عن مزودي تدريب مؤسسي في الخليج | PontLook'
    : 'Find Corporate Training Providers in the GCC | PontLook';
  const description = isAr
    ? 'تساعد PontLook منشأتك على توضيح احتياجها التدريبي، وتقييم مزودي تدريب مناسبين، وترتيب تقديمات مركزة مجاناً للشركات.'
    : 'PontLook helps your organisation clarify its training needs, evaluate suitable corporate training providers, and arrange introductions at no cost to companies.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'find-training'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/find-training`,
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

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5C00]">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5C00]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

const PILLAR_ICONS = [Target, ShieldCheck, Handshake, FileText];
const JOURNEY_ICONS = [Building2, GraduationCap];

export default async function FindTrainingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.findTraining;

  const imageMask = {
    WebkitMaskImage: isAr
      ? 'linear-gradient(to right, #000 70%, transparent 100%)'
      : 'linear-gradient(to left, #000 70%, transparent 100%)',
    maskImage: isAr
      ? 'linear-gradient(to right, #000 70%, transparent 100%)'
      : 'linear-gradient(to left, #000 70%, transparent 100%)',
  };

  const journeyCards = [
    {
      ...copy.journeys.company,
      icon: JOURNEY_ICONS[0],
      href: '#request-form',
      image: '/images/find-training/company-tower-hq.webp',
      imageAlt: isAr
        ? 'برج مكتبي زجاجي بشريط برتقالي مميز'
        : 'A glass office tower wrapped in a bold orange ribbon',
    },
    {
      ...copy.journeys.provider,
      icon: JOURNEY_ICONS[1],
      href: `/${lang}/for-providers#provider-application-form`,
      image: '/images/find-training/provider-architecture-hq.webp',
      imageAlt: isAr
        ? 'واجهة زجاجية مموجة بتصميم معماري حديث'
        : 'A sweeping curved glass facade with a modern architectural form',
    },
  ];

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      className="min-h-screen overflow-x-hidden bg-[#F8F7F4] font-sans text-[#0B0B0C] selection:bg-[#FF5C00] selection:text-white"
    >
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[#F8F7F4] pt-[72px] sm:pt-[76px]">
        <div className="absolute inset-x-0 bottom-0 top-[72px] sm:top-[76px]">
          <Image
            src="/images/find-training/hero-bridge-gcc-hq.webp"
            alt={
              isAr
                ? 'جسر أبيض ممتد فوق الماء باتجاه أفق دبي عند شروق الشمس'
                : 'A white bridge stretching over the water toward the Dubai skyline at sunrise'
            }
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-right rtl:-scale-x-100"
          />

          {/* Blend the top edge into the paper behind the navigation */}
          <div
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F8F7F4] to-transparent"
            aria-hidden="true"
          />

          {/* Soften the bottom edge where the floating card overlaps */}
          <div
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8F7F4] to-transparent"
            aria-hidden="true"
          />

          {/* Fade the photo into the paper behind the copy (desktop) */}
          <div
            className="absolute inset-0 hidden bg-[linear-gradient(to_right,#F8F7F4_0%,rgba(248,247,244,0.97)_26%,rgba(248,247,244,0.82)_42%,rgba(248,247,244,0.35)_58%,rgba(248,247,244,0.04)_74%,rgba(248,247,244,0)_86%)] md:ltr:block"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 hidden bg-[linear-gradient(to_left,#F8F7F4_0%,rgba(248,247,244,0.97)_26%,rgba(248,247,244,0.82)_42%,rgba(248,247,244,0.35)_58%,rgba(248,247,244,0.04)_74%,rgba(248,247,244,0)_86%)] md:rtl:block"
            aria-hidden="true"
          />

          {/* Mobile / tablet: vertical fade keeps the copy readable */}
          <div
            className="absolute inset-0 bg-[linear-gradient(to_bottom,#F8F7F4_0%,rgba(248,247,244,0.97)_45%,rgba(248,247,244,0.85)_62%,rgba(248,247,244,0.4)_82%,rgba(248,247,244,0.08)_100%)] md:hidden"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-40 pt-12 sm:px-8 sm:pt-16 md:pb-48 md:pt-20 lg:pb-52 lg:pt-24">
          <div className="max-w-xl">
            <SectionLabel>{copy.eyebrow}</SectionLabel>

            <h1 className="mt-6 text-balance font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0B0B0C]">
              {copy.h1}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg">
              {copy.intro}
            </p>

            <p className="mt-4 max-w-md border-s-2 border-[#FF5C00] ps-4 text-sm leading-relaxed text-neutral-600">
              {copy.introSecondary}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#request-form"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF5C00] px-7 py-3.5 text-sm font-semibold tracking-tight text-white shadow-lg shadow-orange-500/25 transition-colors duration-200 hover:bg-[#E65200]"
              >
                <span>{copy.cta}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                />
              </Link>

              <a
                href="#how"
                className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-semibold tracking-tight text-[#0B0B0C] transition-colors duration-200 hover:border-[#0B0B0C]"
              >
                {copy.ctaSecondary}
              </a>
            </div>

            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-600">
              {isAr
                ? 'مجانية للشركات · تتعاقد مع المزود مباشرة'
                : 'Free for companies · You contract the provider directly'}
            </p>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE — floating card */}
      <section className="relative z-20 mx-auto -mt-20 max-w-5xl px-5 sm:-mt-28 sm:px-8">
        <div className="rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.3)] sm:p-10">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
              {isAr ? 'لماذا تختار PontLook؟' : 'Why Choose PontLook?'}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200">
            {copy.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Target;
              return (
                <div key={pillar.title} className="px-4 text-center">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF1E8] text-[#FF5C00]">
                    <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-sm font-semibold text-[#0B0B0C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TWO JOURNEYS */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>{isAr ? 'اختر مسارك' : 'Choose your side'}</SectionLabel>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.03em] text-[#0B0B0C] sm:text-4xl">
            {copy.journeys.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {copy.journeys.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {journeyCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8"
              >
                {/* Mobile image band */}
                <div className="relative -mx-7 -mt-7 mb-6 h-48 overflow-hidden sm:-mx-8 sm:-mt-8 md:hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    quality={95}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="absolute inset-y-0 end-0 hidden w-1/2 md:block"
                  style={imageMask}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    quality={95}
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="relative max-w-full md:max-w-[62%]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1E8] text-[#FF5C00]">
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                    {card.label}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-[#0B0B0C] sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">{card.desc}</p>

                  <Link
                    href={card.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C00] transition-colors hover:text-[#E65200]"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how" className="scroll-mt-24 border-y border-neutral-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>{isAr ? 'الخطوات' : 'The process'}</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.03em] text-[#0B0B0C] sm:text-4xl">
              {copy.after.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {copy.after.intro}
            </p>
          </div>

          <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            <div
              className="absolute left-[16%] right-[16%] top-5 hidden h-px bg-neutral-200 md:block"
              aria-hidden="true"
            />
            {copy.after.steps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                <span className="relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B0C] font-heading text-sm font-bold text-white ring-8 ring-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-[#0B0B0C]">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-neutral-600">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. WHY COMPANIES USE PONTLOOK */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm sm:p-10">
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-10">
            <h2 className="text-balance font-heading text-3xl font-bold tracking-[-0.03em] text-[#0B0B0C] sm:text-4xl">
              {copy.receive.title}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              {copy.receive.intro}
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {copy.receive.items.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl bg-[#F4F3EF] p-6 transition-colors duration-300 hover:bg-[#EFEDE7]"
              >
                <span className="text-xs font-bold text-[#FF5C00]">0{index + 1}</span>
                <h3 className="mt-2 font-heading text-lg font-bold tracking-tight text-[#0B0B0C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
              </article>
            ))}
          </div>

          <p className="mt-8 border-t border-neutral-200 pt-6 text-xs leading-relaxed text-neutral-500">
            {copy.receive.note}
          </p>
        </div>
      </section>

      {/* 6. REQUEST FORM */}
      <section
        id="request-form"
        className="scroll-mt-28 border-y border-neutral-200 bg-[#F8FAFC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <SectionLabel>{isAr ? 'طلب التدريب' : 'Request training'}</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.03em] text-[#0B0B0C] sm:text-4xl">
              {isAr ? 'أخبرنا باحتياج منشأتك التدريبي' : 'Tell us what your organisation needs'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {isAr
                ? 'شارك التفاصيل مرة واحدة، وسيتولى فريقنا تشخيص الاحتياج والتحقق من الاعتمادات وترتيب التقديمات المناسبة.'
                : 'Share the details once, and our team will diagnose the requirement, verify accreditations, and arrange suitable introductions.'}
            </p>
          </div>
          <CorporateTrainingForm lang={lang} />
        </div>
      </section>

      {/* 7. GCC BANNER */}
      <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B0B0C] text-white">
          <Image
            src="/images/find-training/gcc-globe-hq.webp"
            alt=""
            fill
            quality={95}
            sizes="(min-width: 768px) 80vw, 100vw"
            className="object-cover object-center opacity-100 rtl:-scale-x-100"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C]/65 via-45% to-transparent rtl:bg-gradient-to-l"
            aria-hidden="true"
          />

          <div className="relative max-w-md p-8 sm:p-12">
            <SectionLabel>{isAr ? 'نطاق عملنا' : 'Our focus'}</SectionLabel>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {copy.gcc.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              {copy.gcc.body}
            </p>

            <Link
              href={`/${lang}/who-we-are`}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#FF5C00] px-5 py-2.5 text-sm font-semibold text-[#FF5C00] transition-colors duration-200 hover:bg-[#FF5C00] hover:text-white"
            >
              <span>{copy.gcc.cta}</span>
              <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FINAL ACTION */}
      <section className="border-t border-neutral-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionLabel>{isAr ? 'ابدأ الآن' : 'Start here'}</SectionLabel>
          <h2 className="mx-auto mt-4 max-w-[18em] text-balance font-heading text-3xl font-bold tracking-[-0.03em] text-[#0B0B0C] sm:text-4xl">
            {isAr ? 'أخبرنا بما تحتاجه منشأتك.' : 'Tell us what your organisation needs.'}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            {copy.freeNote}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="#request-form"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF5C00] px-7 py-3.5 text-sm font-semibold tracking-tight text-white shadow-lg shadow-orange-500/25 transition-colors duration-200 hover:bg-[#E65200] sm:w-auto"
            >
              <span>{copy.cta}</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </Link>

            <Link
              href={`/${lang}/faq`}
              className="inline-flex w-full items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold tracking-tight text-[#0B0B0C] transition-colors duration-200 hover:border-[#0B0B0C] sm:w-auto"
            >
              {copy.faqLink}
            </Link>
          </div>

          <Link
            href={`/${lang}/resources`}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5C00] transition-colors hover:text-[#E65200]"
          >
            <span>{copy.resourcesLink}</span>
            <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
