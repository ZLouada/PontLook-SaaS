import 'server-only'

import { cache } from 'react'
import { downloadPath } from '@/lib/downloads'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import type { Locale } from '@/i18n/config'
import { getBaseLanguage } from '@/i18n/config'
import {
  PontLookCategorySlug,
  normalizeCategorySlug,
  getCategoryLabel,
} from '@/constants/categories'
import { slugify } from '@/payload/utilities/formatSlug'
import type {
  HeroDeckCard,
  HeroDeckSourceType,
} from '@/components/resources/hero-deck.types'

export type PayloadLocale = 'en' | 'ar';
export function toPayloadLocale(locale?: string | null): PayloadLocale {
  return getBaseLanguage(locale ?? 'en');
}

export function getLocalizedValue<T = string>(val: any, locale?: string | null, fallback: T | null = null): T | null {
  if (val === null || val === undefined) return fallback
  if (typeof val === 'object') {
    const payloadLoc = toPayloadLocale(locale)
    return (val[payloadLoc] ?? val.en ?? fallback) as T | null
  }
  return (val as T) ?? fallback
}

// Helper: Extract image URL from Payload Media relation or string
export function getMediaUrl(media: any): string | null {
  const url = resolveMediaUrl(media)
  if (url && /(?:^|\/)executive_training_room(?:-\d+x\d+)?\.(?:jpe?g|webp)(?:[?#]|$)/i.test(url)) return null
  return url
}

function resolveMediaUrl(media: any): string | null {
  if (!media) return null

  // If already a string
  if (typeof media === 'string') {
    let trimmed = media.trim()
    if (!trimmed) return null

    // Strip localhost, 127.0.0.1, pontlook.com, www.pontlook.com
    trimmed = trimmed.replace(/^https?:\/\/(?:localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?|(?:www\.)?pontlook\.com)/i, '')

    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed
    }
    if (trimmed.startsWith('/payload-api/media/file/')) {
      return `/payload-media/${trimmed.slice('/payload-api/media/file/'.length)}`
    }
    if (trimmed.startsWith('/media/')) {
      return `/payload-media/${trimmed.slice('/media/'.length)}`
    }
    if (trimmed.startsWith('/payload-media/')) {
      return trimmed
    }
    if (trimmed.startsWith('/')) {
      return trimmed
    }
    return `/payload-media/${trimmed}`
  }

  // If Media document object
  if (typeof media === 'object') {
    if (media.filename && typeof media.filename === 'string') {
      return `/payload-media/${media.filename}`
    }
    if (media.url && typeof media.url === 'string') {
      let u = media.url.trim()
      u = u.replace(/^https?:\/\/(?:localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?|(?:www\.)?pontlook\.com)/i, '')
      if (u.startsWith('http://') || u.startsWith('https://')) {
        return u
      }
      if (u.startsWith('/payload-api/media/file/')) {
        return `/payload-media/${u.slice('/payload-api/media/file/'.length)}`
      }
      if (u.startsWith('/media/')) {
        return `/payload-media/${u.slice('/media/'.length)}`
      }
      return u
    }
    // Fallback to generated sizes if original filename missing
    if (media.sizes && typeof media.sizes === 'object') {
      const sizeObj = media.sizes.feature || media.sizes.card || media.sizes.thumbnail
      if (sizeObj?.filename && typeof sizeObj.filename === 'string') {
        return `/payload-media/${sizeObj.filename}`
      }
      if (sizeObj?.url && typeof sizeObj.url === 'string') {
        let su = sizeObj.url.trim()
        su = su.replace(/^https?:\/\/(?:localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?|(?:www\.)?pontlook\.com)/i, '')
        if (su.startsWith('http://') || su.startsWith('https://')) {
          return su
        }
        if (su.startsWith('/payload-api/media/file/')) {
          return `/payload-media/${su.slice('/payload-api/media/file/'.length)}`
        }
        if (su.startsWith('/media/')) {
          return `/payload-media/${su.slice('/media/'.length)}`
        }
        return su
      }
    }
  }

  return null
}

// Helper: Extract text from Lexical RichText
export function extractTextFromLexical(lexical: any): string {
  if (!lexical) return ''
  if (typeof lexical === 'string') return lexical
  if (lexical.root && Array.isArray(lexical.root.children)) {
    return lexical.root.children
      .map((child: any) => {
        if (child.children && Array.isArray(child.children)) {
          return child.children.map((c: any) => c.text || '').join('')
        }
        return child.text || ''
      })
      .filter(Boolean)
      .join('\n\n')
  }
  return ''
}

// Helper: Format date for localized display
export function formatDisplayDate(dateStr?: string | null, locale: Locale = 'en'): string {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return dateStr
    return d.toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

// Cached Payload instance retrieval
export const getPayloadClient = cache(async () => {
  return await getPayload({ config: configPromise })
})

export interface AdaptedMediaAttachment {
  id: string
  url: string
  filename: string
  filesize: number | null
  mimeType: string | null
  fileBadge?: string
}

export interface AdaptedMediaAttachments {
  podcastAudio: AdaptedMediaAttachment | null
  podcastTitle?: string | null
  podcastDuration?: string | null
  downloadableAttachment: AdaptedMediaAttachment | null
  downloadButtonLabel?: string | null
}

// Types for component compatibility
export interface AdaptedArticle {
  id: string
  slug: string
  title: string
  category: string
  categorySlug: PontLookCategorySlug
  readTime: string
  date: string
  publishedAt: string | null
  updatedAt?: string | null
  excerpt: string
  content: any
  plainContent?: string
  faq?: Array<{ question: string; answer: string }>
  image: string | null
  imageAlt?: string | null
  status: string
  mediaAttachments?: AdaptedMediaAttachments | null
  sidebarDownloads?: AdaptedDownload[]
  endOfPostDownload?: AdaptedDownload | null
  locationContext?: string | null
  sidebarWidgets?: {
    showLeadForm?: boolean
    showFeatureCard?: boolean
    featureCardCustomTitle?: string | null
  }
  author: {
    name: string
    role?: string | null
    image: string | null
    bio: string | null
    socialLinkedIn?: string | null
    socialTwitter?: string | null
  }
  seo?: {
    title?: string
    description?: string
    focusKeyword?: string
    canonicalUrl?: string
    noIndex?: boolean
    noFollow?: boolean
    ogTitle?: string
    ogDescription?: string
    ogImage?: string | null
  }
}

export interface AdaptedDownload {
  id: string
  slug: string
  title: string
  category: string
  categorySlug: PontLookCategorySlug
  contentType: string
  contentTypeSlug?: string
  format: string
  fileSize: string
  desc: string
  features: string[]
  fileUrl: string
  image: string | null
  isDownloadable: boolean
  requireProEmail: boolean
  downloadButtonLabel: string
  downloadFileName: string | null
}

export interface AdaptedEvent {
  id: string
  slug: string
  title: string
  date: string
  isoDate?: string
  time: string
  location: string
  type: string
  desc: string
  spotsLeft: string
  link: string
}

export interface AdaptedPodcast {
  id: string
  slug: string
  title: string
  guest: string
  duration: string
  date: string
  desc: string
  tag: string
  audioUrl: string
}

export interface AdaptedHeroCard {
  id: number
  number: string
  badgeEn: string
  badgeAr: string
  docTypeEn: string
  docTypeAr: string
  titleEn: string
  titleAr: string
  descEn: string
  descAr: string
  href: string
  ctaEn: string
  ctaAr: string
  accentColor: string
}

export interface AdaptedHero {
  title: string
  subtitle: string
  eyebrow?: string
  cards?: AdaptedHeroCard[]
}

export interface AdaptedSpotlight {
  badge: string
  category: string
  readTime: string
  date: string
  title: string
  excerpt: string
  cta: string
  image: string | null
  link: string
}

export interface AdaptedFeaturedItem {
  badge: string
  date?: string
  title: string
  desc?: string
  cta: string
  link: string
  isExternal?: boolean
  badgeColor?: string
}

export interface AdaptedFeatured {
  spotlight: AdaptedSpotlight | null
  editorPickToolkit?: AdaptedFeaturedItem | null
  editorPickPodcast?: AdaptedFeaturedItem | null
  editorPickEvent?: AdaptedFeaturedItem | null
}

export interface AdaptedNavbarResourcesCard {
  enabled: boolean
  badge: string
  title: string
  description: string
  image: string
  link: string
  linkText: string
}

// Helper: Resolve Media document if stored as unpopulated ID
async function resolveMediaDoc(payload: any, media: any, locale?: Locale): Promise<any> {
  if (typeof media === 'number' || (typeof media === 'string' && /^\d+$/.test(media))) {
    try {
      const mediaDoc = await payload.findByID({
        collection: 'media',
        id: Number(media),
        depth: 0,
        locale: toPayloadLocale(locale),
      })
      if (mediaDoc) {
        return mediaDoc
      }
    } catch (err) {
      console.warn(`[Payload Data Layer] Could not populate media ID ${media}:`, err)
    }
  }
  return media
}

// Helper: Resolve Media document and format as AdaptedMediaAttachment
export async function adaptMediaAttachment(
  payload: any,
  mediaRef: any,
  locale?: Locale
): Promise<AdaptedMediaAttachment | null> {
  if (!mediaRef) return null
  const resolved = await resolveMediaDoc(payload, mediaRef, locale)
  if (!resolved) return null

  const url = getMediaUrl(resolved)
  if (!url) return null

  const filename =
    typeof resolved === 'object' && resolved.filename
      ? resolved.filename
      : url.split('/').pop() || 'file'
  const filesize =
    typeof resolved === 'object' && typeof resolved.filesize === 'number'
      ? resolved.filesize
      : null
  const mimeType =
    typeof resolved === 'object' && typeof resolved.mimeType === 'string'
      ? resolved.mimeType
      : null

  return {
    id: String(resolved.id),
    url,
    filename,
    filesize,
    mimeType,
  }
}

// Helper: Adapt Download document from Payload to AdaptedDownload
export function adaptDownloadDoc(dl: any, locale: Locale = 'en'): AdaptedDownload {
  const fileUrl = getMediaUrl(dl.file) || ''
  const imageUrl = getMediaUrl(dl.image) || null
  const features = Array.isArray(dl.features)
    ? dl.features.map((f: any) => (typeof f === 'string' ? f : f.item || '')).filter(Boolean)
    : []
  const categorySlug = normalizeCategorySlug(dl.category)
  const categoryLabel = getCategoryLabel(dl.category, locale)
  const contentTypeRaw = dl.contentType || 'guide'
  const isAr = getBaseLanguage(locale) === 'ar'
  const contentTypeLabels: Record<string, { en: string; ar: string }> = {
    ebook: { en: 'Ebook', ar: 'كتاب إلكتروني' },
    guide: { en: 'Guide', ar: 'دليل تنفيذي' },
    kit: { en: 'Kit', ar: 'حقيبة أدوات' },
    'partner-contribution': { en: 'Partner Contribution', ar: 'مساهمة الشركاء' },
    'quiz-game': { en: 'Quiz / Game', ar: 'اختبار / لعبة' },
    template: { en: 'Template', ar: 'نموذج عمل' },
    tool: { en: 'Tool', ar: 'أداة تشخيص' },
    webinar: { en: 'Webinar', ar: 'ورشة رقمية' },
  }
  const contentType = contentTypeLabels[contentTypeRaw]?.[isAr ? 'ar' : 'en'] || contentTypeRaw

  const isDownloadable = Boolean(dl.isDownloadable)
  const customLabel = isAr ? dl.downloadButtonLabelAr : dl.downloadButtonLabelEn
  const downloadButtonLabel =
    (typeof customLabel === 'string' && customLabel.trim()) ||
    (isAr ? 'تحميل المورد' : 'Download resource')

  const downloadFileName =
    dl.downloadFile && typeof dl.downloadFile === 'object'
      ? dl.downloadFile.filename || null
      : null

  return {
    id: String(dl.id),
    slug: dl.slug || '',
    title: getLocalizedValue<string>(dl.title, locale, '') || '',
    category: categoryLabel,
    categorySlug,
    contentType,
    contentTypeSlug: contentTypeRaw,
    format: dl.format || 'PDF',
    fileSize: dl.fileSize || '',
    desc: getLocalizedValue<string>(dl.description, locale, '') || '',
    features,
    fileUrl,
    image: imageUrl,
    isDownloadable,
    requireProEmail: dl.requireProEmail !== false,
    downloadButtonLabel,
    downloadFileName,
  }
}

// Helper: Resolve download document from relation or ID
export async function resolveDownloadDoc(
  payload: any,
  dlRef: any,
  locale: Locale = 'en'
): Promise<AdaptedDownload | null> {
  if (!dlRef) return null
  if (typeof dlRef === 'object' && dlRef.title) {
    return adaptDownloadDoc(dlRef, locale)
  }
  const id = typeof dlRef === 'object' ? dlRef.id : dlRef
  if (id) {
    try {
      const doc = await payload.findByID({
        collection: 'downloads',
        id,
        depth: 1,
        locale: toPayloadLocale(locale),
      })
      if (doc) return adaptDownloadDoc(doc, locale)
    } catch (err) {
      console.warn(`[Payload Data Layer] Could not resolve download ID ${id}:`, err)
    }
  }
  return null
}

// 1. Get Published Articles
export const getArticles = cache(async (locale: Locale = 'en'): Promise<AdaptedArticle[]> => {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      where: {
        status: {
          equals: 'published',
        },
      },
      locale: toPayloadLocale(locale),
      depth: 1,
      sort: '-publishedAt',
      limit: 100,
      overrideAccess: false,
    })

    return await Promise.all(
      result.docs.map(async (art: any) => {
        const resolvedImage = await resolveMediaDoc(payload, art.featuredImage, locale)
        const imageUrl = getMediaUrl(resolvedImage)
        const imageAlt =
          typeof resolvedImage === 'object' && resolvedImage?.alt
            ? typeof resolvedImage.alt === 'string'
              ? resolvedImage.alt.trim()
              : resolvedImage.alt?.[toPayloadLocale(locale)] || null
            : null
        const displayDate = formatDisplayDate(art.publishedAt, locale)
        const contentText = extractTextFromLexical(art.content)
        const categorySlug = normalizeCategorySlug(art.category)
        const categoryLabel = getCategoryLabel(art.category, locale)

        const podcastMedia = await adaptMediaAttachment(payload, art.mediaAttachments?.podcastAudio, locale)
        const downloadMedia = await adaptMediaAttachment(payload, art.mediaAttachments?.downloadableAttachment, locale)
        const mediaAttachments: AdaptedMediaAttachments | null =
          podcastMedia || downloadMedia
            ? {
                podcastAudio: podcastMedia,
                podcastTitle: getLocalizedValue<string>(art.mediaAttachments?.podcastTitle, locale, null),
                podcastDuration: art.mediaAttachments?.podcastDuration || null,
                downloadableAttachment: downloadMedia,
                downloadButtonLabel: getLocalizedValue<string>(art.mediaAttachments?.downloadButtonLabel, locale, null),
              }
            : null

        const authorAvatar = art.author?.avatar ? await resolveMediaDoc(payload, art.author.avatar, locale) : null
        const authorAvatarUrl = getMediaUrl(authorAvatar)
        const authorName =
          getLocalizedValue<string>(art.author?.name, locale, 'PontLook Research') || 'PontLook Research'
        const authorRole =
          getLocalizedValue<string>(
            art.author?.role,
            locale,
            locale === 'ar' ? 'فريق التحرير والبحوث' : 'Editorial & Intelligence Team'
          ) || (locale === 'ar' ? 'فريق التحرير والبحوث' : 'Editorial & Intelligence Team')
        const authorBio = getLocalizedValue<string>(art.author?.bio, locale, null)
        const locationContext = getLocalizedValue<string>(art.locationContext, locale, null)

        return {
          id: String(art.id),
          slug: art.slug,
          title: art.title || '',
          category: categoryLabel,
          categorySlug,
          locationContext,
          readTime: art.readTime || '6 min read',
          date: displayDate,
          publishedAt: art.publishedAt || null,
          updatedAt: art.updatedAt || null,
          excerpt: art.excerpt || '',
          content: art.content || contentText,
          plainContent: contentText,
          image: imageUrl,
          imageAlt: imageAlt || null,
          status: art.status || 'published',
          mediaAttachments,
          author: {
            name: authorName,
            role: authorRole,
            image: authorAvatarUrl,
            bio: authorBio,
            socialLinkedIn: art.author?.socialLinkedIn || null,
            socialTwitter: art.author?.socialTwitter || null,
          },
          seo: {
            title: art.meta?.title || undefined,
            description: art.meta?.description || undefined,
            focusKeyword: art.meta?.focusKeyword || undefined,
            canonicalUrl: art.meta?.canonicalUrl || undefined,
            noIndex: art.meta?.noIndex || undefined,
            noFollow: art.meta?.noFollow || undefined,
            ogTitle: art.meta?.ogTitle || undefined,
            ogDescription: art.meta?.ogDescription || undefined,
            ogImage: art.meta?.ogImage ? getMediaUrl(await resolveMediaDoc(payload, art.meta.ogImage, locale)) : undefined,
          },
        }
      })
    )
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get articles:', error)
    return []
  }
})

