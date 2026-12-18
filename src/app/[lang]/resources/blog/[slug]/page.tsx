import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates, SITE_URL, buildBlogPostingSchema, buildBreadcrumbSchema } from '@/lib/seo';
import Reveal from '@/components/shared/Reveal';
import NewsletterSubscribeForm from '@/components/resources/NewsletterSubscribeForm';
import { ChevronRight, Mail } from '@/components/icons';
import { getArticleBySlug, getAllArticleSlugs, getArticles, getDownloads } from '@/lib/payload/resources';
import {
  RichText,
  extractHeadingsFromContent,
  extractSummaryFromContent,
} from '@/components/resources/RichText';
import { BlogHeroArch } from '@/components/resources/BlogHeroArch';
import { BlogTableOfContents } from '@/components/resources/BlogTableOfContents';
import { BlogShareButtons } from '@/components/resources/BlogShareButtons';
import { BlogPdfGate } from '@/components/resources/BlogPdfGate';
import { BlogMediaActionCard } from '@/components/resources/BlogMediaActionCard';
import { EndOfPostDownloadCard } from '@/components/resources/EndOfPostDownloadCard';
import { BlogAuthorBioCard } from '@/components/resources/BlogAuthorBioCard';
import { BlogKeepReading } from '@/components/resources/BlogKeepReading';
import { BlogArticleFaq } from '@/components/resources/BlogArticleFaq';
import { buildFAQSchema } from '@/lib/seo/schema';

export const revalidate = 60;
export const dynamicParams = true;

function safeDecode(val: string): string {
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const article = await getArticleBySlug(slug, lang);

  if (article) {
    const title = article.seo?.title || article.title;
    const description = article.seo?.description || article.excerpt;
    const ogTitle = article.seo?.ogTitle || title;
    const ogDescription = article.seo?.ogDescription || description;
    const imageUrl = article.seo?.ogImage || article.image || 'https://pontlook.com/images/brand/og-main.png';

    const cleanSlug = article.slug || slug;
    const defaultAlternates = constructAlternates(lang, `resources/blog/${cleanSlug}`);
    const canonical = article.seo?.canonicalUrl || (defaultAlternates?.canonical as string) || `${SITE_URL}/${lang}/resources/blog/${cleanSlug}`;

    return {
      title: {
        absolute: `${title} | PontLook`,
      },
      description,
      alternates: {
        canonical,
        languages: defaultAlternates?.languages,
      },
      robots: {
        index: !article.seo?.noIndex,
        follow: !article.seo?.noFollow,
      },
      openGraph: {
        title: ogTitle,
        description: ogDescription,
        url: canonical,
        siteName: 'PontLook',
        locale: isAr ? 'ar_SA' : 'en_US',
        type: 'article',
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: article.imageAlt || ogTitle,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: ogTitle,
        description: ogDescription,
        images: [imageUrl],
      },
    };
  }

  return {
    title: isAr ? 'المقال غير موجود | PontLook' : 'Article Not Found | PontLook',
  };
}

