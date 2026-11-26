import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import HeroBentoDeck from '@/components/home/HeroBentoDeck';
import ProcessBentoGrid from '@/components/home/ProcessBentoGrid';
import FeatureBentoAccordion from '@/components/home/FeatureBentoAccordion';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getDictionary } from '@/i18n';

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
    ? 'PontLook | منصة التوفيق بين مزودي التدريب والشركات'
    : 'PontLook | Corporate Training Matchmaking Platform';

  const description = isAr
    ? 'اربط شركتك بأفضل مزودي التدريب المعتمدين في السعودية والإمارات. ربط مباشر وسهل مع المشترين المؤسسيين بنموذج الدفع مقابل الصفقات المغلقة فقط.'
    : 'PontLook links GCC companies with accredited training providers across Saudi Arabia and the UAE, and connects providers directly to verified corporate buyers on a pay-per-closed-deal model.';

  return {
    title,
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
          alt: 'PontLook Corporate Training Matchmaking Platform',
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
      <Hero />
      <div
        data-nav-dark="true"
        className="bg-black text-white selection:bg-[#FF5500] selection:text-white font-sans"
      >
        <HeroBentoDeck isAr={isAr} lang={lang} dict={dict} />
        <ProcessBentoGrid isAr={isAr} dict={dict} />
        <FeatureBentoAccordion isAr={isAr} dict={dict} />
      </div>
    </>
  );
}
