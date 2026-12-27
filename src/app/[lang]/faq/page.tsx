import type { Metadata } from 'next';
import Link from 'next/link';
import s from './Faq.module.css';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const seo = getSeoCopy('faq', lang);
  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'faq');
  return {
    title: {
      absolute: title,
    },
    description,
    alternates,
    robots: getPageRobots('faq'),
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

export default async function FAQPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const dict = await getDictionary(lang);
  const copy = dict.pages.faq;
  const isAr = isArabicLocale(lang);
  const words = copy.title.split(' ');
  const accent = words.pop();
  const bubble =
    'M0 100C0 42 53 0 126 0S252 42 252 100 199 200 126 200H108L40 230 56 184Q0 155 0 100Z';

  // FAQPage JSON-LD is generated 1:1 from the visible, localized Q&A text below.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `https://pontlook.com/${lang}/faq#faqpage`,
    mainEntity: copy.categories.flatMap((category) =>
      category.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <header className={s.hero} data-nav-theme="dark">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>{copy.eyebrow}</p>
            <h1>
              {words.join(' ')} <em>{accent}</em>
            </h1>
          </div>
          <svg className={s.art} viewBox="0 0 390 300" aria-hidden="true">
            <g transform="translate(110 22) rotate(-10 126 100)">
              {Array.from({ length: 14 }, (_, i) => (
                <path
                  key={i}
                  d={bubble}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  transform={`translate(${-7 * (14 - i)} ${2 * (14 - i)})`}
                />
              ))}
              <path d={bubble} fill="currentColor" />
              <path
                d="M92 76C92 30 162 30 162 70C162 100 126 95 126 125"
                stroke="#10100f"
                strokeWidth="22"
                fill="none"
              />
              <circle cx="126" cy="151" r="13" fill="#10100f" />
            </g>
          </svg>
        </div>
      </header>
      <div className={s.body} data-nav-theme="light" id="faq">
        <div className={s.wrap}>
          <nav className={s.index} aria-labelledby="topics">
            <h2 id="topics" className={s.label}>
              {isAr ? 'تصفّح حسب الموضوع' : 'Browse by topic'}
            </h2>
            {copy.categories.map(({ title }, i) => (
              <a key={title} href={`#topic-${i + 1}`}>
                {title}
                <span aria-hidden="true">↓</span>
              </a>
            ))}
            <Link href={`/${lang}/contact`} className={s.contact}>
              {copy.contactCta}{' '}
              <span aria-hidden="true">{isAr ? '↖' : '↗'}</span>
            </Link>
          </nav>
          <div>
            {copy.categories.map(({ title, items }, i) => (
              <section key={title} className={s.group} id={`topic-${i + 1}`}>
                <h2>
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {title}
                </h2>
                {items.map(({ q, a }, j) => (
                  <details key={q} open={i === 0 && j === 0}>
                    <summary>
                      {q}
                      <span aria-hidden="true" />
                    </summary>
                    <p>{a}</p>
                  </details>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
