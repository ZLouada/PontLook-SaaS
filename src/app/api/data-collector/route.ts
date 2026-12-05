import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { getBaseLanguage } from '@/i18n/config'
import {
  extractCompanyRoot,
  isFreeEmailDomain,
  isValidEmailSyntax,
  normalizeEmail,
} from '@/lib/pro-email'

export const dynamic = 'force-dynamic'

const SUPPORTED_LOCALES = ['en', 'ar', 'en-sa', 'ar-sa', 'en-ae', 'ar-ae'] as const

const RATE_LIMIT_WINDOW_MS = 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 8
const ipRateLimitMap = new Map<string, { count: number; resetTime: number }>()

const bodySchema = z.object({
  workEmail: z.string().trim().min(3).max(254),
  fullName: z.string().trim().max(120).optional().or(z.literal('')),
  companyName: z.string().trim().max(160).optional().or(z.literal('')),
  whatsappPhone: z.string().trim().max(40).optional().or(z.literal('')),
  resourceId: z.union([z.string(), z.number()]).optional(),
  resourceSlug: z.string().trim().max(200).optional().or(z.literal('')),
  articleSlug: z.string().trim().max(200).optional().or(z.literal('')),
  mediaId: z.union([z.string(), z.number()]).optional(),
  fileUrl: z.string().trim().max(2048).optional(),
  locale: z.string().trim().optional(),
  sourcePage: z.string().trim().max(300).optional().or(z.literal('')),
  honeypot: z.string().optional().or(z.literal('')),
})

type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

const MESSAGES = {
  en: {
    invalidEmail: 'Enter a valid email address.',
    freeEmail:
      'Please use your company work email. Free inboxes such as gmail.com, yahoo.com or outlook.com are not accepted.',
    missingResource: 'We could not identify that resource. Please refresh the page and try again.',
    unavailable: 'This resource is not currently available for download.',
    rateLimited: 'Too many download requests. Please wait a minute and try again.',
    generic: 'We could not complete the download. Please try again.',
  },
  ar: {
    invalidEmail: 'أدخل بريداً إلكترونياً صالحاً.',
    freeEmail:
      'يرجى استخدام بريدك الإلكتروني المهني. لا نقبل الحسابات المجانية مثل gmail.com أو yahoo.com أو outlook.com.',
    missingResource: 'تعذر التعرف على هذا المورد. يرجى تحديث الصفحة والمحاولة مرة أخرى.',
    unavailable: 'هذا المورد غير متاح للتحميل حالياً.',
    rateLimited: 'طلبات تحميل كثيرة. يرجى الانتظار دقيقة ثم المحاولة مجدداً.',
    generic: 'تعذر إكمال التحميل. يرجى المحاولة مرة أخرى.',
  },
} as const

function baseLanguage(locale: string): 'en' | 'ar' {
  return getBaseLanguage(locale)
}

function resolveLocale(value: string | undefined): SupportedLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value || '')
    ? (value as SupportedLocale)
    : 'en'
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now()
  const record = ipRateLimitMap.get(ip)

  if (ipRateLimitMap.size > 2000) {
    for (const [key, val] of ipRateLimitMap.entries()) {
      if (val.resetTime < now) ipRateLimitMap.delete(key)
    }
  }

  if (!record || record.resetTime < now) {
    ipRateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS })
    return { allowed: true, retryAfter: 0 }
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      retryAfter: Math.ceil((record.resetTime - now) / 1000),
    }
  }

  record.count += 1
  return { allowed: true, retryAfter: 0 }
}

function mediaUrl(ref: any): string | null {
  if (!ref) return null
  if (typeof ref === 'string') {
    const trimmed = ref.trim()
    return trimmed || null
  }
  if (typeof ref === 'object' && typeof ref.url === 'string') {
    const trimmed = ref.url.trim()
    return trimmed || null
  }
  return null
}

import { appendGatedToken } from '@/lib/gated-media';

