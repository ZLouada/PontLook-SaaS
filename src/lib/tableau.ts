const TABLEAU_HOSTS = ['tableau.com']

export function normalizeTableauViewUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null

  try {
    const url = new URL(value.trim())
    const isAllowedHost = TABLEAU_HOSTS.some(
      (host) => url.hostname === host || url.hostname.endsWith(`.${host}`)
    )

    if (url.protocol !== 'https:' || !isAllowedHost) return null
    if (!url.pathname || url.pathname === '/') return null

    url.searchParams.set(':showVizHome', 'no')
    url.searchParams.set(':embed', 'true')

    return url.toString()
  } catch {
    return null
  }
}