// 2. Get Single Article by Slug
export const getArticleBySlug = cache(async (slug: string, locale: Locale = 'en'): Promise<AdaptedArticle | null> => {
  try {
    const payload = await getPayloadClient()
    const raw = decodeURIComponent(slug).trim()
    const slugified = slugify(raw)
    const lower = raw.toLowerCase()
    const noSpaces = raw.replace(/\s+/g, '')
    const noSpacesLower = lower.replace(/\s+/g, '')
    const strippedApostrophe = raw.replace(/['’]/g, '')
    const strippedNoSpaces = strippedApostrophe.replace(/\s+/g, '')

    const candidateSlugs = Array.from(
      new Set([
        raw,
        slugified,
        lower,
        noSpaces,
        noSpacesLower,
        strippedApostrophe,
        strippedNoSpaces,
        slug.trim(),
      ])
    ).filter(Boolean)

    const result = await payload.find({
      collection: 'articles',
      where: {
        and: [
          {
            slug: {
              in: candidateSlugs,
            },
          },
          {
            status: {
              equals: 'published',
            },
          },
        ],
      },
      locale: toPayloadLocale(locale),
      depth: 1,
      limit: 1,
      overrideAccess: false,
    })

    if (!result.docs || result.docs.length === 0) {
      return null
    }

    const art: any = result.docs[0]
    const featuredImage = await resolveMediaDoc(payload, art.featuredImage, locale)
    const imageUrl = getMediaUrl(featuredImage)
    const imageAlt =
      typeof featuredImage === 'object' && featuredImage?.alt
        ? typeof featuredImage.alt === 'string'
          ? featuredImage.alt.trim()
          : featuredImage.alt?.[locale] || null
        : null
    const displayDate = formatDisplayDate(art.publishedAt, locale)
    const contentText = extractTextFromLexical(art.content)
    const categorySlug = normalizeCategorySlug(art.category)
    const categoryLabel = getCategoryLabel(art.category, locale)

    const podcastMedia = await adaptMediaAttachment(payload, art.mediaAttachments?.podcastAudio, locale)
    const downloadMedia = await adaptMediaAttachment(payload, art.mediaAttachments?.downloadableAttachment, locale)
    const mediaAttachments: AdaptedMediaAttachments | null =
      podcastMedia || downloadMedia
        ? {
            podcastAudio: podcastMedia,
            podcastTitle: getLocalizedValue<string>(art.mediaAttachments?.podcastTitle, locale, null),
            podcastDuration: art.mediaAttachments?.podcastDuration || null,
            downloadableAttachment: downloadMedia,
            downloadButtonLabel: getLocalizedValue<string>(art.mediaAttachments?.downloadButtonLabel, locale, null),
          }
        : null

    // Resolve sidebar downloads selected in Payload
    let sidebarDownloads: AdaptedDownload[] = []
    if (Array.isArray(art.sidebarDownloads) && art.sidebarDownloads.length > 0) {
      const resolvedList = await Promise.all(
        art.sidebarDownloads.map((dlRef: any) => resolveDownloadDoc(payload, dlRef, locale))
      )
      sidebarDownloads = resolvedList.filter((d): d is AdaptedDownload => Boolean(d))
    }

    // Resolve end-of-post featured download selected in Payload
    let endOfPostDownload: AdaptedDownload | null = null
    if (art.endOfPostDownload) {
      endOfPostDownload = await resolveDownloadDoc(payload, art.endOfPostDownload, locale)
    }

    // Smart fallback: If no downloads were manually attached to this post, automatically pull the category toolkit!
    if (sidebarDownloads.length === 0 || !endOfPostDownload) {
      try {
        const fallbackRes = await payload.find({
          collection: 'downloads',
          where: {
            status: { equals: 'published' },
          },
          locale: toPayloadLocale(locale),
          depth: 1,
          limit: 3,
          overrideAccess: false,
        })
        const allFallback = fallbackRes.docs.map((doc: any) => adaptDownloadDoc(doc, locale))
        // Prefer matching category first
        const categoryMatch = allFallback.filter((d) => d.categorySlug === categorySlug)
        const relevantDownloads = categoryMatch.length > 0 ? categoryMatch : allFallback

        if (sidebarDownloads.length === 0 && relevantDownloads.length > 0) {
          sidebarDownloads = relevantDownloads.slice(0, 2)
        }
        if (!endOfPostDownload && relevantDownloads.length > 0) {
          endOfPostDownload = relevantDownloads[0]
        }
      } catch (err) {
        console.warn('[Payload Data Layer] Fallback download retrieval error:', err)
      }
    }

    const authorAvatar = art.author?.avatar ? await resolveMediaDoc(payload, art.author.avatar, locale) : null
    const authorAvatarUrl = getMediaUrl(authorAvatar)
    const authorName =
      getLocalizedValue<string>(art.author?.name, locale, 'PontLook Research') || 'PontLook Research'
    const authorRole =
      getLocalizedValue<string>(
        art.author?.role,
        locale,
        locale === 'ar' ? 'فريق التحرير والبحوث' : 'Editorial & Intelligence Team'
      ) || (locale === 'ar' ? 'فريق التحرير والبحوث' : 'Editorial & Intelligence Team')
    const authorBio = getLocalizedValue<string>(art.author?.bio, locale, null)
    const locationContext = getLocalizedValue<string>(art.locationContext, locale, null)
    const faq = Array.isArray(art.faq)
      ? art.faq
          .map((item: any) => {
            const question = getLocalizedValue<string>(item.question, locale, null)
            const answer = getLocalizedValue<string>(item.answer, locale, null)
            return question && answer ? { question, answer } : null
          })
          .filter((item: { question: string; answer: string } | null): item is { question: string; answer: string } => Boolean(item))
      : []

    return {
      id: String(art.id),
      slug: art.slug,
      title: art.title || '',
      category: categoryLabel,
      categorySlug,
      locationContext,
      readTime: art.readTime || '6 min read',
      date: displayDate,
      publishedAt: art.publishedAt || null,
      updatedAt: art.updatedAt || null,
      excerpt: art.excerpt || '',
      content: art.content || contentText,
      plainContent: contentText,
      faq,
      image: imageUrl,
      imageAlt: imageAlt || null,
      status: art.status || 'published',
      mediaAttachments,
      sidebarDownloads,
      endOfPostDownload,
      sidebarWidgets: {
        showLeadForm: art.sidebarWidgets?.showLeadForm ?? true,
        showFeatureCard: art.sidebarWidgets?.showFeatureCard ?? true,
        featureCardCustomTitle: getLocalizedValue<string>(
          art.sidebarWidgets?.featureCardCustomTitle,
          locale,
          null
        ),
      },
      author: {
        name: authorName,
        role: authorRole,
        image: authorAvatarUrl,
        bio: authorBio,
        socialLinkedIn: art.author?.socialLinkedIn || null,
        socialTwitter: art.author?.socialTwitter || null,
      },
      seo: {
        title: art.meta?.title || undefined,
        description: art.meta?.description || undefined,
        focusKeyword: art.meta?.focusKeyword || undefined,
        canonicalUrl: art.meta?.canonicalUrl || undefined,
        noIndex: art.meta?.noIndex || undefined,
        noFollow: art.meta?.noFollow || undefined,
        ogTitle: art.meta?.ogTitle || undefined,
        ogDescription: art.meta?.ogDescription || undefined,
        ogImage: art.meta?.ogImage ? getMediaUrl(await resolveMediaDoc(payload, art.meta.ogImage, locale)) : undefined,
      },
    }
  } catch (error) {
    console.error(`[Payload Data Layer] Failed to get article by slug "${slug}":`, error)
    return null
  }
})

export interface SitemapArticleEntry {
  slug: string
  updatedAt?: string | null
  publishedAt?: string | null
  hasEn: boolean
  hasAr: boolean
}

// Helper: Get Published Articles for Dynamic Sitemap
export const getSitemapArticles = cache(async (): Promise<SitemapArticleEntry[]> => {
  try {
    const payload = await getPayloadClient()
    const [enResult, arResult] = await Promise.all([
      payload.find({
        collection: 'articles',
        where: {
          status: {
            equals: 'published',
          },
        },
        locale: 'en',
        fallbackLocale: false,
        depth: 0,
        limit: 500,
        select: {
          slug: true,
          title: true,
          updatedAt: true,
          publishedAt: true,
          meta: true,
        },
        overrideAccess: false,
      }),
      payload.find({
        collection: 'articles',
        where: {
          status: {
            equals: 'published',
          },
        },
        locale: 'ar',
        fallbackLocale: false,
        depth: 0,
        limit: 500,
        select: {
          slug: true,
          title: true,
          updatedAt: true,
          publishedAt: true,
          meta: true,
        },
        overrideAccess: false,
      }),
    ])

    const arMap = new Map<string, any>()
    for (const doc of arResult.docs) {
      if (doc.slug) {
        arMap.set(doc.slug, doc)
      }
    }

    const processedSlugs = new Set<string>()
    const entries: SitemapArticleEntry[] = []

    for (const enDoc of enResult.docs) {
      if (!enDoc.slug) continue
      processedSlugs.add(enDoc.slug)
      const arDoc = arMap.get(enDoc.slug)

      const hasEn = Boolean(enDoc.title && String(enDoc.title).trim()) && !enDoc.meta?.noIndex
      const hasAr = Boolean(arDoc?.title && String(arDoc.title).trim()) && !arDoc?.meta?.noIndex

      if (hasEn || hasAr) {
        entries.push({
          slug: enDoc.slug,
          updatedAt: enDoc.updatedAt || arDoc?.updatedAt || null,
          publishedAt: enDoc.publishedAt || arDoc?.publishedAt || null,
          hasEn,
          hasAr,
        })
      }
    }

    for (const arDoc of arResult.docs) {
      if (!arDoc.slug || processedSlugs.has(arDoc.slug)) continue
      const hasAr = Boolean(arDoc.title && String(arDoc.title).trim()) && !arDoc.meta?.noIndex
      if (hasAr) {
        entries.push({
          slug: arDoc.slug,
          updatedAt: arDoc.updatedAt || null,
          publishedAt: arDoc.publishedAt || null,
          hasEn: false,
          hasAr: true,
        })
      }
    }

    return entries
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get sitemap articles:', error)
    return []
  }
})

// 3. Get All Published Article Slugs (for generateStaticParams)
export const getAllArticleSlugs = cache(async (): Promise<string[]> => {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      where: {
        status: {
          equals: 'published',
        },
      },
      limit: 100,
      select: {
        slug: true,
      },
      overrideAccess: false,
    })

    return result.docs.map((d: any) => d.slug).filter(Boolean)
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get all article slugs:', error)
    return []
  }
})