// Internal media routes require a signed token for gated PDF files; external
// and non-media URLs are returned untouched.
function gatedMediaUrl(url: string, media: any): string {
  if (!url || !/\/payload-api\/media\/file\//.test(url)) return url;
  const fileName =
    media && typeof media === 'object' && typeof media.filename === 'string' && media.filename
      ? media.filename
      : decodeURIComponent(url.split('/').filter(Boolean).pop() || '');
  return appendGatedToken(url, fileName);
}

function safeFileName(url: string, media: any, slug: string, format: string): string {
  if (media && typeof media === 'object' && typeof media.filename === 'string' && media.filename) {
    return media.filename
  }

  try {
    const pathname = new URL(url, 'https://pontlook.com').pathname
    const fromPath = decodeURIComponent(pathname.split('/').filter(Boolean).pop() || '')
    if (fromPath) return fromPath
  } catch {
    // Fall through to the slug based name.
  }

  const extension = (format || 'pdf').toLowerCase().replace(/[^a-z0-9]/g, '') || 'pdf'
  return `${slug || 'pontlook-resource'}.${extension}`
}

async function resolveMedia(
  payload: any,
  ref: any
): Promise<{ url: string | null; media: any }> {
  if (!ref) return { url: null, media: null }

  if (typeof ref === 'string' && /^\d+$/.test(ref)) {
    ref = Number(ref)
  }

  if (typeof ref === 'number') {
    try {
      const media = await payload.findByID({ collection: 'media', id: ref, depth: 0 })
      return { url: mediaUrl(media), media }
    } catch {
      return { url: null, media: null }
    }
  }

  return { url: mediaUrl(ref), media: ref }
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      request.headers.get('x-real-ip') ||
      'anonymous'

    const rateLimit = checkRateLimit(ip)
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: MESSAGES.en.rateLimited },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      )
    }

    const contentLength = Number(request.headers.get('content-length') || 0)
    if (contentLength > 32 * 1024) {
      return NextResponse.json({ success: false, error: MESSAGES.en.generic }, { status: 413 })
    }

    const rawBody = await request.json().catch(() => null)
    if (!rawBody || typeof rawBody !== 'object') {
      return NextResponse.json({ success: false, error: MESSAGES.en.generic }, { status: 400 })
    }

    const parsed = bodySchema.safeParse(rawBody)
    const requestedLocale = resolveLocale(
      parsed.success ? parsed.data.locale : (rawBody as any)?.locale
    )
    const messages = MESSAGES[baseLanguage(requestedLocale)]

    if (!parsed.success) {
      return NextResponse.json({ success: false, error: messages.invalidEmail }, { status: 400 })
    }

    const body = parsed.data

    // Honeypot: pretend success so bots do not learn they were caught.
    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({ success: true })
    }

    const workEmail = normalizeEmail(body.workEmail)
    if (!isValidEmailSyntax(workEmail)) {
      return NextResponse.json({ success: false, error: messages.invalidEmail }, { status: 400 })
    }

    const resourceSlug = (body.resourceSlug || '').trim()
    const resourceId = body.resourceId !== undefined ? String(body.resourceId) : ''
    const articleSlug = (body.articleSlug || '').trim()
    const mediaId = body.mediaId !== undefined ? String(body.mediaId) : ''
    const requestedFileUrl = (body.fileUrl || '').trim()

    if (!resourceSlug && !resourceId && !mediaId && !requestedFileUrl) {
      return NextResponse.json({ success: false, error: messages.missingResource }, { status: 400 })
    }

    const payload = await getPayload({ config: configPromise })

    let article: any = null
    if (articleSlug) {
      const articleResult = await payload.find({
        collection: 'articles',
        where: {
          and: [
            { slug: { equals: articleSlug } },
            { status: { equals: 'published' } },
          ],
        },
        locale: getBaseLanguage(requestedLocale),
        depth: 1,
        limit: 1,
        overrideAccess: true,
      })
      article = articleResult.docs?.[0] || null
      if (!article) {
        return NextResponse.json({ success: false, error: messages.missingResource }, { status: 404 })
      }
    }

    // Blog attachment and inline PDF downloads are resolved from a published
    // article and a Media record, never from an arbitrary browser URL.
    if (article && (mediaId || requestedFileUrl)) {
      let verifiedMediaId = mediaId

      if (mediaId) {
        const attachedMedia = article.mediaAttachments?.downloadableAttachment
        const attachedMediaId =
          typeof attachedMedia === 'object' && attachedMedia
            ? String(attachedMedia.id)
            : String(attachedMedia || '')

        if (!attachedMediaId || attachedMediaId !== mediaId) {
          return NextResponse.json({ success: false, error: messages.unavailable }, { status: 400 })
        }
      } else {
        const mediaResult = await payload.find({
          collection: 'media',
          where: {
            or: [
              { url: { equals: requestedFileUrl } },
              { url: { equals: requestedFileUrl.split('?')[0] } },
            ],
          },
          depth: 0,
          limit: 1,
          overrideAccess: true,
        })
        const mediaDoc: any = mediaResult.docs?.[0]
        if (!mediaDoc) {
          return NextResponse.json({ success: false, error: messages.unavailable }, { status: 400 })
        }

        const isPdf =
          mediaDoc.mimeType === 'application/pdf' ||
          String(mediaDoc.filename || '').toLowerCase().endsWith('.pdf')
        const contentSnapshot = JSON.stringify(article.content || {})
        const isReferencedByArticle =
          contentSnapshot.includes(requestedFileUrl) || contentSnapshot.includes(String(mediaDoc.id))

        if (!isPdf || !isReferencedByArticle) {
          return NextResponse.json({ success: false, error: messages.unavailable }, { status: 400 })
        }
        verifiedMediaId = String(mediaDoc.id)
      }

      const resolved = await resolveMedia(payload, verifiedMediaId)
      if (!resolved.url) {
        return NextResponse.json({ success: false, error: messages.unavailable }, { status: 400 })
      }

      if (isFreeEmailDomain(workEmail)) {
        return NextResponse.json({ success: false, error: messages.freeEmail }, { status: 400 })
      }

      const articleTitle =
        typeof article.title === 'string' && article.title.trim() ? article.title.trim() : 'PontLook Article'
      const fileName = safeFileName(resolved.url, resolved.media, articleSlug, 'PDF')
      const sourcePage = (body.sourcePage || '').trim() || `/${requestedLocale}/resources/blog/${articleSlug}`

      try {
        await payload.create({
          collection: 'data-collector',
          overrideAccess: true,
          data: {
            workEmail,
            fullName: (body.fullName || '').trim() || undefined,
            companyName: (body.companyName || '').trim() || extractCompanyRoot(workEmail),
            resourceTitle: `${articleTitle} - ${fileName}`,
            resourceSlug: articleSlug,
            downloadedFileUrl: resolved.url,
            locale: requestedLocale,
            sourcePage,
            status: 'new',
          },
        })
      } catch (error) {
        console.error('[Data Collector] Failed to persist blog attachment lead:', error)
      }

      return NextResponse.json({ success: true, downloadUrl: gatedMediaUrl(resolved.url, resolved.media), fileName })
    }

    let resource: any = null
    if (resourceId) {
      try {
        resource = await payload.findByID({
          collection: 'downloads',
          id: /^\d+$/.test(resourceId) ? Number(resourceId) : resourceId,
          depth: 1,
        })
      } catch {
        resource = null
      }
    }

    if (!resource && resourceSlug) {
      const result = await payload.find({
        collection: 'downloads',
        where: { slug: { equals: resourceSlug } },
        depth: 1,
        limit: 1,
        overrideAccess: true,
      })
      resource = result.docs?.[0] || null
    }

    if (!resource) {
      return NextResponse.json({ success: false, error: messages.missingResource }, { status: 404 })
    }

    if (resource.status !== 'published' || (!article && resource.isDownloadable === false)) {
      return NextResponse.json({ success: false, error: messages.unavailable }, { status: 400 })
    }

    const requireProEmail = article ? true : resource.requireProEmail !== false
    if (requireProEmail && isFreeEmailDomain(workEmail)) {
      return NextResponse.json({ success: false, error: messages.freeEmail }, { status: 400 })
    }

    const primary = await resolveMedia(payload, resource.downloadFile)
    let downloadUrl = primary.url

    if (!downloadUrl && typeof resource.externalDownloadUrl === 'string') {
      const external = resource.externalDownloadUrl.trim()
      if (/^https?:\/\//i.test(external) || external.startsWith('/')) {
        downloadUrl = external
      }
    }

    if (!downloadUrl) {
      const legacy = await resolveMedia(payload, resource.file)
      downloadUrl = legacy.url
    }

    if (!downloadUrl) {
      return NextResponse.json({ success: false, error: messages.unavailable }, { status: 400 })
    }

    const title =
      typeof resource.title === 'string' && resource.title.trim()
        ? resource.title.trim()
        : 'PontLook Resource'
    const slug = typeof resource.slug === 'string' ? resource.slug : resourceSlug

    const fileName = safeFileName(downloadUrl, primary.media, slug, resource.format || 'PDF')

    const companyNameFromEmail = extractCompanyRoot(workEmail)
    const companyName = (body.companyName || '').trim() || companyNameFromEmail

    const sourcePage =
      (body.sourcePage || '').trim() ||
      (articleSlug
        ? `/${requestedLocale}/resources/blog/${articleSlug}`
        : `/${requestedLocale}/resources`)

    try {
      await payload.create({
        collection: 'data-collector',
        overrideAccess: true,
        data: {
          workEmail,
          fullName: (body.fullName || '').trim() || undefined,
          companyName: companyName || undefined,
          whatsappPhone: (body.whatsappPhone || '').trim() || undefined,
          resource: resource.id,
          resourceTitle: title,
          resourceSlug: slug || undefined,
          downloadedFileUrl: downloadUrl,
          locale: requestedLocale,
          sourcePage,
          status: 'new',
        },
      })
    } catch (error) {
      // Never block a legitimate download because the reporting table is unavailable.
      console.error('[Data Collector] Failed to persist download lead:', error)
    }

    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
    if (web3FormsKey) {
      void fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `PontLook gated download: ${title}`,
          from_name: 'PontLook Resource Hub',
          email: workEmail,
          full_name: (body.fullName || '').trim(),
          company: companyName,
          whatsapp: (body.whatsappPhone || '').trim(),
          resource_title: title,
          resource_slug: slug,
          locale: requestedLocale,
          source_page: sourcePage,
        }),
      }).catch((error) => {
        console.error('[Data Collector] Web3Forms notification failed:', error)
      })
    }

    return NextResponse.json({ success: true, downloadUrl: gatedMediaUrl(downloadUrl, primary.media), fileName })
  } catch (error) {
    console.error('[Data Collector] Unhandled download gate error:', error)
    return NextResponse.json(
      { success: false, error: MESSAGES.en.generic },
      { status: 500 }
    )
  }
}
