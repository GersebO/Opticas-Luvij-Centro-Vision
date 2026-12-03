import { useProductStore } from '@/store/zustand/product.store'

export const useProduct = () => {
  const productList = useProductStore((s) => s.productList)
  const selectedProduct = useProductStore((s) => s.selectedProduct)
  const productGetAll = useProductStore((s) => s.productGetAll)
  const productUpsert = useProductStore((s) => s.productUpsert)
  const productRemove = useProductStore((s) => s.productRemove)
  const productUploadImage = useProductStore((s) => s.productUploadImage)
  const productRemoveImage = useProductStore((s) => s.productRemoveImage)
  const productSelect = useProductStore((s) => s.productSelect)
  const productClearError = useProductStore((s) => s.productClearError)
  const isLoading = useProductStore((s) => s.isLoading)
  const hasError = useProductStore((s) => s.hasError)
  const errorMessage = useProductStore((s) => s.errorMessage)
  const fieldErrors = useProductStore((s) => s.fieldErrors)

  return { productList, selectedProduct, productGetAll, productUpsert, productRemove, productUploadImage, productRemoveImage, productSelect, productClearError, isLoading, hasError, errorMessage, fieldErrors }
}
