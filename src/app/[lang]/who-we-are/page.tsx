import type { Metadata } from 'next';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import RevealObserver from '@/components/who-we-are/RevealObserver';
import WhoWeAreHero from '@/components/who-we-are/WhoWeAreHero';
import {
  WhoWeAreAbout,
  WhoWeAreAudiences,
  WhoWeAreProcess,
  WhoWeAreModel,
  WhoWeAreCta,
} from '@/components/who-we-are/WhoWeAreSections';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'من نحن | PontLook وكالة مطابقة التدريب المؤسسي'
    : 'Who We Are | PontLook Corporate Training Matchmaking Agency';
  const description = isAr
    ? 'PontLook وكالة متخصصة في مطابقة التدريب المؤسسي. نربط الشركات التي تحتاج إلى تدريب بمزودين قادرين على تقديمه. الخدمة مجانية للشركات، ويدفع المزودون فقط بعد إغلاق الصفقة.'
    : 'PontLook is a corporate training matchmaking agency. We connect companies that need training with providers able to deliver it. Free for companies; providers pay only after a deal is closed.';

  return {
    title: { absolute: title },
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

  return (
    <div className="who-we-are-page min-h-screen touch-pan-y bg-white font-sans text-[#0A0A0B] selection:bg-[#FF6A1A] selection:text-white">
      <RevealObserver rootSelector=".who-we-are-page" />

      {/* 01. HERO */}
      <WhoWeAreHero isAr={isArabicLocale(lang)} lang={lang} />

      {/* 02. WHAT IS PONTLOOK */}
      <WhoWeAreAbout lang={lang} />

      {/* 03. WHAT WE DO */}
      <WhoWeAreAudiences lang={lang} />

      {/* 04. HOW IT WORKS */}
      <WhoWeAreProcess lang={lang} />

      {/* 05. MODEL + REGIONS */}
      <WhoWeAreModel lang={lang} />

      {/* 06. NEXT STEP */}
      <WhoWeAreCta lang={lang} />
    </div>
  );
}
