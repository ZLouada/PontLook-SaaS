import HomeIsland from '@/components/home/HomeIsland';
import { getNavbarResourcesCard } from '@/lib/payload/resources';
import type { Metadata } from 'next';
import RedesignHero from '@/components/home/redesign/Hero';
import RedesignTrust from '@/components/home/redesign/Trust';
import RedesignProblem from '@/components/home/redesign/Problem';
import RedesignSolution from '@/components/home/redesign/Solution';
import RedesignProcess from '@/components/home/redesign/Process';
import RedesignQuality from '@/components/home/redesign/Quality';
import RedesignAudiences from '@/components/home/redesign/Audiences';
import { MarketProof, MarketFaq } from '@/components/home/MarketSections';
import s from '@/components/home/redesign/HomeRedesign.module.css';
import { Locale, i18n, getHtmlLang, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { getMarketContent } from '@/i18n/markets';
import { constructAlternates } from '@/lib/seo';
import type { Dictionary, TrustBarAudienceCopy } from '@/i18n/dictionaries/en';

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

/**
 * Swap the regulator chips in the trust bar for the ones that apply to this
 * market, so Saudi pages do not advertise UAE regulators and vice versa.
 */
function withMarketRegulators(
  trustBar: Dictionary['trustBar'],
  regulators: string[]
): Dictionary['trustBar'] {
  const replaceChips = (audience: TrustBarAudienceCopy): TrustBarAudienceCopy => ({
    ...audience,
    panels: audience.panels.map((panel) =>
      panel.visual.type === 'chips'
        ? { ...panel, visual: { ...panel.visual, items: regulators } }
        : panel
    ),
  });

  return {
    buyer: replaceChips(trustBar.buyer),
    provider: replaceChips(trustBar.provider),
  } as Dictionary['trustBar'];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const market = getMarketContent(lang);

  const alternates = constructAlternates(lang);
  const title = market.title;
  const description = market.description;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: 'PontLook',
      locale: market.ogLocale,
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
  const [dict, resourcesCard] = await Promise.all([getDictionary(lang), getNavbarResourcesCard(lang)]);
  const market = getMarketContent(lang);
  const trustBar = withMarketRegulators(dict.trustBar, market.proof.regulators);

  const { canonical } = constructAlternates(lang);
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: market.title,
    description: market.description,
    inLanguage: getHtmlLang(lang),
    isPartOf: { '@id': 'https://pontlook.com/#website' },
    about: { '@id': 'https://pontlook.com/#organization' },
    areaServed: market.areaServed.map((name) => ({ '@type': 'Country', name })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical}#faqpage`,
    mainEntity: market.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div
      className={s.page}
      data-home-styles={JSON.stringify(s)}
      data-home-nav={JSON.stringify({ lang, nav: dict.nav, resourcesCard })}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HomeIsland name="Hero">
        <RedesignHero
          lang={lang}
          lead={market.hero.headlineLead}
          accent={market.hero.headlineAccent}
          subtitle={market.hero.subtitle}
          buyerCta={dict.hero.btn_buyer}
          providerCta={dict.hero.btn_provider}
        />
      </HomeIsland>
      {/* Everything below the dark hero is light, so the navbar switches theme. */}
      <div data-nav-light="true" data-nav-theme="light">
        <HomeIsland name="Trust">
          <RedesignTrust copy={trustBar} lang={lang} isAr={isAr} />
        </HomeIsland>
        <HomeIsland name="Problem">
          <RedesignProblem copy={dict.problem} lang={lang} />
        </HomeIsland>
        <HomeIsland name="Solution">
          <RedesignSolution copy={dict.solution} lang={lang} isAr={isAr} />
        </HomeIsland>
        <HomeIsland name="Process">
          <RedesignProcess copy={dict.process} isAr={isAr} />
        </HomeIsland>
        <HomeIsland name="Quality">
          <RedesignQuality copy={dict.verification} />
        </HomeIsland>
        <MarketProof content={market} />
        <RedesignAudiences twoSided={dict.twoSided} lang={lang} isAr={isAr} />
        <div className={`bg-white ${s.faq}`}>
          <MarketFaq content={market} lang={lang} />
        </div>
      </div>
    </div>
  );
}
