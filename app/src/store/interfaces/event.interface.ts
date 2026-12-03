// Sincronizar con: api/src/interfaces/models/event.ts y api/src/schemas/event.ts
export type EventType = 'whatsapp_click' | 'detail_open'
export type EventOrigin =
  | 'header' | 'floating' | 'hero' | 'promo' | 'product' | 'store' | 'footer' | 'catalog' | 'link'

export interface IEventRegisterPayload {
  type: EventType
  origin: EventOrigin
  slug: string | null
}

export interface IEventCount {
  whatsappClicks: number
  detailOpens: number
}

export interface IEventSummary extends IEventCount {
  from: string
  to: string
  byProduct: (IEventCount & { slug: string; name: string })[]
  byDate: (IEventCount & { date: string })[]
}
