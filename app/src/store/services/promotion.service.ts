import { api } from '@/utils/api'
import type { IDataResponse } from '@/store/interfaces/response.interface'
import type { IPromotion, IPromotionUpsertPayload } from '@/store/interfaces/promotion.interface'

export const promotionService = {
  getActive: () => api.get<IDataResponse<IPromotion>>('/promotions/getActive', { timeout: 6000 }),
  getAll: () => api.get<IDataResponse<IPromotion[]>>('/promotions/getAll'),
  upsert: (payload: IPromotionUpsertPayload) => api.post<IDataResponse<IPromotion>>('/promotions/upsert', payload),
}
