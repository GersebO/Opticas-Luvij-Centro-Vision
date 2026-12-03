/** 29990 → "$29.990" (pesos chilenos, sin decimales). */
export function formatPrice(price: number): string {
  return `$${Math.round(price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
}

/** "2026-12-02" → "02-12-2026". */
export const shortDate = (isoDay: string): string => isoDay.split('-').reverse().join('-')
