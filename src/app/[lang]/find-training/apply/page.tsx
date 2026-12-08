import type { Metadata } from 'next';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import FindTrainingRequestPage from '../request/page';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'طلب عروض تدريبية مخصصة للشركات | PontLook'
    : 'Request Corporate Training Proposals | PontLook';
  const description = isAr
    ? 'اطرح متطلبات تدريب فريقك، وستشخّص PontLook احتياجك وتقيّم مزودي تدريب مؤسسي موثوقين وترتّب تقديمات مركزة مجاناً للشركات. يستغرق النموذج نحو دقيقتين.'
    : 'Submit your corporate training requirement. PontLook diagnoses the need, evaluates vetted corporate training providers, and arranges curated introductions free for companies. The form takes about two minutes.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'find-training/apply'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/find-training/apply`,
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

export default FindTrainingRequestPage;
