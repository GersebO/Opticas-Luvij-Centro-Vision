const PREFIX = '#producto/'

/** "#producto/deportivos" → "deportivos"; cualquier otro hash → null. */
export function slugFromHash(hash: string): string | null {
  if (!hash.startsWith(PREFIX)) return null
  const slug = hash.slice(PREFIX.length)
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ? slug : null
}

export const productHash = (slug: string): string => `${PREFIX}${slug}`