export async function generateStaticParams() {
  // Return empty array to allow reliable on-demand ISR rendering (dynamicParams = true, revalidate = 60).
  // This completely eliminates remote CI/Hostinger build failures caused by external DB pool exhaustion or timeouts.
  return [];
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: rawLang, slug } = await params;
  const lang = (rawLang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const article = await getArticleBySlug(slug, lang);

  if (!article) {
    notFound();
  }

  // Canonical redirect if requested slug differs from article's canonical slug (e.g. encoded spaces, uppercase, apostrophes)
  if (article.slug && slug !== article.slug && safeDecode(slug) !== article.slug) {
    redirect(`/${lang}/resources/blog/${article.slug}`);
  }

  const {
    title,
    category,
    categorySlug,
    date,
    readTime,
    excerpt,
    content,
    image: imageUrl,
    imageAlt,
    updatedAt,
    publishedAt,
    sidebarDownloads,
    endOfPostDownload,
  } = article;

  const headings = extractHeadingsFromContent(content);
  const articleSummary = excerpt?.trim() || extractSummaryFromContent(content);

  let allArticles: any[] = [];
  try {
    allArticles = await getArticles(lang);
  } catch (err) {
    console.error('[BlogPostDetailPage] Failed to fetch related articles:', err);
  }

  let targetDownload = endOfPostDownload;
  if (!targetDownload && !article.mediaAttachments?.downloadableAttachment) {
    try {
      const allDownloads = await getDownloads(lang);
      if (allDownloads && allDownloads.length > 0) {
        targetDownload =
          allDownloads.find((d) => d.categorySlug === categorySlug) || allDownloads[0];
      }
    } catch (err) {
      console.error('[BlogPostDetailPage] Failed to fetch fallback download:', err);
    }
  }

  const sidebarDownloadsToShow =
    sidebarDownloads?.length ? sidebarDownloads : targetDownload ? [targetDownload] : [];

  const hasDownload = Boolean(sidebarDownloadsToShow.length || article.mediaAttachments?.downloadableAttachment);
  const canonicalUrl = article.seo?.canonicalUrl || `${SITE_URL}/${lang}/resources/blog/${article.slug || slug}`;
  const absoluteImageUrl = imageUrl
    ? imageUrl.startsWith('http')
      ? imageUrl
      : `${SITE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`
    : null;

  const breadcrumbs = [
    { name: isAr ? 'الرئيسية' : 'Home', url: `${SITE_URL}/${lang}` },
    { name: isAr ? 'الموارد' : 'Resources', url: `${SITE_URL}/${lang}/resources` },
    { name: isAr ? 'المدونة' : 'Blog', url: `${SITE_URL}/${lang}/resources/blog` },
    ...(category ? [{ name: category, url: `${SITE_URL}/${lang}/resources?category=${encodeURIComponent(categorySlug || '')}` }] : []),
    { name: title, url: canonicalUrl },
  ];

  const faqItems = article.faq || [];

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema(breadcrumbs),
      buildBlogPostingSchema({
        url: canonicalUrl,
        headline: article.seo?.title || title,
        description: article.seo?.description || excerpt || undefined,
        image: absoluteImageUrl,
        datePublished: publishedAt || undefined,
        dateModified: updatedAt || publishedAt || undefined,
        authorName: article.author?.name || 'PontLook Research',
        lang,
      }),
      ...(faqItems.length > 0
        ? [buildFAQSchema(faqItems.map((item) => ({ q: item.question, a: item.answer })))]
        : []),
    ],
  };

  const jsonLdString = JSON.stringify(jsonLdGraph).replace(/</g, '\\u003c');

  const authorInitials = ((article.author?.name || 'PontLook Research')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()) || 'PL';

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-white text-[#3B3B44] transition-colors duration-200"
    >
      {/* Schema.org BlogPosting & BreadcrumbList JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />

      <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6">
        {/* Breadcrumb Navigation */}
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-[13px] text-[#585865] font-sans mb-6 overflow-x-auto whitespace-nowrap"
          >
            <Link href={`/${lang}`} className="hover:text-[#0B0B10] transition-colors">
              {isAr ? 'الرئيسية' : 'Home'}
            </Link>
            <span className="text-[#ECE7E2]">/</span>
            <Link href={`/${lang}/resources`} className="hover:text-[#0B0B10] transition-colors">
              {isAr ? 'الموارد' : 'Resources'}
            </Link>
            <span className="text-[#ECE7E2]">/</span>
            <Link href={`/${lang}/resources/blog`} className="hover:text-[#0B0B10] transition-colors">
              {isAr ? 'المدونة' : 'Blog'}
            </Link>
            {category && (
              <>
                <span className="text-[#ECE7E2]">/</span>
                <span className="text-[#0B0B10] font-medium">{category}</span>
              </>
            )}
          </nav>
        </Reveal>

        {/* Article title and byline */}
        <div>
          <Reveal delay={0.05}>
            {category && (
              <span className="mb-4 inline-block rounded-full bg-[#FFF1E6] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#C93D07] sm:text-[13px]">
                {category}
              </span>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mb-5 font-heading text-3xl font-extrabold leading-[1.04] tracking-tight text-[#0B0B10] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </Reveal>

          {excerpt && (
            <Reveal delay={0.15}>
              <p className="mb-6 max-w-4xl font-sans text-base leading-relaxed text-[#3B3B44] sm:text-lg md:text-xl">
                {excerpt}
              </p>
            </Reveal>
          )}

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B0B10] font-heading text-sm font-semibold text-white">
                  {authorInitials}
                </div>
                <div>
                  <b className="block font-heading text-sm leading-snug text-[#0B0B10] sm:text-[15px]">
                    {article.author?.name || 'PontLook Research'}
                  </b>
                  <small className="block text-xs text-[#585865] sm:text-[13px]">
                    {article.author?.role || (isAr ? 'فريق التحرير والبحوث' : 'Editorial & Intelligence Team')}
                  </small>
                </div>
              </div>

              <div className="flex items-center gap-3 border-s border-[#ECE7E2] ps-4 font-sans text-xs text-[#585865] sm:text-sm">
                {date && <span>{date}</span>}
                {date && readTime && <span>·</span>}
                {readTime && <span>{readTime}</span>}
              </div>
              <BlogShareButtons title={title} isAr={isAr} />
            </div>
          </Reveal>

          {imageUrl && (
            <Reveal delay={0.2}>
              <div className="mt-7">
                <BlogHeroArch imageUrl={imageUrl} imageAlt={imageAlt || title} />
              </div>
            </Reveal>
          )}
        </div>
      </div>

      {/* Equal side tracks keep the reading column centered even without a download. */}
      <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12" id="article-content">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(190px,1fr)_minmax(0,760px)_minmax(190px,1fr)] xl:gap-10">
          <aside className="sticky top-20 z-20 order-1 min-w-0 self-start lg:top-32">
            <BlogTableOfContents
              headings={headings}
              summary={articleSummary}
              isAr={isAr}
              readTime={readTime}
              className="rounded-xl border-[#E2E8F0] shadow-none"
            />
          </aside>

          {/* Center Column: Article Content */}
          <div className="order-2 min-w-0">
            {/* Executive Audio Briefing (if podcast audio attached) */}
            {article.mediaAttachments?.podcastAudio && (
              <Reveal delay={0.1}>
                <div className="mb-10">
                  <BlogMediaActionCard
                    mediaAttachments={article.mediaAttachments}
                    postTitle={title}
                    lang={lang}
                    slug={article.slug || slug}
                    category={article.category}
                  />
                </div>
              </Reveal>
            )}

            {/* RichText Article Body */}
            {content ? (
              <article className="prose-editorial">
                <BlogPdfGate articleSlug={article.slug || slug} lang={lang}>
                  <RichText data={content} isAr={isAr} />
                </BlogPdfGate>
              </article>
            ) : (
              <p className="font-sans text-[#3B3B44] text-base leading-relaxed">
                {isAr
                  ? 'محتوى المقال قيد التحديث والتوثيق من قبل فريق أبحاث PontLook.'
                  : 'Article content is being documented by the PontLook research team.'}
              </p>
            )}

            <BlogArticleFaq items={faqItems} isAr={isAr} />

            {/* Author Bio Box */}
            <Reveal delay={0.2}>
              <BlogAuthorBioCard
                author={article.author}
                isAr={isAr}
              />
            </Reveal>

            {/* End Nav (.endnav) */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-[#ECE7E2] text-sm">
              <Link
                href={`/${lang}/resources`}
                className="text-[#585865] hover:text-[#0B0B10] font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <span>‹</span>
                <span>{isAr ? 'العودة لمركز المعرفة والموارد' : 'Back to Resources & Knowledge Hub'}</span>
              </Link>

              <Link
                href={`/${lang}/find-training/request`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B0B10] hover:bg-black text-white text-xs sm:text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 shadow-sm"
              >
                <span>{isAr ? 'اطلب مطابقة تدريبية' : 'Request a training match'}</span>
              </Link>
            </div>
          </div>

          <aside className="order-3 mx-auto w-full min-w-0 max-w-[420px] space-y-6 lg:sticky lg:top-32 lg:mx-0 lg:max-w-none">
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 xl:p-5">
              <Mail size={20} className="mb-3 text-[#E94D0B]" aria-hidden="true" />
              <h2 className="font-heading text-base font-bold leading-tight text-[#0B0B10]">
                {isAr ? 'نشرة بونت لوك' : 'PontLook newsletter'}
              </h2>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-[#585865]">
                {isAr
                  ? 'تلقَّ أحدث المقالات وأدلة التدريب في بريدك الإلكتروني.'
                  : 'Get new articles and practical training guides in your inbox.'}
              </p>
              <NewsletterSubscribeForm
                compact
                locale={lang}
                isAr={isAr}
                sourcePage={`/${lang}/resources/blog/${article.slug || slug}`}
              />
              <p className="mt-3 text-center text-xs text-neutral-600">
                {isAr ? 'يمكنك إلغاء الاشتراك في أي وقت.' : 'Unsubscribe anytime.'}
              </p>
            </section>

            {hasDownload && (
              <section>
                <div className="mb-4">
                  <h2 className="font-heading text-sm font-bold tracking-tight text-[#0B0B10]">
                    {isAr ? 'موارد قابلة للتحميل' : 'Downloadable Resources'}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#585865]">
                    {isAr ? 'أدخل بريدك المهني لفتح التحميل الفوري.' : 'Enter your work email to unlock instant downloads.'}
                  </p>
                </div>
                <div className="space-y-5">
                  {sidebarDownloadsToShow.map((downloadItem) => (
                    <EndOfPostDownloadCard
                      key={downloadItem.id}
                      download={downloadItem}
                      postTitle={title}
                      isAr={isAr}
                      lang={lang}
                      articleSlug={article.slug || slug}
                      variant="sidebar"
                    />
                  ))}
                  {article.mediaAttachments?.downloadableAttachment && (
                    <EndOfPostDownloadCard
                      attachment={article.mediaAttachments.downloadableAttachment}
                      buttonLabel={article.mediaAttachments.downloadButtonLabel}
                      postTitle={title}
                      isAr={isAr}
                      lang={lang}
                      articleSlug={article.slug || slug}
                      variant="sidebar"
                    />
                  )}
                </div>
              </section>
            )}
          </aside>
        </div>
      </main>

      {/* Keep Reading / Related Articles Section */}
      <BlogKeepReading
        articles={allArticles}
        currentSlug={article.slug || slug}
        lang={lang}
        isAr={isAr}
      />
    </div>
  );
}
