import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, providerIcons } from '@/lib/seo/metadata';
import { buildProviderNetworkSchema } from '@/lib/seo/schema';
import ProvidersHero from '@/components/providers/ProvidersHero';
import ProvidersDna from '@/components/providers/ProvidersDna';
import ProvidersModel from '@/components/providers/ProvidersModel';
import RevealObserver from '@/components/who-we-are/RevealObserver';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const seo = getSeoCopy('for-providers', lang);
  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'for-providers');
  return {
    title: {
      absolute: title,
    },
    description,
    icons: providerIcons,
    alternates,
    robots: getPageRobots('for-providers'),
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-providers.png',
          secureUrl: 'https://pontlook.com/images/brand/og-providers.png',
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://pontlook.com/images/brand/og-providers.png'],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function ForProvidersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('for-providers', lang);

  const providerSchema = buildProviderNetworkSchema({
    lang: isAr ? 'ar' : 'en',
    canonicalUrl: constructAlternates(lang, 'for-providers').canonical,
  });

  return (
    <div className="providers-page min-h-screen touch-pan-y bg-black font-sans text-[#A8A8B3] selection:bg-[#FF6A1A] selection:text-white">
      {/* Search Engine & Rich Snippets Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(providerSchema) }}
      />

      <RevealObserver rootSelector=".providers-page" />

      {/* 1. LIGHT HERO */}
      <ProvidersHero isAr={isAr} lang={lang} />

      {/* 2. DNA INTRO + PINNED HELIX */}
      <ProvidersDna isAr={isAr} />

      {/* 3. THE MODEL IN PLAIN TERMS */}
      <ProvidersModel isAr={isAr} />

      {/* 3b. WHO SHOULD APPLY */}
      <section id="who-should-apply" className="pb-[40px] pt-[20px]">
        <div className="mx-auto w-full max-w-[1120px] px-6">
          <div className="rv">
            <h2 className="max-w-[14em] font-heading text-[clamp(30px,4vw,50px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {seo.h2[2]}
            </h2>
          </div>
          <div className="rv mt-8 grid gap-5 md:grid-cols-3">
            {(isAr
              ? [
                  {
                    title: 'مؤسسات تدريب مؤسسي',
                    desc: 'مزودو تدريب لديهم برامج ومدربون قادرون على تنفيذها للشركات.',
                  },
                  {
                    title: 'تخصص وخبرة واضحة',
                    desc: 'خبرة في مجال أو أكثر من مجالات التدريب المؤسسي التي تطلبها الشركات.',
                  },
                  {
                    title: 'قدرة على التنفيذ في الخليج',
                    desc: 'إمكانية تقديم البرامج حضورياً أو افتراضياً أو بأسلوب مدمج حسب متطلبات الشركة.',
                  },
                ]
              : [
                  {
                    title: 'Corporate training organisations',
                    desc: 'Providers with training programmes and trainers able to deliver them to companies.',
                  },
                  {
                    title: 'Clear focus and expertise',
                    desc: 'Recognised capability in one or more corporate training areas companies request.',
                  },
                  {
                    title: 'Delivery capacity in the GCC',
                    desc: 'Ability to deliver in person, virtually or in a blended format to suit company requirements.',
                  },
                ]
            ).map((item, index) => (
              <div key={item.title} className="rounded-3xl border border-white/[0.12] p-6">
                <span className="font-heading text-sm font-medium text-[#FF6A1A]">0{index + 1}</span>
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#A8A8B3]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROVIDER APPLICATION CTA */}
      <section
        id="provider-application-form"
        className="border-t border-white/[0.12] pb-[70px] pt-[110px] text-center"
      >
        <div className="rv mx-auto w-full max-w-[1120px] px-6">
          <p className="mb-[22px] text-sm font-medium text-[#FF6A1A]">
            {isAr ? 'الخطوة التالية' : 'The next step'}
          </p>
          <h2 className="mx-auto mb-4 max-w-[13em] font-heading text-[clamp(32px,4.6vw,56px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {seo.h2[3]}
          </h2>
          <p className="mx-auto mb-[30px] max-w-[34em] text-base leading-[1.7]">
            {isAr
              ? 'شاركنا مجالات تدريب مؤسستك وقدرتها على التنفيذ. نراجع الطلبات لمدى ملاءمتها للاحتياجات التدريبية التي ندعمها.'
              : 'Share your organisation’s training focus and delivery capabilities. We review applications for relevance to the training needs we support.'}
          </p>
          <Link
            href={`/${lang}/for-providers/apply`}
            className="inline-flex items-center justify-center rounded-full border border-white bg-white px-7 py-[15px] text-[15px] font-semibold text-black transition-colors hover:bg-[#D8D8DC]"
          >
            {isAr ? 'قدّم كمزود تدريب' : 'Apply as a provider'}
          </Link>
        </div>
      </section>
    </div>
  );
}
