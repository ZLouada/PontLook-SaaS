import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { getBaseLanguage } from '@/i18n/config'
import {
  extractCompanyRoot,
  isValidEmailSyntax,
  normalizeEmail,
} from '@/lib/pro-email'

export const dynamic = 'force-dynamic'

const SUPPORTED_LOCALES = ['en', 'ar', 'en-sa', 'ar-sa', 'en-ae', 'ar-ae'] as const

const RATE_LIMIT_WINDOW_MS = 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 8
const ipRateLimitMap = new Map<string, { count: number; resetTime: number }>()

const bodySchema = z.object({
  email: z.string().trim().min(3).max(254),
  locale: z.string().trim().optional(),
  sourcePage: z.string().trim().max(300).optional().or(z.literal('')),
  honeypot: z.string().optional().or(z.literal('')),
})

const MESSAGES = {
  en: {
    invalidEmail: 'Enter a valid email address.',
    rateLimited: 'Too many requests. Please wait a minute and try again.',
    generic: 'We could not save your subscription. Please try again.',
  },
  ar: {
    invalidEmail: 'أدخل بريداً إلكترونياً صالحاً.',
    rateLimited: 'طلبات كثيرة. يرجى الانتظار دقيقة ثم المحاولة مجدداً.',
    generic: 'تعذر حفظ اشتراكك. يرجى المحاولة مرة أخرى.',
  },
} as const

function resolveLocale(value: string | undefined): (typeof SUPPORTED_LOCALES)[number] {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value || '')
    ? (value as (typeof SUPPORTED_LOCALES)[number])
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
    if (contentLength > 16 * 1024) {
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
    const messages = MESSAGES[getBaseLanguage(requestedLocale)]

    if (!parsed.success) {
      return NextResponse.json({ success: false, error: messages.invalidEmail }, { status: 400 })
    }

    const body = parsed.data

    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({ success: true })
    }

    const workEmail = normalizeEmail(body.email)
    if (!isValidEmailSyntax(workEmail)) {
      return NextResponse.json({ success: false, error: messages.invalidEmail }, { status: 400 })
    }

    const payload = await getPayload({ config: configPromise })

    const existing = await payload.find({
      collection: 'data-collector',
      where: {
        and: [
          { workEmail: { equals: workEmail } },
          { resourceSlug: { equals: 'newsletter' } },
        ],
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    if (existing.docs?.length) {
      return NextResponse.json({ success: true, alreadySubscribed: true })
    }

    const sourcePage =
      (body.sourcePage || '').trim() || `/${requestedLocale}/resources`

    await payload.create({
      collection: 'data-collector',
      overrideAccess: true,
      data: {
        workEmail,
        companyName: extractCompanyRoot(workEmail) || undefined,
        resourceTitle: 'Newsletter Subscription',
        resourceSlug: 'newsletter',
        locale: requestedLocale,
        sourcePage,
        status: 'new',
        notes: `Subscribed from ${sourcePage}`,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Newsletter] Failed to save subscription:', error)
    return NextResponse.json(
      { success: false, error: MESSAGES.en.generic },
      { status: 500 }
    )
  }
}