// 4. Get Published Downloads
export const getDownloads = cache(async (locale: Locale = 'en'): Promise<AdaptedDownload[]> => {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'downloads',
      where: {
        status: {
          equals: 'published',
        },
      },
      locale: toPayloadLocale(locale),
      depth: 1,
      pagination: false,
      overrideAccess: false,
    })

    // Mirror the gate's accepted file sources without sending gated URLs to the client.
    return result.docs.flatMap((dl) => {
      const item = adaptDownloadDoc(dl, locale)
      const externalUrl = dl.externalDownloadUrl?.trim()
      const gatedSource = item.isDownloadable && (
        getMediaUrl(dl.downloadFile) || /^(https?:\/\/|\/)/i.test(externalUrl || '')
      )
      return item.slug && item.title.trim() && (item.fileUrl || gatedSource) ? [item] : []
    })
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get downloads:', error)
    return []
  }
})

// 5. Get Published Events (Payload collection only - no hardcoded fallbacks)
export const getEvents = cache(async (locale: Locale = 'en'): Promise<AdaptedEvent[]> => {
  try {
    const payload = await getPayloadClient()
    const now = new Date().toISOString()
    const options = {
      collection: 'events' as const,
      locale: toPayloadLocale(locale),
      depth: 1,
      limit: 100,
      overrideAccess: false,
    }
    const status = { equals: 'published' }
    const [upcoming, past] = await Promise.all([
      payload.find({
        ...options,
        where: { status, date: { greater_than_equal: now } },
        sort: 'date',
      }),
      payload.find({
        ...options,
        where: { status, date: { less_than: now } },
        sort: '-date',
      }),
    ])

    return [...past.docs.reverse(), ...upcoming.docs].map((ev) => {
      const displayDate = formatDisplayDate(ev.date, locale)
      const seatsStr = ev.spotsLeft
        ? getBaseLanguage(locale) === 'ar'
          ? `باقي ${ev.spotsLeft} مقاعد`
          : `${ev.spotsLeft} Seats Remaining`
        : ''

      return {
        id: String(ev.id),
        slug: ev.slug,
        title: ev.title || '',
        date: displayDate,
        isoDate: ev.date || '',
        time: ev.time || '',
        location: ev.location || '',
        type: ev.type || (getBaseLanguage(locale) === 'ar' ? 'فعالية' : 'Event'),
        desc: ev.description || '',
        spotsLeft: seatsStr,
        link: ev.rsvpLink || '',
      }
    })
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get events from database:', error)
    return []
  }
})

