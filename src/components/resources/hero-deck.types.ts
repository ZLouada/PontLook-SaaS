/**
 * Shared, serializable shape for a card in the Resources Hub hero deck.
 * Kept framework-agnostic so the server data layer and the client island
 * can share it without pulling server-only modules into the browser bundle.
 */
export type HeroDeckSourceType = 'article' | 'download' | 'podcast' | 'event'

export interface HeroDeckCard {
  id: string
  indexLabel: string
  statusBadge: string
  readingTimeLabel: string
  docCode: string
  title: string
  excerpt: string
  ctaLabel: string
  footerTag: string
  href: string
  sourceType: HeroDeckSourceType
}
