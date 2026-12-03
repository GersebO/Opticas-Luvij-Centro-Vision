// Sincronizar con: api/src/interfaces/models/promotion.ts y api/src/schemas/promotion.ts
export interface IPromotion {
  id: string
  title: string
  subtitle: string
  conditions: string
  price: number
  startsAt: string | null
  endsAt: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string | null
}

export type IPromotionUpsertPayload = Omit<IPromotion, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
