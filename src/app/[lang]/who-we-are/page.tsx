import type { Metadata } from 'next';
import { Locale, i18n } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import WhoRedesignHero from '@/components/who-we-are/redesign/Hero';
import WhoRedesignManifesto from '@/components/who-we-are/redesign/Manifesto';
import WhoRedesignIsIsNot from '@/components/who-we-are/redesign/IsIsNot';
import WhoRedesignProcess from '@/components/who-we-are/redesign/Process';
import WhoRedesignAudiences from '@/components/who-we-are/redesign/Audiences';
import RevealOnScroll from '@/components/who-we-are/redesign/RevealOnScroll';
import s from '@/components/who-we-are/redesign/WhoRedesign.module.css';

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
  const isAr = lang.startsWith('ar');

  return (
    <div data-who-page className={s.page}>
      <RevealOnScroll />

      {/* 01. HERO: content left, alignment visual right */}
      <WhoRedesignHero lang={lang} copy={copy.hero} isAr={isAr} />

      {/* Everything below the dark hero is light, so the navbar switches theme. */}
      <div data-nav-light="true" data-nav-theme="light">
        {/* 02. WHY PONTLOOK EXISTS */}
        <WhoRedesignManifesto copy={copy.why} />

        {/* 03. OUR ROLE AND BOUNDARIES */}
        <WhoRedesignIsIsNot copy={copy.role} lang={lang} isAr={isAr} />

        {/* 04. HOW WE WORK */}
        <WhoRedesignProcess copy={copy.process} isAr={isAr} />

        {/* 05. TWO AUDIENCES, CLEAR COMMITMENTS */}
        <WhoRedesignAudiences
          copy={copy.audiences}
          cta={copy.cta}
          lang={lang}
          isAr={isAr}
          marqueeText={copy.hero.h1Accent}
        />
      </div>
    </div>
  );
}