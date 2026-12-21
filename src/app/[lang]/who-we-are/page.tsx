import type { Metadata } from 'next';
import { Locale, i18n } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import WhoRedesignHero from '@/components/who-we-are/redesign/Hero';
import WhoRedesignManifesto from '@/components/who-we-are/redesign/Manifesto';
import WhoRedesignIsIsNot from '@/components/who-we-are/redesign/IsIsNot';
import WhoRedesignProcess from '@/components/who-we-are/redesign/Process';
import WhoRedesignAudiences from '@/components/who-we-are/redesign/Audiences';
import Fees from '@/components/who-we-are/redesign/Fees';
import RevealOnScroll from '@/components/who-we-are/redesign/RevealOnScroll';
import s from '@/components/who-we-are/redesign/WhoRedesign.module.css';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = lang.startsWith('ar');
  const seo = getSeoCopy('who-we-are', lang);

  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'who-we-are');
  return {
    title: { absolute: title },
    description,
    alternates,
    robots: getPageRobots('who-we-are'),
    openGraph: {
      title,
      description,
      url: alternates.canonical,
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

export default async function WhoWeArePage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const dictionary = await getDictionary(lang);
  const copy = dictionary.pages.whoWeAre;
  const isAr = lang.startsWith('ar');
  const seo = getSeoCopy('who-we-are', lang);

  return (
    <div data-who-page data-nav-theme="light" dir={isAr ? 'rtl' : 'ltr'} className={s.page}>
      <RevealOnScroll />
      <WhoRedesignHero lang={lang} copy={copy.hero} isAr={isAr} />
      <WhoRedesignManifesto copy={copy.why} isAr={isAr} />
      <WhoRedesignIsIsNot heading={seo.h2[0]} lang={lang} isAr={isAr} />
      <WhoRedesignProcess copy={copy.process} isAr={isAr} />
      <WhoRedesignAudiences copy={copy.audiences} heading={seo.h2[1]} lang={lang} isAr={isAr} />
      <Fees lang={lang} isAr={isAr} heading={seo.h2[3]} copy={copy.cta} />
    </div>
  );
}
