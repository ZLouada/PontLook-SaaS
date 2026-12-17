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
import RevealOnScroll from '@/components/who-we-are/redesign/RevealOnScroll';
import s from '@/components/who-we-are/redesign/WhoRedesign.module.css';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = lang.startsWith('ar');
  const seo = getSeoCopy('who-we-are', lang);

  const title = seo.title;
  const description = seo.description;

  return {
    title: { absolute: title },
    description,
    alternates: constructAlternates(lang, 'who-we-are'),
    robots: getPageRobots('who-we-are'),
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
  const seo = getSeoCopy('who-we-are', lang);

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

        {/* 04. TWO AUDIENCES, CLEAR COMMITMENTS */}
        <WhoRedesignAudiences
          copy={copy.audiences}
          cta={copy.cta}
          lang={lang}
          isAr={isAr}
          marqueeText={copy.hero.h1Accent}
        />

        {/* 05. HOW WE WORK */}
        <WhoRedesignProcess copy={copy.process} isAr={isAr} />

        {/* 06. HOW PONTLOOK IS PAID */}
        <section className="px-5 pb-20 pt-6 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm sm:p-12">
            <h2 className="text-balance font-heading text-3xl font-bold tracking-[-0.03em] text-[#0B0B0C] sm:text-4xl">
              {seo.h2[3]}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
              {isAr
                ? 'خدمة المطابقة مجانية للشركات. تتعاقد الشركة مع مزود التدريب المختار وتدفع له مباشرة. يدفع مزودو التدريب PontLook فقط بعد إغلاق صفقة مع شركة تم التقديم إليها.'
                : 'The matching service is free for companies. Your organisation contracts with and pays the selected training provider directly. Training providers pay PontLook only after a deal with an introduced company is closed.'}
            </p>
            <div className="mx-auto mt-8 grid max-w-3xl gap-4 text-start sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F8F7F4] p-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF5C00]">
                  {isAr ? 'الشركات' : 'Companies'}
                </span>
                <h3 className="mt-2 font-heading text-lg font-semibold tracking-tight text-[#0B0B0C]">
                  {isAr ? 'مجاناً' : 'Free to use'}
                </h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-600">
                  {isAr
                    ? 'لا توجد رسوم على الشركة مقابل التشخيص والبحث والتقييم والمطابقة.'
                    : 'No fee to your organisation for diagnosis, search, evaluation or matching.'}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F7F4] p-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF5C00]">
                  {isAr ? 'المزودون' : 'Providers'}
                </span>
                <h3 className="mt-2 font-heading text-lg font-semibold tracking-tight text-[#0B0B0C]">
                  {isAr ? 'الرسوم بعد إغلاق الصفقة' : 'Fee after a closed deal'}
                </h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-neutral-600">
                  {isAr
                    ? 'لا رسوم مسبقة ولا اشتراك شهري. تُستحق رسوم PontLook فقط بعد إغلاق صفقة.'
                    : 'No upfront fees and no monthly retainer. PontLook’s fee applies only after a deal is closed.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}