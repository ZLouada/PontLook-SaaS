import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import HomeSections from '@/components/home/HomeSections';
import { MarketFaq } from '@/components/home/MarketSections';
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

  const title = market.title;
  const description = market.description;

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
  const dict = await getDictionary(lang);
  const market = getMarketContent(lang);
  const trustBar = withMarketRegulators(dict.trustBar, market.proof.regulators);

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `https://pontlook.com/${lang}#webpage`,
    url: `https://pontlook.com/${lang}`,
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
    '@id': `https://pontlook.com/${lang}#faqpage`,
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero trustBar={trustBar} market={market.hero} />
      <HomeSections
        lang={lang}
        isAr={isAr}
        problem={dict.problem}
        solution={dict.solution}
        process={dict.process}
        verification={dict.verification}
        twoSided={dict.twoSided}
        market={market}
      />
      <div data-nav-light="true" data-nav-theme="light" className="bg-white">
        <MarketFaq content={market} lang={lang} />
      </div>
    </>
  );
}
