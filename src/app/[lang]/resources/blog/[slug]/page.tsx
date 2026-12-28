import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { Locale, isArabicLocale } from '@/i18n/config';
import {
  constructAlternates,
  SITE_URL,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import Reveal from '@/components/shared/Reveal';
import NewsletterSubscribeForm from '@/components/resources/NewsletterSubscribeForm';
import { ArrowLeft, Clock, Mail, Download } from '@/components/icons';
import styles from './Article.module.css';
import { getArticleBySlug, getArticles, getDownloads } from '@/lib/payload/resources';
import { RichText, extractHeadingsFromContent } from '@/components/resources/RichText';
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
    const imageUrl =
      article.seo?.ogImage || article.image || 'https://pontlook.com/images/brand/og-main.png';

    const cleanSlug = article.slug || slug;
    const defaultAlternates = constructAlternates(lang, `resources/blog/${cleanSlug}`);
    const canonical =
      article.seo?.canonicalUrl ||
      (defaultAlternates?.canonical as string) ||
      `${SITE_URL}/${lang}/resources/blog/${cleanSlug}`;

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
    updatedAt,
    publishedAt,
    sidebarDownloads,
    endOfPostDownload,
  } = article;

  const headings = extractHeadingsFromContent(content);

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

  const sidebarDownloadsToShow = sidebarDownloads?.length
    ? sidebarDownloads
    : targetDownload
      ? [targetDownload]
      : [];

  const hasDownload = Boolean(
    sidebarDownloadsToShow.length || article.mediaAttachments?.downloadableAttachment,
  );
  const canonicalUrl =
    article.seo?.canonicalUrl || `${SITE_URL}/${lang}/resources/blog/${article.slug || slug}`;
  const absoluteImageUrl = imageUrl
    ? imageUrl.startsWith('http')
      ? imageUrl
      : `${SITE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`
    : null;

  const breadcrumbs = [
    { name: isAr ? 'الرئيسية' : 'Home', url: `${SITE_URL}/${lang}` },
    { name: isAr ? 'الموارد' : 'Resources', url: `${SITE_URL}/${lang}/resources` },
    { name: isAr ? 'المدونة' : 'Blog', url: `${SITE_URL}/${lang}/resources/blog` },
    ...(category
      ? [
          {
            name: category,
            url: `${SITE_URL}/${lang}/resources?category=${encodeURIComponent(categorySlug || '')}`,
          },
        ]
      : []),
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

  const authorInitials =
    (article.author?.name || 'PontLook Research')
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'PL';

  return (
    <div
      data-nav-light="true"
      data-nav-theme="light"
      dir={isAr ? 'rtl' : 'ltr'}
      className={styles.page}
    >
      {/* Schema.org BlogPosting & BreadcrumbList JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString }} />

      <header className={styles.cover} id="article-top">
        <nav className={styles.trail} aria-label={isAr ? 'مسار المقال' : 'Article navigation'}>
          <Link href={`/${lang}/resources/blog`}>
            <ArrowLeft size={16} aria-hidden /> {isAr ? 'كل المقالات' : 'All articles'}
          </Link>
          {category && <span>{category}</span>}
        </nav>
        <h1 dir="auto">{title}</h1>
        {excerpt && (
          <p dir="auto" className={styles.deck}>
            {excerpt}
          </p>
        )}
        <div className={styles.byline}>
          <span className={styles.avatar} aria-hidden>
            {authorInitials}
          </span>
          <b>{article.author?.name || 'PontLook Research'}</b>
          {date && <time dateTime={publishedAt || undefined}>{date}</time>}
          {readTime && (
            <span className={styles.duration}>
              <Clock size={15} aria-hidden /> {readTime}
            </span>
          )}
        </div>
      </header>
      <main className={styles.main} id="article-content">
        <a href="#article-resources" className={styles.jump}>
          {hasDownload ? <Download size={16} aria-hidden /> : <Mail size={16} aria-hidden />}
          {hasDownload
            ? isAr
              ? 'التحميلات والنشرة البريدية'
              : 'Downloads & newsletter'
            : isAr
              ? 'النشرة البريدية'
              : 'Newsletter'}
        </a>
        <div className={styles.column}>
          <div className={styles.reader}>
            {content && <BlogTableOfContents headings={headings} isAr={isAr} />}
            <div className={styles.reading}>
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
                <article className={styles.prose} id="article-text">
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
            </div>
          </div>
          <div className={styles.reading}>
            <BlogShareButtons title={title} isAr={isAr} />
            <BlogArticleFaq items={faqItems} isAr={isAr} />

            {/* Author Bio Box */}
            <Reveal delay={0.2}>
              <BlogAuthorBioCard author={{ ...article.author, image: null }} isAr={isAr} />
            </Reveal>

            {/* End Nav (.endnav) */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-[#ECE7E2] text-sm">
              <Link
                href={`/${lang}/resources`}
                className="text-[#585865] hover:text-[#0B0B10] font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <span>‹</span>
                <span>
                  {isAr ? 'العودة لمركز المعرفة والموارد' : 'Back to Resources & Knowledge Hub'}
                </span>
              </Link>

              <Link
                href={`/${lang}/find-training/request`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B0B10] hover:bg-black text-white text-xs sm:text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 shadow-sm"
              >
                <span>{isAr ? 'اطلب مطابقة تدريبية' : 'Request a training match'}</span>
              </Link>
            </div>
          </div>
        </div>
        <aside className={styles.extras} id="article-resources">
          {hasDownload && (
            <section>
              <div className={styles.resourceHeading}>
                <h2 className="font-heading text-sm font-bold tracking-tight text-[#0B0B10]">
                  {isAr ? 'موارد قابلة للتحميل' : 'Downloadable Resources'}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#585865]">
                  {isAr
                    ? 'أدخل بريدك المهني لفتح التحميل الفوري.'
                    : 'Enter your work email to unlock instant downloads.'}
                </p>
              </div>
              <div className={styles.cards}>
                {sidebarDownloadsToShow.map((downloadItem) => (
                  <EndOfPostDownloadCard
                    key={downloadItem.id}
                    download={downloadItem}
                    postTitle={title}
                    isAr={isAr}
                    lang={lang}
                    articleSlug={article.slug || slug}
                    variant="rail"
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
                    variant="rail"
                  />
                )}
              </div>
            </section>
          )}
          <section className={styles.newsletter}>
            <Mail size={20} aria-hidden="true" />
            <h2 className="font-heading text-base font-bold leading-tight text-[#0B0B10]">
              {isAr ? 'نشرة بونت لوك' : 'PontLook newsletter'}
            </h2>
            <p className="mb-3 mt-1 text-sm leading-relaxed text-[#585865]">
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
        </aside>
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
