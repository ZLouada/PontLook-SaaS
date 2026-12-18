import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ResourceImage from '@/components/resources/ResourceImage';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';
import Reveal from '@/components/shared/Reveal';
import { ArrowRight, BookOpen, Download, Headphones, HelpCircle, Layers } from '@/components/icons';
import { getArticles } from '@/lib/payload/resources';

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

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('resources/blog', lang);

  let articles: any[] = [];
  try {
    articles = await getArticles(lang);
  } catch (err) {
    console.error('[BlogPage] Failed to fetch articles:', err);
  }

  const featuredPost = articles[0] || null;
  const regularPosts = articles.slice(1);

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
        { title: 'اعثر على مزودي التدريب', href: `/${lang}/find-training`, icon: BookOpen },
        { title: 'لمزودي التدريب', href: `/${lang}/for-providers`, icon: Layers },
        { title: 'النماذج والتحميلات', href: `/${lang}/resources/downloads`, icon: Download },
        { title: 'الأسئلة الشائعة', href: `/${lang}/faq`, icon: HelpCircle },
      ]
    : [
        { title: 'Find training providers', href: `/${lang}/find-training`, icon: BookOpen },
        { title: 'For training providers', href: `/${lang}/for-providers`, icon: Layers },
        { title: 'Templates and downloads', href: `/${lang}/resources/downloads`, icon: Download },
        { title: 'Frequently asked questions', href: `/${lang}/faq`, icon: HelpCircle },
      ];

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-white text-[#3B3B44] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1160px] px-4 pt-28 pb-16 sm:px-6">
        {/* Breadcrumb */}
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 overflow-x-auto whitespace-nowrap font-sans text-xs text-[#585865] sm:text-[13px]"
          >
            <Link href={`/${lang}`} className="transition-colors hover:text-[#0B0B10]">
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="text-[#ECE7E2]">/</span>
            <Link href={`/${lang}/resources`} className="transition-colors hover:text-[#0B0B10]">
              {isAr ? 'الموارد' : 'Resources'}
            </Link>
            <span className="text-[#ECE7E2]">/</span>
            <span className="font-medium text-[#0B0B10]">{isAr ? 'المدونة' : 'Blog'}</span>
          </nav>
        </Reveal>

        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <Reveal delay={0.05}>
            <span className="mb-5 inline-block rounded-full bg-[#FFF1E6] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#C93D07] sm:text-[13px]">
              {isAr ? 'مقالات التدريب والتطوير' : 'Corporate training & L&D articles'}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mb-5 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight text-[#0B0B10] sm:text-5xl lg:text-[3.8rem]">
              {seo.h1}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-sans text-base leading-relaxed text-[#3B3B44] sm:text-lg md:text-xl">
              {isAr
                ? 'مقالات عملية حول التدريب المؤسسي والتطوير المهني وتنمية القوى العاملة لفرق الموارد البشرية والأعمال.'
                : 'Practical articles on corporate training, L&D and workforce development for HR and business teams.'}
            </p>
          </Reveal>
        </div>

        {/* Latest articles */}
        <section className="mb-20" aria-labelledby="blog-latest">
          <h2
            id="blog-latest"
            className="mb-8 border-b border-[#ECE7E2] pb-4 font-heading text-2xl font-bold tracking-tight text-[#0B0B10] sm:text-3xl"
          >
            {seo.h2[0]}
          </h2>

          {featuredPost && (
            <Reveal delay={0.2}>
              <div className="mb-12 rounded-[32px] border-2 border-[#0B0B10] bg-gradient-to-br from-[#FFF8F1] via-[#FFF1E6] to-[#FFE3CD]/40 p-6 shadow-[6px_6px_0px_#FF5A1F] sm:p-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="rounded-full border border-[#ECE7E2] bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C93D07]">
                        {isAr ? 'المقال الأبرز' : 'FEATURED'}
                      </span>
                      {featuredPost.category && (
                        <span className="rounded-full bg-[#0B0B10] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                          {featuredPost.category}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-4 font-heading text-2xl font-extrabold leading-[1.12] tracking-tight text-[#0B0B10] sm:text-3xl md:text-4xl">
                      <Link
                        href={`/${lang}/resources/blog/${featuredPost.slug}`}
                        className="transition-colors hover:text-[#C93D07]"
                      >
                        {featuredPost.title}
                      </Link>
                    </h3>

                    {featuredPost.excerpt && (
                      <p className="mb-6 line-clamp-3 font-sans text-sm leading-relaxed text-[#3B3B44] sm:text-base">
                        {featuredPost.excerpt}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0B0B10]/10 pt-4">
                      <div className="flex items-center gap-3 font-sans text-xs text-[#585865] sm:text-[13px]">
                        <span className="font-semibold text-[#0B0B10]">
                          {featuredPost.author?.name || 'PontLook Research'}
                        </span>
                        {featuredPost.date && <span>·</span>}
                        {featuredPost.date && <span>{featuredPost.date}</span>}
                        {featuredPost.readTime && <span>·</span>}
                        {featuredPost.readTime && <span>{featuredPost.readTime}</span>}
                      </div>

                      <Link
                        href={`/${lang}/resources/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0B0B10] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-black sm:text-sm"
                      >
                        <span>{isAr ? 'اقرأ المقال' : 'Read article'}</span>
                        <ArrowRight size={14} className="rtl:-scale-x-100" />
                      </Link>
                    </div>
                  </div>

                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border-2 border-[#0B0B10] bg-white shadow-sm">
                    {featuredPost.image ? (
                      <ResourceImage
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#FFF8F1] via-[#FFE3CD] to-[#FFC397] p-8 text-center">
                        <Image
                          src="/images/brand/pontlook-logo-black.png"
                          alt="PontLook"
                          width={400}
                          height={100}
                          className="h-auto w-3/4 max-w-[260px]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {regularPosts.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {regularPosts.map((post, idx) => (
                <Reveal key={post.id} delay={0.06 * (idx + 1)}>
                  <article className="group flex h-full flex-col justify-between rounded-[24px] border border-[#ECE7E2] bg-white p-6 shadow-2xs transition-all duration-200 hover:border-[#0B0B10] hover:shadow-[6px_6px_0px_#FF5A1F] sm:p-7">
                    <div>
                      <div className="mb-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#FFF1E6] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C93D07] sm:text-[11px]">
                          {post.category || (isAr ? 'مقال' : 'Article')}
                        </span>
                        {post.readTime && (
                          <span className="font-mono text-[11px] text-[#585865]">{post.readTime}</span>
                        )}
                      </div>

                      <h3 className="mb-3 font-heading text-lg font-bold leading-[1.28] tracking-tight text-[#0B0B10] transition-colors group-hover:text-[#C93D07] sm:text-xl">
                        <Link href={`/${lang}/resources/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      {post.excerpt && (
                        <p className="mb-6 line-clamp-3 font-sans text-xs leading-relaxed text-[#4F4F5B] sm:text-sm">
                          {post.excerpt}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-[#ECE7E2] pt-4 text-xs text-[#585865]">
                      <div className="flex items-center gap-2">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0B0B10] font-heading text-[10px] font-bold text-white">
                          {(post.author?.name || 'PL')[0]}
                        </div>
                        <span className="font-medium text-[#0B0B10]">
                          {post.author?.name || 'PontLook Research'}
                        </span>
                      </div>

                      <Link
                        href={`/${lang}/resources/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#FF5A1F] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                      >
                        <span>{isAr ? 'اقرأ' : 'Read'}</span>
                        <ArrowRight size={12} className="rtl:-scale-x-100" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {articles.length === 0 && (
            <Reveal>
              <div className="mx-auto max-w-xl rounded-[32px] border-2 border-[#0B0B10] bg-[#FFF8F1] p-12 text-center shadow-[6px_6px_0px_#FF5A1F] sm:p-16">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5A1F] text-white">
                  <BookOpen size={24} />
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold text-[#0B0B10]">
                  {isAr ? 'ستُنشر المقالات هنا' : 'Articles will be listed here'}
                </h3>
                <p className="mb-6 font-sans text-xs leading-relaxed text-[#3B3B44] sm:text-sm">
                  {isAr
                    ? 'نضيف المقالات والأدلة عند نشرها.'
                    : 'New articles and guides will appear here when published.'}
                </p>
                <Link
                  href={`/${lang}/resources`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B0B10] px-6 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-black"
                >
                  <span>{isAr ? 'العودة للموارد' : 'Back to Resources'}</span>
                  <ArrowRight size={13} className="rtl:-scale-x-100" />
                </Link>
              </div>
            </Reveal>
          )}
        </section>

        {/* Choosing a training provider */}
        <section className="mb-20" aria-labelledby="blog-choosing-provider">
          <h2
            id="blog-choosing-provider"
            className="mb-4 border-b border-[#ECE7E2] pb-4 font-heading text-2xl font-bold tracking-tight text-[#0B0B10] sm:text-3xl"
          >
            {seo.h2[1]}
          </h2>
          <p className="mb-8 max-w-3xl font-sans text-sm leading-relaxed text-[#3B3B44] sm:text-base">
            {isAr
              ? 'نقاط عملية تساعد فرق الموارد البشرية والأعمال على مقارنة مزودي التدريب واتخاذ قرار مبني على الاحتياج.'
              : 'Practical points to help HR and business teams compare training providers and make a decision grounded in the requirement.'}
          </p>
          <div className="mb-8 grid gap-6 md:grid-cols-3">
            {providerGuide.map((item, index) => (
              <div key={item.title} className="rounded-[24px] border border-[#ECE7E2] bg-white p-6">
                <span className="font-mono text-xs font-bold text-[#FF5A1F]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold tracking-tight text-[#0B0B10]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#4F4F5B]">{item.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href={`/${lang}/find-training`}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0B10] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF5A1F] hover:text-[#0B0B10]"
          >
            <span>{isAr ? 'اعثر على مزودي التدريب' : 'Find training providers'}</span>
            <ArrowRight size={15} className="rtl:-scale-x-100" />
          </Link>
        </section>

        {/* L&D and workforce development */}
        <section className="mb-20" aria-labelledby="blog-workforce-development">
          <h2
            id="blog-workforce-development"
            className="mb-4 border-b border-[#ECE7E2] pb-4 font-heading text-2xl font-bold tracking-tight text-[#0B0B10] sm:text-3xl"
          >
            {seo.h2[2]}
          </h2>
          <p className="mb-8 max-w-3xl font-sans text-sm leading-relaxed text-[#3B3B44] sm:text-base">
            {isAr
              ? 'موضوعات تتكرر في أسئلة فرق التعلم والتطوير حول تحديد الاحتياج وتنمية القوى العاملة وقياس أثر التدريب.'
              : 'Recurring topics for L&D teams working on needs analysis, workforce development and measuring training outcomes.'}
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {workforceTopics.map((topic) => (
              <div key={topic.title} className="rounded-[24px] border border-[#ECE7E2] bg-[#FFF8F1] p-6">
                <h3 className="font-heading text-lg font-bold tracking-tight text-[#0B0B10]">
                  {topic.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#4F4F5B]">{topic.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/${lang}/resources/downloads`}
              className="inline-flex items-center gap-2 rounded-full border border-[#ECE7E2] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0B10] transition-colors hover:border-[#0B0B10]"
            >
              <Download size={15} aria-hidden="true" />
              {isAr ? 'تصفح النماذج' : 'Browse templates'}
            </Link>
            <Link
              href={`/${lang}/resources/podcasts`}
              className="inline-flex items-center gap-2 rounded-full border border-[#ECE7E2] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0B10] transition-colors hover:border-[#0B0B10]"
            >
              <Headphones size={15} aria-hidden="true" />
              {isAr ? 'استمع إلى البودكاست' : 'Browse podcasts'}
            </Link>
          </div>
        </section>

        {/* Related services */}
        <section aria-labelledby="blog-related-services">
          <h2
            id="blog-related-services"
            className="mb-6 border-b border-[#ECE7E2] pb-4 font-heading text-2xl font-bold tracking-tight text-[#0B0B10] sm:text-3xl"
          >
            {seo.h2[3]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[#ECE7E2] bg-white p-5 font-sans text-sm font-semibold text-[#0B0B10] transition-all hover:border-[#0B0B10] hover:text-[#C93D07]"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={17} className="text-[#FF5A1F]" aria-hidden="true" />
                    {service.title}
                  </span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
