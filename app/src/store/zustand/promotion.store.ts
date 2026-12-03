import { create } from 'zustand'
import { promotionService } from '@/store/services/promotion.service'
import { parseApiError } from '@/utils/apiError'
import type { IPromotion, IPromotionUpsertPayload } from '@/store/interfaces/promotion.interface'

interface PromotionState {
  promotionList: IPromotion[]
  selectedPromotion: IPromotion | null
  isLoading: boolean
  hasError: boolean
  errorMessage: string
  fieldErrors: Record<string, string>

  promotionGetAll: () => Promise<void>
  promotionUpsert: (payload: IPromotionUpsertPayload) => Promise<boolean>
  promotionSelect: (item: IPromotion | null) => void
  promotionClearError: () => void
}

const NO_ERROR = { hasError: false, errorMessage: '', fieldErrors: {} }

export const usePromotionStore = create<PromotionState>((set, get) => {
  const fail = (err: unknown, fallback: string) => {
    const { message, fieldErrors } = parseApiError(err, fallback)
    set({ isLoading: false, hasError: true, errorMessage: message, fieldErrors })
    return false
  }

  return {
    promotionList: [],
    selectedPromotion: null,
    isLoading: false,
    ...NO_ERROR,

    promotionGetAll: async () => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await promotionService.getAll()
        set({ promotionList: data.data!, isLoading: false })
      } catch (err) {
        fail(err, 'No se pudo cargar la lista')
      }
    },

    promotionUpsert: async (payload) => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await promotionService.upsert(payload)
        set({ selectedPromotion: data.data! })
        await get().promotionGetAll()
        return true
      } catch (err) {
        return fail(err, 'No se pudo guardar')
      }
    },

    promotionSelect: (item) => set({ selectedPromotion: item, ...NO_ERROR }),
    promotionClearError: () => set(NO_ERROR),
  }
})
