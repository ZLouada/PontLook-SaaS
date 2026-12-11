import type { Metadata } from 'next';
import { Locale, i18n } from '@/i18n/config';
import { getDictionary } from '@/i18n';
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
  const dictionary = await getDictionary(lang);
  const copy = dictionary.pages.whoWeAre;
  const isAr = lang.startsWith('ar');

  const title = copy.meta.title;
  const description = copy.meta.description;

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
  const dictionary = await getDictionary(lang);
  const copy = dictionary.pages.whoWeAre;

  return (
    <div className="who-we-are-page min-h-screen touch-pan-y bg-white font-sans text-[#0A0A0B] selection:bg-[#FF6A1A] selection:text-white">
      <RevealObserver rootSelector=".who-we-are-page" />

      {/* 01. HERO */}
      <WhoWeAreHero lang={lang} copy={copy.hero} />

      {/* 02. WHY PONTLOOK EXISTS */}
      <WhoWeAreAbout lang={lang} copy={copy} />

      {/* 03. OUR ROLE AND BOUNDARIES */}
      <WhoWeAreAudiences lang={lang} copy={copy} />

      {/* 04. HOW WE WORK */}
      <WhoWeAreProcess lang={lang} copy={copy} />

      {/* 05. TWO AUDIENCES, CLEAR COMMITMENTS */}
      <WhoWeAreModel lang={lang} copy={copy} />

      {/* 06. STANDARDS AND NEXT STEPS */}
      <WhoWeAreCta lang={lang} copy={copy} />
    </div>
  );
}
