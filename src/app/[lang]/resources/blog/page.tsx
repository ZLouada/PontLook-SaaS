import type { Metadata } from 'next';
import Link from 'next/link';
import BlogLibrary from './BlogLibrary';
import styles from './Blog.module.css';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import { ArrowRight, BookOpen, Download, Headphones, HelpCircle, Layers } from '@/components/icons';
import { getArticles, type AdaptedArticle } from '@/lib/payload/resources';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/blog', lang);

  const alternates = constructAlternates(lang, 'resources/blog');
  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates,
    robots: getPageRobots('resources/blog'),
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: alternates.canonical,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-main.png',
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/blog', lang);

  let articles: AdaptedArticle[] = [];
  try {
    articles = await getArticles(lang);
  } catch (err) {
    console.error('[BlogPage] Failed to fetch articles:', err);
  }

  const providerGuide = isAr
    ? [
        {
          title: 'وضّح الاحتياج التدريبي',
          desc: 'حدد الفئة المستهدفة والنتائج المطلوبة وأسلوب التنفيذ والقيود قبل طلب العروض.',
        },
        {
          title: 'راجع المؤهلات ذات الصلة وقدرة التنفيذ',
          desc: 'تحقق من التسجيل والسياق التنظيمي ذي الصلة وخبرة المدربين والقدرة على تقديم البرنامج للمجموعة المطلوبة.',
        },
        {
          title: 'قارن العروض وفق الموجز نفسه',
          desc: 'قيّم النطاق والمدرب والمواد وأسلوب التقييم والتكلفة الإجمالية بناءً على المتطلبات ذاتها.',
        },
      ]
    : [
        {
          title: 'Clarify the training need',
          desc: 'Define the audience, intended outcomes, delivery format and constraints before requesting proposals.',
        },
        {
          title: 'Review relevant credentials and delivery capacity',
          desc: 'Check registration, relevant regulatory context, trainer experience and ability to deliver to your cohort.',
        },
        {
          title: 'Compare proposals against the same brief',
          desc: 'Assess scope, facilitator, materials, evaluation approach and total cost using the same requirements.',
        },
      ];

  const workforceTopics = isAr
    ? [
        {
          title: 'تحليل الاحتياجات التدريبية',
          desc: 'كيف تحدد الفجوة بين المهارات الحالية والمطلوبة قبل تصميم البرنامج.',
        },
        {
          title: 'تخطيط القوى العاملة',
          desc: 'ربط أهداف العمل باحتياجات المهارات والتدريب على المدى القريب والمتوسط.',
        },
        {
          title: 'قياس نتائج التدريب',
          desc: 'أفكار عملية لتقييم التعلم ومتابعة تطبيقه في بيئة العمل.',
        },
      ]
    : [
        {
          title: 'Training needs analysis',
          desc: 'How to define the gap between current and required skills before designing a programme.',
        },
        {
          title: 'Workforce planning',
          desc: 'Connecting business goals with near- and medium-term skills and training needs.',
        },
        {
          title: 'Measuring training outcomes',
          desc: 'Practical ideas for evaluating learning and following up on application at work.',
        },
      ];

  const relatedServices = isAr
    ? [
        {
          title: 'اعثر على مزودي التدريب',
          href: `/${lang}/find-training`,
          icon: BookOpen,
        },
        {
          title: 'لمزودي التدريب',
          href: `/${lang}/for-providers`,
          icon: Layers,
        },
        {
          title: 'النماذج والتحميلات',
          href: `/${lang}/resources/downloads`,
          icon: Download,
        },
        { title: 'الأسئلة الشائعة', href: `/${lang}/faq`, icon: HelpCircle },
      ]
    : [
        {
          title: 'Find training providers',
          href: `/${lang}/find-training`,
          icon: BookOpen,
        },
        {
          title: 'For training providers',
          href: `/${lang}/for-providers`,
          icon: Layers,
        },
        {
          title: 'Templates and downloads',
          href: `/${lang}/resources/downloads`,
          icon: Download,
        },
        {
          title: 'Frequently asked questions',
          href: `/${lang}/faq`,
          icon: HelpCircle,
        },
      ];

  const guides = [
    {
      name: seo.h2[1],
      points: providerGuide,
      links: [
        {
          href: `/${lang}/find-training`,
          text: isAr ? 'اعثر على مزودي التدريب' : 'Find training providers',
        },
      ],
    },
    {
      name: seo.h2[2],
      points: workforceTopics,
      links: [
        {
          href: `/${lang}/resources/downloads`,
          text: isAr ? 'تصفح النماذج' : 'Browse templates',
        },
        {
          href: `/${lang}/resources/podcasts`,
          text: isAr ? 'استمع إلى البودكاست' : 'Browse podcasts',
        },
      ],
    },
  ];

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      dir={isAr ? 'rtl' : 'ltr'}
      className={styles.page}
    >
      <div className={styles.wrap}>
        <BlogLibrary
          lang={lang}
          isAr={isAr}
          posts={articles.map(({ slug, title, category, date, readTime, excerpt, author }) => ({
            slug,
            title,
            category,
            date,
            readTime,
            excerpt,
            author: author.name,
          }))}
        />
        <div className={styles.guides}>
          {guides.map(({ name, points, links }) => (
            <section key={name}>
              <h2>{name}</h2>
              {points.map((point, index) => (
                <details key={point.title}>
                  <summary>
                    <span aria-hidden>0{index + 1}</span>
                    {point.title}
                  </summary>
                  <p>{point.desc}</p>
                </details>
              ))}
              <div>
                {links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.text} <ArrowRight size={16} aria-hidden />
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className={styles.related}>
          <h2>{seo.h2[3]}</h2>
          {relatedServices.map(({ href, title, icon: Icon }) => (
            <Link key={href} href={href}>
              <Icon size={20} aria-hidden />
              {title}
              <ArrowRight size={18} aria-hidden />
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
