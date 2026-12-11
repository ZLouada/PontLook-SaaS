import type { FieldHook } from 'payload'

/**
 * Common English filler words that can be dropped from auto-generated slugs.
 * Keeping the slug focused on the primary subject produces short, readable URLs
 * that are easier to cite and share in search and AI answers.
 */
const SLUG_STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'of', 'for', 'to', 'in', 'on', 'at',
  'by', 'with', 'from', 'into', 'about', 'as', 'is', 'are', 'was', 'were',
  'be', 'been', 'being', 'do', 'does', 'did', 'has', 'have', 'had', 'can',
  'could', 'should', 'would', 'will', 'shall', 'may', 'might', 'must', 'how',
  'what', 'why', 'when', 'where', 'who', 'whom', 'which', 'whose', 'much',
  'many', 'your', 'you', 'our', 'we', 'it', 'its', 'this', 'that', 'these',
  'those', 'i', 'my', 'me', 'us', 'they', 'their', 'them', 'he', 'she', 'his',
  'her', 'not', 'no', 'vs', 'versus',
])

const SHORT_SLUG_MAX_WORDS = 6
const SHORT_SLUG_MAX_CHARS = 60

function containsArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text)
}

/**
 * Reduces a slug to the shortest meaningful version of itself.
 * - Drops common English stop words (Arabic is left intact).
 * - Caps the slug at six words and 60 characters.
 * - Always trims on a word boundary.
 */
export function shortenSlug(slug: string, maxWords = SHORT_SLUG_MAX_WORDS, maxChars = SHORT_SLUG_MAX_CHARS): string {
  if (!slug) return ''

  const parts = slug.split('-').filter(Boolean)
  if (parts.length === 0) return ''

  const isArabic = containsArabic(slug)
  const filtered = isArabic ? parts : parts.filter((part) => !SLUG_STOP_WORDS.has(part))
  const words = (filtered.length > 0 ? filtered : parts).slice(0, maxWords)

  let result = words.join('-')
  if (result.length <= maxChars) return result

  result = words.reduce((acc, word) => {
    const next = acc ? `${acc}-${word}` : word
    return next.length <= maxChars ? next : acc
  }, '')

  if (!result) {
    result = words[0].slice(0, maxChars).replace(/-+$/g, '')
  }

  return result
}

/**
 * Normalizes any text into a URL-friendly, lowercase, kebab-case slug.
 * Supports Unicode/Arabic, removes punctuation/apostrophes, collapses hyphens.
 */
export function slugify(text: string): string {
  if (!text || typeof text !== 'string') return ''
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Payload FieldHook for slugs.
 * If user entered/updated a slug, sanitizes it to kebab-case.
 * If user left slug empty, auto-generates a short, keyword-focused slug
 * from the fallback field (e.g. 'title').
 */
export const formatSlug = (fallbackField: string): FieldHook => {
  return ({ value, originalDoc, data }) => {
    // 1. If a slug was explicitly provided or updated by user, only sanitize it.
    if (typeof value === 'string' && value.trim()) {
      return slugify(value)
    }

    // 2. Otherwise auto-generate a short, descriptive slug from the fallback field.
    const fallbackData = data?.[fallbackField] ?? originalDoc?.[fallbackField]
    if (fallbackData) {
      if (typeof fallbackData === 'string' && fallbackData.trim()) {
        return shortenSlug(slugify(fallbackData))
      }
      if (typeof fallbackData === 'object' && fallbackData !== null) {
        // Handle localized fields: prefer 'en', then 'ar', then first string
        const localizedObj = fallbackData as Record<string, any>
        const text =
          localizedObj.en ||
          localizedObj.ar ||
          Object.values(localizedObj).find((v) => typeof v === 'string' && v.trim())
        if (typeof text === 'string' && text.trim()) {
          return shortenSlug(slugify(text))
        }
      }
    }

    // 3. Fallback to existing value or empty string
    return typeof value === 'string' ? slugify(value) : (value ?? '')
  }
}
