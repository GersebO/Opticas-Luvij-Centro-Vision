import { usePromotionStore } from '@/store/zustand/promotion.store'

export const usePromotion = () => {
  const promotionList = usePromotionStore((s) => s.promotionList)
  const selectedPromotion = usePromotionStore((s) => s.selectedPromotion)
  const promotionGetAll = usePromotionStore((s) => s.promotionGetAll)
  const promotionUpsert = usePromotionStore((s) => s.promotionUpsert)
  const promotionSelect = usePromotionStore((s) => s.promotionSelect)
  const promotionClearError = usePromotionStore((s) => s.promotionClearError)
  const isLoading = usePromotionStore((s) => s.isLoading)
  const hasError = usePromotionStore((s) => s.hasError)
  const errorMessage = usePromotionStore((s) => s.errorMessage)
  const fieldErrors = usePromotionStore((s) => s.fieldErrors)

  return { promotionList, selectedPromotion, promotionGetAll, promotionUpsert, promotionSelect, promotionClearError, isLoading, hasError, errorMessage, fieldErrors }
}
