import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/shared/Reveal';
import TextReveal from '@/components/shared/TextReveal';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'الأسئلة الشائعة | PontLook وكالة مطابقة التدريب المؤسسي'
    : 'Frequently Asked Questions | PontLook Corporate Training Matchmaking';
  const description = isAr
    ? 'إجابات واضحة حول كيفية عمل PontLook، ولماذا المطابقة مجانية للشركات، وكيف يدفع المزودون فقط بعد إغلاق الصفقة، وكيف نراجع شركاء التدريب في الخليج.'
    : 'Clear answers about how PontLook works, why matching is free for companies, how providers pay only after closing a deal, and how we review GCC training partners.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'faq'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/faq`,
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

export default async function FAQPage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.faq;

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
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="bg-black pt-36 pb-20 relative overflow-hidden">
        <div className="container-site max-w-4xl relative z-10 text-center mx-auto">
          <Reveal>
            <span className="chip mx-auto">{copy.eyebrow}</span>
            <TextReveal
              as="h1"
              onScroll={false}
              text={copy.title}
              className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white"
            />
            <p className="mt-6 font-sans text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-slate-400 max-w-2xl mx-auto">
              {copy.intro}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-black py-24 border-t border-[#26282D]" id="faq">
        <div className="container-site max-w-3xl mx-auto">
          {copy.categories.map((category) => (
            <div key={category.title} className="mb-14 last:mb-0">
              <h2 className="mb-6 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {category.title}
              </h2>
              <div className="space-y-3.5">
                {category.items.map((item) => (
                  <details
                    key={item.q}
                    className="group relative border rounded-2xl transition-all duration-300 overflow-hidden bg-[#0F1013] border-[#26282D] hover:border-white/20 open:bg-[#131418] open:border-white/30"
                  >
                    <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-heading text-base sm:text-lg font-semibold tracking-tight leading-snug text-neutral-200 group-open:text-white">
                        {item.q}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-white/5 bg-white/[0.03] text-neutral-500 transition-transform duration-300 group-open:rotate-180 group-open:border-white/20 group-open:bg-white/[0.12] group-open:text-white"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </summary>
                    <div className="border-t border-white/[0.04] px-5 pb-6 pt-4 sm:px-6 font-sans text-sm sm:text-base font-normal leading-relaxed text-neutral-300">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <Reveal delay={0.2}>
            <div className="mt-16 bg-[#0F1013] border border-[#26282D] p-5 xs:p-7 sm:p-10 rounded-2xl text-center shadow-sm">
              <TextReveal
                as="h2"
                text={copy.stillTitle}
                className="mb-4 font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white text-center"
              />
              <p className="mb-8 max-w-2xl mx-auto font-sans text-base sm:text-lg font-normal leading-relaxed text-slate-400">
                {copy.stillBody}
              </p>
              <Link
                href={`/${lang}/contact`}
                className="btn-primary w-full sm:w-auto inline-flex items-center justify-center font-sans text-sm font-semibold tracking-tight"
              >
                {copy.contactCta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
