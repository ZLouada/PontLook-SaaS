/**
 * Shared "Pro Mail" rules used by both the browser modal and the server route.
 * Keep this module free of server-only imports so it can ship to the client.
 */

export const FREE_EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'icloud.com',
  'aol.com',
  'proton.me',
  'protonmail.com',
  'yandex.com',
  'mail.com',
] as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase()
}

export function getEmailDomain(value: string): string {
  const normalized = normalizeEmail(value)
  const at = normalized.lastIndexOf('@')
  return at === -1 ? '' : normalized.slice(at + 1).replace(/\.$/, '')
}

export function isValidEmailSyntax(value: string): boolean {
  return EMAIL_PATTERN.test(normalizeEmail(value))
}

export function isFreeEmailDomain(value: string): boolean {
  const domain = getEmailDomain(value)
  return Boolean(domain) && (FREE_EMAIL_DOMAINS as readonly string[]).includes(domain)
}

/**
 * Readable company root derived from the email domain, for example
 * `acme.sa` stays `acme.sa`. Public suffixes are intentionally kept intact
 * because the example in the product brief treats the full domain as the name.
 */
export function extractCompanyRoot(value: string): string {
  const domain = getEmailDomain(value)
  if (!domain) return ''
  return domain.replace(/^www\./, '')
}