// 6. Get Published Podcasts
export const getPodcasts = cache(async (locale: Locale = 'en'): Promise<AdaptedPodcast[]> => {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'podcasts',
      where: {
        status: {
          equals: 'published',
        },
      },
      locale: toPayloadLocale(locale),
      depth: 1,
      sort: '-date',
      limit: 100,
      overrideAccess: false,
    })

    return result.docs.map((pod: any) => {
      const displayDate = formatDisplayDate(pod.date, locale)

      return {
        id: String(pod.id),
        slug: pod.slug,
        title: pod.title || '',
        guest: pod.guest || '',
        duration: pod.duration || '',
        date: displayDate,
        desc: pod.description || '',
        tag: pod.tag || '',
        audioUrl: pod.audioUrl || '',
      }
    })
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get podcasts:', error)
    return []
  }
})

// 7. Get Resources Hero Global
export const FALLBACK_HERO_CARDS: AdaptedHeroCard[] = [
  {
    id: 0,
    number: 'DOC // 01',
    badgeEn: 'Featured • 8 min read',
    badgeAr: 'مميز • ٨ دقائق قراءة',
    docTypeEn: 'Q2 REPORT',
    docTypeAr: 'تقرير الربع الثاني',
    titleEn: 'The Future of B2B Training',
    titleAr: 'مستقبل التدريب المؤسسي B2B',
    descEn:
      'How GCC enterprises are shifting from broad catalog subscriptions to capability programmes focused on outcomes.',
    descAr:
      'كيف تتحول المنشآت في الخليج من الاشتراكات العامة إلى برامج بناء الكفاءات الموجهة بالنتائج وقابلة للقياس.',
    href: '/resources/blog',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
  {
    id: 1,
    number: 'DOC // 02',
    badgeEn: 'Trends • 12 min read',
    badgeAr: 'اتجاهات • ١٢ دقيقة قراءة',
    docTypeEn: 'TREND STUDY',
    docTypeAr: 'دراسة الاتجاهات',
    titleEn: 'L&D Industry Trends',
    titleAr: 'اتجاهات قطاع التدريب والتطوير',
    descEn:
      'Decentralized learning budgets and why AI-assisted simulation cohorts outperform traditional webinar modules.',
    descAr:
      'لامركزية ميزانيات التعلم ولماذا تتفوق مجموعات المحاكاة المدعومة بالذكاء الاصطناعي على الورش التقليدية.',
    href: '/resources/blog',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
  {
    id: 2,
    number: 'DOC // 03',
    badgeEn: 'Guide • Case Study',
    badgeAr: 'دليل • دراسة حالة',
    docTypeEn: 'PLAYBOOK',
    docTypeAr: 'دليل تطبيقي',
    titleEn: 'Interactive Strategies',
    titleAr: 'استراتيجيات تفاعلية',
    descEn:
      'Action blueprints for regional enterprises transitioning teams to practical labs focused on outcomes.',
    descAr:
      'أدلة تنفيذية للمنشآت الإقليمية لنقل الفرق إلى معامل تطبيقية ونتائج قابلة للقياس.',
    href: '/resources/blog',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
  {
    id: 3,
    number: 'DOC // 04',
    badgeEn: 'Executive ROI • 5 min',
    badgeAr: 'عائد الاستثمار • ٥ دقائق',
    docTypeEn: 'FINANCE WHITEPAPER',
    docTypeAr: 'ورقة بيضاء مالية',
    titleEn: 'Measuring Capability ROI',
    titleAr: 'قياس العائد على بناء القدرات',
    descEn:
      'Practical audit frameworks to relate specialized executive training to measurable business performance.',
    descAr:
      'أطر تدقيق مثبتة لربط التدريب التنفيذي المتخصص مباشرة بالأداء التشغيلي والمالي للمنشأة.',
    href: '/resources/downloads',
    ctaEn: 'Read Brief',
    ctaAr: 'قراءة الملخص',
    accentColor: '#FF5C00',
  },
]

export const getResourcesHero = cache(async (locale: Locale = 'en'): Promise<AdaptedHero> => {
  const isAr = getBaseLanguage(locale) === 'ar';
  try {
    const payload = await getPayloadClient()
    const hero = await payload.findGlobal({
      slug: 'resources-hero',
      locale: toPayloadLocale(locale),
      depth: 2,
      overrideAccess: false,
    })

    // Helper to resolve an article relation if it's an ID
    const resolveArticle = async (artField: any): Promise<any | null> => {
      if (!artField) return null
      if (typeof artField === 'object' && artField.title) return artField
      const artId = typeof artField === 'object' ? artField.id : artField
      if (artId) {
        try {
          return await payload.findByID({
            collection: 'articles',
            id: artId,
            locale: toPayloadLocale(locale),
            depth: 1,
          })
        } catch {
          return null
        }
      }
      return null
    }

    const assignedArticles = await Promise.all([
      resolveArticle((hero as any)?.card1Article),
      resolveArticle((hero as any)?.card2Article),
      resolveArticle((hero as any)?.card3Article),
      resolveArticle((hero as any)?.card4Article),
    ])

    // Fetch published articles if any slot is empty
    const needsFallback = assignedArticles.some((a) => !a)
    let extraArticles: any[] = []
    if (needsFallback) {
      try {
        const assignedIds = new Set(
          assignedArticles.filter(Boolean).map((a) => a.id)
        )
        const artRes = await payload.find({
          collection: 'articles',
          where: {
            status: { equals: 'published' },
          },
          sort: '-publishedAt',
          limit: 8,
          locale: toPayloadLocale(locale),
          depth: 1,
        })
        extraArticles = artRes.docs.filter((a) => !assignedIds.has(a.id))
      } catch (err) {
        console.error('[Payload Data Layer] Failed to fetch extra articles for hero:', err)
      }
    }

    let extraIdx = 0
    const finalCards: AdaptedHeroCard[] = []

    for (let i = 0; i < 4; i++) {
      const art = assignedArticles[i] || extraArticles[extraIdx++]
      if (art && art.title) {
        const num = String(i + 1).padStart(2, '0')
        const catSlug = art.category || 'leadership'
        const categoryLabelEn = getCategoryLabel(catSlug, 'en')
        const categoryLabelAr = getCategoryLabel(catSlug, 'ar')
        const readTime = art.readTime || (isAr ? '٥ دقائق قراءة' : '5 min read')
        const titleStr = art.title || (isAr ? 'مقال تحليلي' : 'Intelligence Brief')
        const excerptStr =
          art.excerpt ||
          art.meta?.description ||
          (isAr
            ? 'استكشف التحليل الكامل وأحدث الرؤى العملية المنشورة على PontLook.'
            : 'Explore comprehensive insights and practical frameworks published on PontLook.')
        const docTypeEn = ((art as any).docType || categoryLabelEn).toUpperCase()
        const docTypeAr = (art as any).docType || categoryLabelAr

        finalCards.push({
          id: i,
          number: `DOC // ${num}`,
          badgeEn: `${categoryLabelEn} • ${readTime}`,
          badgeAr: `${categoryLabelAr} • ${readTime}`,
          docTypeEn,
          docTypeAr,
          titleEn: titleStr,
          titleAr: titleStr,
          descEn: excerptStr,
          descAr: excerptStr,
          href: `/resources/blog/${art.slug}`,
          ctaEn: isAr ? 'قراءة المقال' : 'Read Article',
          ctaAr: 'قراءة المقال',
          accentColor: '#FF5C00',
        })
      } else {
        finalCards.push(FALLBACK_HERO_CARDS[i])
      }
    }

    return {
      title: hero?.title || (isAr ? 'مركز موارد التدريب والتطوير' : 'L&D Resource Hub'),
      subtitle:
        hero?.description ||
        (isAr
          ? 'استكشف أحدث الرؤى العملية، واتجاهات القطاع، ومستقبل تدريب وتطوير الكفاءات المؤسسية.'
          : 'Explore actionable insights, industry trends, and the future of enterprise training.'),
      eyebrow: hero?.eyebrow || undefined,
      cards: finalCards,
    }
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get resources hero:', error)
    return {
      title: isAr ? 'مركز موارد التدريب والتطوير' : 'L&D Resource Hub',
      subtitle:
        isAr
          ? 'استكشف أحدث الرؤى العملية، واتجاهات القطاع، ومستقبل تدريب وتطوير الكفاءات المؤسسية.'
          : 'Explore actionable insights, industry trends, and the future of enterprise training.',
      cards: FALLBACK_HERO_CARDS,
    }
  }
})

// 8. Resources Hub Hero (curated stacked deck)
// ---------------------------------------------------------------------------
export type { HeroDeckCard, HeroDeckSourceType }

export interface AdaptedResourcesHubHero {
  eyebrow: string
  headline: string
  subtitle: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  stats: { value: string; label: string }[]
  deck: HeroDeckCard[]
}

type HeroRelationTo = 'articles' | 'downloads' | 'podcasts' | 'events'

const HERO_SOURCE_TYPES: Record<HeroRelationTo, HeroDeckSourceType> = {
  articles: 'article',
  downloads: 'download',
  podcasts: 'podcast',
  events: 'event',
}

const HERO_COPY_DEFAULTS = {
  en: {
    eyebrow: 'PONTLOOK INTELLIGENCE',
    headline: 'L&D Resource Hub.',
    subtitle:
      'Explore actionable insights, industry trends, and the future of enterprise training.',
    primaryCtaLabel: 'Browse the library',
    secondaryCtaLabel: 'Download the guide',
    statusBadge: 'FEATURED',
    ctaLabel: 'Read Brief',
    quickRead: 'Quick read',
    downloadable: 'Downloadable',
    audioBrief: 'Audio brief',
    event: 'Event',
  },
  ar: {
    eyebrow: 'استخبارات PontLook',
    headline: 'مركز موارد التدريب والتطوير',
    subtitle:
      'استكشف أحدث الرؤى العملية، واتجاهات القطاع، ومستقبل تدريب وتطوير الكفاءات المؤسسية.',
    primaryCtaLabel: 'تصفح المكتبة',
    secondaryCtaLabel: 'تحميل الدليل',
    statusBadge: 'مميز',
    ctaLabel: 'اقرأ الملخص',
    quickRead: 'قراءة سريعة',
    downloadable: 'ملف قابل للتحميل',
    audioBrief: 'ملخص صوتي',
    event: 'فعالية',
  },
} as const

function getHeroCopy(locale: Locale) {
  return getBaseLanguage(locale) === 'ar' ? HERO_COPY_DEFAULTS.ar : HERO_COPY_DEFAULTS.en
}

type HeroCopyKey =
  | 'eyebrow'
  | 'headline'
  | 'subtitle'
  | 'primaryCtaLabel'
  | 'secondaryCtaLabel'

function getReadingTimeLabel(
  relationTo: HeroRelationTo,
  doc: any,
  locale: Locale
): string {
  const copy = getHeroCopy(locale)

  switch (relationTo) {
    case 'articles':
      return doc.readTime || copy.quickRead
    case 'downloads': {
      const parts = [doc.format, doc.fileSize].filter(Boolean)
      return parts.length ? parts.join(' · ') : copy.downloadable
    }
    case 'podcasts':
      return doc.duration || copy.audioBrief
    case 'events':
      return doc.time || formatDisplayDate(doc.date, locale) || copy.event
    default:
      return copy.quickRead
  }
}

function getFooterTag(
  relationTo: HeroRelationTo,
  doc: any,
  locale: Locale
): string {
  const isAr = getBaseLanguage(locale) === 'ar'

  switch (relationTo) {
    case 'articles': {
      const raw = doc.docType || getCategoryLabel(doc.category || 'leadership', isAr ? 'ar' : 'en')
      return String(raw || '').toUpperCase()
    }
    case 'downloads':
      return String(doc.contentType || 'toolkit').replace(/-/g, ' ').toUpperCase()
    case 'podcasts':
      return String(doc.tag || (isAr ? 'ملخص صوتي' : 'AUDIO BRIEF')).toUpperCase()
    case 'events':
      return String(doc.type || (isAr ? 'فعالية' : 'EVENT')).toUpperCase()
    default:
      return ''
  }
}

function getExcerptForDoc(relationTo: HeroRelationTo, doc: any): string {
  switch (relationTo) {
    case 'articles':
      return doc.excerpt || doc.meta?.description || ''
    case 'downloads':
    case 'podcasts':
    case 'events':
      return doc.description || ''
    default:
      return ''
  }
}

function getCardHref(relationTo: HeroRelationTo, doc: any, locale: Locale): string {
  const base = `/${locale}/resources`

  switch (relationTo) {
    case 'articles':
      return doc.slug ? `${base}/blog/${doc.slug}` : `${base}/blog`
    case 'downloads':
      return doc.slug ? `/${locale}/${downloadPath(doc.slug)}` : `${base}/downloads`
    case 'podcasts':
      return `${base}/podcasts`
    case 'events':
      return `${base}/events`
    default:
      return base
  }
}

function buildHeroDeckCard(
  row: any,
  index: number,
  locale: Locale
): HeroDeckCard | null {
  const relation = row?.contentItem
  const relationTo: HeroRelationTo | undefined = relation?.relationTo
  const doc = relation?.value

  if (!relationTo || !HERO_SOURCE_TYPES[relationTo]) return null
  if (!doc || typeof doc !== 'object') return null

  // Never surface unpublished content, even if an editor left a stale pick.
  if (doc.status && doc.status !== 'published') return null
  if (relationTo === 'events' && !(Date.parse(doc.date) >= Date.now())) return null

  const copy = getHeroCopy(locale)
  const title = row.titleOverride || doc.title
  if (!title) return null

  const num = String(index + 1).padStart(2, '0')

  return {
    id: `${relationTo}-${doc.id ?? doc.slug ?? num}`,
    indexLabel: num,
    statusBadge: row.statusBadge || copy.statusBadge,
    readingTimeLabel: getReadingTimeLabel(relationTo, doc, locale),
    docCode: row.docCodeOverride || `DOC // ${num}`,
    title,
    excerpt: row.excerptOverride || getExcerptForDoc(relationTo, doc),
    ctaLabel: row.ctaLabel || copy.ctaLabel,
    footerTag: row.footerTag || getFooterTag(relationTo, doc, locale),
    href: getCardHref(relationTo, doc, locale),
    sourceType: HERO_SOURCE_TYPES[relationTo],
  }
}

async function getFallbackPublishedDeck(
  payload: any,
  locale: Locale,
  limit = 4,
  startIndex = 0,
  excludeIds?: Set<string>
): Promise<HeroDeckCard[]> {
  const published = { equals: 'published' }

  const [articlesRes, downloadsRes, podcastsRes, eventsRes] = await Promise.all([
    payload
      .find({
        collection: 'articles',
        where: { status: published },
        sort: '-publishedAt',
        limit,
        depth: 0,
        locale: toPayloadLocale(locale),
        overrideAccess: false,
      })
      .catch(() => ({ docs: [] })),
    payload
      .find({
        collection: 'downloads',
        where: { status: published },
        sort: '-createdAt',
        limit,
        depth: 0,
        locale: toPayloadLocale(locale),
        overrideAccess: false,
      })
      .catch(() => ({ docs: [] })),
    payload
      .find({
        collection: 'podcasts',
        where: { status: published },
        sort: '-date',
        limit,
        depth: 0,
        locale: toPayloadLocale(locale),
        overrideAccess: false,
      })
      .catch(() => ({ docs: [] })),
    payload
      .find({
        collection: 'events',
        where: { status: published, date: { greater_than_equal: new Date().toISOString() } },
        sort: 'date',
        limit,
        depth: 0,
        locale: toPayloadLocale(locale),
        overrideAccess: false,
      })
      .catch(() => ({ docs: [] })),
  ])

  const candidates: { relationTo: HeroRelationTo; value: any }[] = [
    ...articlesRes.docs.map((doc: any) => ({ relationTo: 'articles' as const, value: doc })),
    ...downloadsRes.docs.map((doc: any) => ({ relationTo: 'downloads' as const, value: doc })),
    ...podcastsRes.docs.map((doc: any) => ({ relationTo: 'podcasts' as const, value: doc })),
    ...eventsRes.docs.map((doc: any) => ({ relationTo: 'events' as const, value: doc })),
  ]

  const deck: HeroDeckCard[] = []
  for (const candidate of candidates) {
    const doc = candidate.value
    const candidateId = `${candidate.relationTo}-${doc?.id ?? doc?.slug ?? 'unknown'}`
    if (excludeIds?.has(candidateId)) continue

    const card = buildHeroDeckCard(
      { contentItem: { relationTo: candidate.relationTo, value: candidate.value } },
      startIndex + deck.length,
      locale
    )
    if (card) deck.push(card)
    if (deck.length >= limit) break
  }

  return deck
}

/**
 * Last-resort deck so the hero never collapses when the CMS library is empty.
 * These are editorial entry points into the three resource hubs, not mock data.
 */
function getStaticFallbackDeck(locale: Locale): HeroDeckCard[] {
  const isAr = getBaseLanguage(locale) === 'ar'
  const base = `/${locale}/resources`

  const cards = isAr
    ? [
        {
          title: 'مستقبل التدريب المؤسسي B2B',
          excerpt:
            'كيف تتحول المنشآت في الخليج من الاشتراكات العامة إلى برامج بناء الكفاءات الموجهة بالنتائج.',
          footerTag: 'تقرير الربع الثاني',
          href: `${base}/blog`,
          readingTimeLabel: '٨ دقائق قراءة',
          sourceType: 'article' as const,
        },
        {
          title: 'مكتبة الأدوات التنفيذية',
          excerpt:
            'أدلة وقوالب جاهزة للتنفيذ تساعد فرق التدريب والتطوير على بناء برامج قابلة للقياس.',
          footerTag: 'دليل ٢٠٢٦',
          href: `${base}/downloads`,
          readingTimeLabel: 'PDF',
          sourceType: 'download' as const,
        },
        {
          title: 'ملخصات صوتية للقادة',
          excerpt:
            'جلسات مختصرة مع خبراء التدريب والتطوير لاستكشاف الاتجاهات والأدوات العملية.',
          footerTag: 'ملخص صوتي',
          href: `${base}/podcasts`,
          readingTimeLabel: '١٢ دقيقة',
          sourceType: 'podcast' as const,
        },
        {
          title: 'فعاليات التعلم في الخليج',
          excerpt:
            'تصفح الفعاليات واللقاءات القادمة في مجال التدريب والتطوير المؤسسي.',
          footerTag: 'فعاليات',
          href: `${base}/events`,
          readingTimeLabel: 'فعاليات قادمة',
          sourceType: 'event' as const,
        },
      ]
    : [
        {
          title: 'The Future of B2B Training',
          excerpt:
            'How GCC enterprises are shifting from broad catalog subscriptions to capability programmes focused on outcomes.',
          footerTag: 'Q2 REPORT',
          href: `${base}/blog`,
          readingTimeLabel: '8 min read',
          sourceType: 'article' as const,
        },
        {
          title: 'The Executive Toolkit Library',
          excerpt:
            'Ready-to-run guides and templates that help L&D teams design measurable capability programs.',
          footerTag: '2026 PLAYBOOK',
          href: `${base}/downloads`,
          readingTimeLabel: 'PDF',
          sourceType: 'download' as const,
        },
        {
          title: 'Audio Briefings for Leaders',
          excerpt:
            'Short expert conversations on the trends, tools, and operating models shaping enterprise training.',
          footerTag: 'AUDIO BRIEF',
          href: `${base}/podcasts`,
          readingTimeLabel: '12 mins',
          sourceType: 'podcast' as const,
        },
        {
          title: 'GCC Learning Events',
          excerpt:
            'Browse upcoming events and gatherings across corporate learning and development.',
          footerTag: 'EVENTS',
          href: `${base}/events`,
          readingTimeLabel: 'Upcoming',
          sourceType: 'event' as const,
        },
      ]

  const copy = getHeroCopy(locale)

  return cards.map((card, index) => ({
    id: `fallback-${index + 1}`,
    indexLabel: String(index + 1).padStart(2, '0'),
    statusBadge: copy.statusBadge,
    readingTimeLabel: card.readingTimeLabel,
    docCode: `DOC // ${String(index + 1).padStart(2, '0')}`,
    title: card.title,
    excerpt: card.excerpt,
    ctaLabel: copy.ctaLabel,
    footerTag: card.footerTag,
    href: card.href,
    sourceType: card.sourceType,
  }))
}

export const getResourcesHubHero = cache(
  async (locale: Locale = 'en'): Promise<AdaptedResourcesHubHero> => {
    const copy = getHeroCopy(locale)

    try {
      const payload = await getPayloadClient()
      const global = (await payload.findGlobal({
        slug: 'resources-hub-hero',
        locale: toPayloadLocale(locale),
        depth: 2,
        overrideAccess: false,
      })) as any

      const curatedRows: any[] = Array.isArray(global?.featuredDeckCards)
        ? global.featuredDeckCards
        : []

      const deck: HeroDeckCard[] = []
      for (const row of curatedRows) {
        const card = buildHeroDeckCard(row, deck.length, locale)
        if (card) deck.push(card)
      }

      // Curated cards win. When none survive (empty deck, or every pick was
      // unpublished) fall back to the latest published library. If only some
      // picks were skipped, top the deck back up to the curated count so the
      // editor's intended stack size is preserved.
      let resolvedDeck = deck
      if (deck.length === 0) {
        resolvedDeck = await getFallbackPublishedDeck(payload, locale)
      } else if (deck.length < curatedRows.length) {
        const filler = await getFallbackPublishedDeck(
          payload,
          locale,
          curatedRows.length - deck.length,
          deck.length,
          new Set(deck.map((card) => card.id))
        )
        resolvedDeck = [...deck, ...filler]
      }

      const stats = Array.isArray(global?.stats)
        ? global.stats
            .map((stat: any) => ({
              value: String(stat?.value || '').trim(),
              label: String(stat?.label || '').trim(),
            }))
            .filter((stat: { value: string; label: string }) => stat.value && stat.label)
        : []

      // Until an editor saves the global there is no row (no `id`). Payload
      // still returns the English field defaults in that case, so ignore them
      // and use locale-native copy instead of leaking English into RTL pages.
      // The same guard applies when a saved row still holds the untouched
      // English defaults for an Arabic locale.
      const hasRow = typeof global?.id === 'number'
      const isAr = getBaseLanguage(locale) === 'ar'
      const pickCopy = (value: string | null | undefined, key: HeroCopyKey) => {
        const fallback = copy[key]
        if (!hasRow || !value) return fallback
        if (isAr && value === HERO_COPY_DEFAULTS.en[key]) return fallback
        return value
      }

      return {
        eyebrow: pickCopy(global?.eyebrow, 'eyebrow'),
        headline: pickCopy(global?.headline, 'headline'),
        subtitle: pickCopy(global?.subtitle, 'subtitle'),
        primaryCtaLabel: pickCopy(global?.primaryCtaLabel, 'primaryCtaLabel'),
        secondaryCtaLabel: pickCopy(global?.secondaryCtaLabel, 'secondaryCtaLabel'),
        stats,
        deck: resolvedDeck.length > 0 ? resolvedDeck : getStaticFallbackDeck(locale),
      }
    } catch (error) {
      console.error('[Payload Data Layer] Failed to get resources hub hero:', error)
      return {
        eyebrow: copy.eyebrow,
        headline: copy.headline,
        subtitle: copy.subtitle,
        primaryCtaLabel: copy.primaryCtaLabel,
        secondaryCtaLabel: copy.secondaryCtaLabel,
        stats: [],
        deck: getStaticFallbackDeck(locale),
      }
    }
  }
)

// 9. Get Resources Featured Global (with resolved relationships)
export const getResourcesFeatured = cache(async (locale: Locale = 'en'): Promise<AdaptedFeatured> => {
  const isAr = getBaseLanguage(locale) === 'ar'

  try {
    const payload = await getPayloadClient()
    const featured = await payload.findGlobal({
      slug: 'resources-featured',
      locale: toPayloadLocale(locale),
      depth: 2,
      overrideAccess: false,
    })

    let spotlight: AdaptedSpotlight | null = null
    let editorPickToolkit: AdaptedFeaturedItem | null = null
    let editorPickPodcast: AdaptedFeaturedItem | null = null
    let editorPickEvent: AdaptedFeaturedItem | null = null

    // 1. Resolve Spotlight Article relation
    let spotlightArt: any = null
    if (featured?.spotlightArticle && typeof featured.spotlightArticle === 'object') {
      spotlightArt = featured.spotlightArticle
    } else {
      // If not explicitly set in global, check if any published article exists in Payload
      const artRes = await payload.find({
        collection: 'articles',
        where: {
          status: {
            equals: 'published',
          },
        },
        locale: toPayloadLocale(locale),
        depth: 1,
        sort: '-publishedAt',
        limit: 1,
        overrideAccess: false,
      })
      if (artRes.docs.length > 0) {
        spotlightArt = artRes.docs[0]
      }
    }

    if (spotlightArt) {
      const featuredImage = await resolveMediaDoc(payload, spotlightArt.featuredImage, toPayloadLocale(locale))
      const imageUrl = getMediaUrl(featuredImage)
      const displayDate = formatDisplayDate(spotlightArt.publishedAt, locale)

      spotlight = {
        badge: isAr ? 'محتوى مميز' : 'FEATURED',
        category: getCategoryLabel(spotlightArt.category, locale),
        readTime: spotlightArt.readTime || (isAr ? '٥ دقائق قراءة' : '5 min read'),
        date: displayDate || '',
        title: spotlightArt.title || '',
        excerpt: spotlightArt.excerpt || extractTextFromLexical(spotlightArt.content).slice(0, 180),
        cta: isAr ? 'قراءة المقال بالكامل' : 'Read Full Article',
        image: imageUrl,
        link: `/${locale}/resources/blog/${spotlightArt.slug}`,
      }
    }

    // 2. Resolve Featured Download (Toolkit)
    let downloadDoc: any = null
    if (featured?.featuredDownload && typeof featured.featuredDownload === 'object') {
      downloadDoc = featured.featuredDownload
    } else {
      const dlRes = await payload.find({
        collection: 'downloads',
        where: {
          status: {
            equals: 'published',
          },
        },
        locale: toPayloadLocale(locale),
        depth: 0,
        sort: '-createdAt',
        limit: 1,
        overrideAccess: false,
      })
      if (dlRes.docs.length > 0) {
        downloadDoc = dlRes.docs[0]
      }
    }

    if (downloadDoc) {
      editorPickToolkit = {
        badge: downloadDoc.format || (isAr ? 'أدوات ونماذج' : 'TOOLKIT'),
        date: downloadDoc.fileSize || (isAr ? 'تحميل مباشر' : 'Instant Download'),
        title: downloadDoc.title || '',
        desc: downloadDoc.description || '',
        cta: isAr ? 'عرض المورد' : 'View resource',
        link: getCardHref('downloads', downloadDoc, locale),
        isExternal: false,
        badgeColor: 'bg-[#FF5C00]/10 text-[#FF5C00] border-[#FF5C00]/25 font-bold',
      }
    }

    // 3. Resolve Featured Podcast
    let podcastDoc: any = null
    if (featured?.featuredPodcast && typeof featured.featuredPodcast === 'object') {
      podcastDoc = featured.featuredPodcast
    } else {
      const podRes = await payload.find({
        collection: 'podcasts',
        where: {
          status: {
            equals: 'published',
          },
        },
        locale: toPayloadLocale(locale),
        depth: 0,
        sort: '-createdAt',
        limit: 1,
        overrideAccess: false,
      })
      if (podRes.docs.length > 0) {
        podcastDoc = podRes.docs[0]
      }
    }

    if (podcastDoc) {
      editorPickPodcast = {
        badge: podcastDoc.tag || (isAr ? 'بودكاست' : 'EXECUTIVE PODCAST'),
        date: podcastDoc.duration || (isAr ? 'حلقة صوتية' : 'Audio Briefing'),
        title: podcastDoc.title || '',
        desc: podcastDoc.description || (podcastDoc.guest ? `${isAr ? 'ضيف الحلقة: ' : 'Guest: '}${podcastDoc.guest}` : ''),
        cta: isAr ? 'الاستماع للحلقات' : 'Listen to Episode',
        link: podcastDoc.audioUrl || `/${locale}/resources/podcasts`,
        isExternal: Boolean(podcastDoc.audioUrl && podcastDoc.audioUrl.startsWith('http')),
        badgeColor: 'bg-neutral-200 text-neutral-800 border-neutral-300',
      }
    }

    // 4. Resolve Featured Event (Optional in Toolkits & Media)
    let eventDoc: any = null
    if (featured?.featuredEvent && typeof featured.featuredEvent === 'object') {
      eventDoc = featured.featuredEvent
    }

    if (eventDoc?.status === 'published' && Date.parse(eventDoc.date) >= Date.now()) {
      const displayDate = formatDisplayDate(eventDoc.date, locale)
      editorPickEvent = {
        badge: eventDoc.type || (isAr ? 'فعالية' : 'EVENT'),
        date: displayDate || eventDoc.time || '',
        title: eventDoc.title || '',
        desc: eventDoc.description || '',
        cta: isAr ? 'صفحة الفعالية' : 'View Event',
        link: eventDoc.rsvpLink || `/${locale}/resources/events`,
        isExternal: Boolean(eventDoc.rsvpLink && eventDoc.rsvpLink.startsWith('http')),
        badgeColor: 'bg-neutral-200 text-neutral-800 border-neutral-300',
      }
    }

    return {
      spotlight,
      editorPickToolkit,
      editorPickPodcast,
      editorPickEvent,
    }
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get resources featured:', error)
    return {
      spotlight: null,
      editorPickToolkit: null,
      editorPickPodcast: null,
      editorPickEvent: null,
    }
  }
})

// 9. Get Navbar Resources Card Global
export const getNavbarResourcesCard = cache(async (locale: Locale = 'en'): Promise<AdaptedNavbarResourcesCard> => {
  const isAr = getBaseLanguage(locale) === 'ar'

  const defaultCard: AdaptedNavbarResourcesCard = {
    enabled: true,
    badge: isAr ? 'تقرير تحليلي' : 'SPECIAL REPORT',
    title: isAr ? 'فجوة الكفاءات في مشاريع الطاقة المتجددة' : 'Bridging the Clean Energy Skills Gap',
    description: isAr
      ? 'دراسة ميدانية حول تحديات استقطاب وتأهيل المهندسين في مشاريع الطاقة بالخليج'
      : 'An executive analysis on talent bottlenecks and engineering capability building across GCC infrastructure.',
    image: '/images/brand/og-main.png',
    link: `/${locale}/resources/blog/renewable-energy-skills-gap`,
    linkText: isAr ? 'قراءة التقرير' : 'Read report',
  }

  try {
    const payload = await getPayloadClient()
    const card = await payload.findGlobal({
      slug: 'navbar-resources-card',
      locale: toPayloadLocale(locale),
      depth: 2,
      overrideAccess: false,
    })

    if (!card) {
      return defaultCard
    }

    const enabled = card.enabled !== undefined && card.enabled !== null ? Boolean(card.enabled) : true
    const postType = (card as any).postType || 'article'
    const customBadge = (card as any).customBadge?.trim()

    // 1. Resolve custom image override if provided
    let customImageUrl: string | null = null
    if ((card as any).customImage) {
      const resolvedCustomMedia = await resolveMediaDoc(payload, (card as any).customImage, toPayloadLocale(locale))
      customImageUrl = getMediaUrl(resolvedCustomMedia)
    }

    // 2. Resolve Selected Article
    if (postType === 'article' && (card as any).selectedArticle) {
      let artDoc = (card as any).selectedArticle
      if (typeof artDoc === 'number' || (typeof artDoc === 'string' && /^\d+$/.test(artDoc))) {
        try {
          artDoc = await payload.findByID({
            collection: 'articles',
            id: Number(artDoc),
            depth: 1,
            locale: toPayloadLocale(locale),
            fallbackLocale: 'en',
          })
        } catch (err) {
          console.warn('[Payload Data Layer] Could not fetch selectedArticle:', err)
        }
      }

      if (artDoc && typeof artDoc === 'object') {
        let imageUrl = customImageUrl
        if (!imageUrl && artDoc.featuredImage) {
          const resolvedMedia = await resolveMediaDoc(payload, artDoc.featuredImage, toPayloadLocale(locale))
          imageUrl = getMediaUrl(resolvedMedia)
        }

        return {
          enabled,
          badge: customBadge || (artDoc.category ? getCategoryLabel(artDoc.category, locale) : (isAr ? 'مقال مميز' : 'FEATURED ARTICLE')),
          title: artDoc.title || defaultCard.title,
          description:
            artDoc.excerpt ||
            (isAr
              ? 'تصفح المقال بالكامل للاطلاع على أحدث الدراسات والاستراتيجيات.'
              : 'Explore the full article for practical frameworks and actionable insights.'),
          image: imageUrl || defaultCard.image,
          link: `/${locale}/resources/blog/${artDoc.slug || 'renewable-energy-skills-gap'}`,
          linkText: isAr ? 'قراءة المقال' : 'Read article',
        }
      }
    }

    // 3. Resolve Selected Event
    if (postType === 'event' && (card as any).selectedEvent) {
      let evDoc = (card as any).selectedEvent
      if (typeof evDoc === 'number' || (typeof evDoc === 'string' && /^\d+$/.test(evDoc))) {
        try {
          evDoc = await payload.findByID({
            collection: 'events',
            id: Number(evDoc),
            depth: 1,
            locale: toPayloadLocale(locale),
            fallbackLocale: 'en',
          })
        } catch (err) {
          console.warn('[Payload Data Layer] Could not fetch selectedEvent:', err)
        }
      }

      if (evDoc?.status === 'published' && Date.parse(evDoc.date) >= Date.now()) {
        const displayDate = formatDisplayDate(evDoc.date, locale)
        const eventBadge =
          customBadge ||
          (evDoc.location
            ? `${evDoc.location.toUpperCase()} · ${displayDate}`
            : evDoc.type || (isAr ? 'فعالية قادمة' : 'UPCOMING EVENT'))

        let link = evDoc.rsvpLink?.trim() || `/${locale}/resources/events`
        if (link.startsWith('/resources') && !link.startsWith(`/${locale}`)) {
          link = `/${locale}${link}`
        }

        return {
          enabled,
          badge: eventBadge,
          title: evDoc.title || defaultCard.title,
          description: evDoc.description || defaultCard.description,
          image: customImageUrl || defaultCard.image,
          link,
          linkText: isAr ? 'تفاصيل المؤتمر' : 'Conference details',
        }
      }
    }

    // Fallback: If neither was populated or selected yet, return default card with enabled toggle respected
    return {
      ...defaultCard,
      enabled,
    }
  } catch (error) {
    console.error('[Payload Data Layer] Failed to get navbar resources card:', error)
    return defaultCard
  }
})


