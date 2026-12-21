import type { Metadata } from 'next';
import TrainingExperience from '@/components/find-training/TrainingExperience';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const seo = getSeoCopy('find-training', lang);
  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'find-training');
  return {
    title: {
      absolute: title,
    },
    description,
    alternates,
    robots: getPageRobots('find-training'),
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

export default async function FindTrainingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: locale } = await params;
  const lang = (locale as Locale) || 'en';
  const { pages } = await getDictionary(lang);
  return <TrainingExperience lang={lang} copy={pages.findTraining} seo={getSeoCopy('find-training', lang)} />;
}
