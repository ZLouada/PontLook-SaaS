import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import HomeSections from '@/components/home/HomeSections';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'مزودو التدريب المؤسسي والمطابقة في الخليج | PontLook'
    : 'Corporate Training Providers & Matchmaking in the GCC | PontLook';

  const description = isAr
    ? 'تواصل مع مزودي تدريب مؤسسي موثوقين في دول الخليج. تساعد PontLook الشركات على إيجاد شركاء تدريب مناسبين مجاناً وتساعد المزودين على الوصول إلى شركات تبحث فعلاً عن التدريب.'
    : 'Connect with verified corporate training providers across the GCC. PontLook helps companies find suitable training partners free of charge and helps providers reach companies actively seeking training.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, ''),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}`,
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
          alt: 'PontLook Corporate Training Matchmaking',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://pontlook.com/images/brand/og-main.png'],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);

  return (
    <>
      <Hero trustBar={dict.trustBar} />
      <HomeSections
        lang={lang}
        isAr={isAr}
        problem={dict.problem}
        solution={dict.solution}
        process={dict.process}
        verification={dict.verification}
        twoSided={dict.twoSided}
        finalResourcesCta={dict.finalResourcesCta}
      />
    </>
  );
}
