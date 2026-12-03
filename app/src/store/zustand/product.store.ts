import { create } from 'zustand'
import { productService } from '@/store/services/product.service'
import { parseApiError } from '@/utils/apiError'
import type { IProduct, IProductUpsertPayload } from '@/store/interfaces/product.interface'

interface ProductState {
  productList: IProduct[]
  selectedProduct: IProduct | null
  isLoading: boolean
  hasError: boolean
  errorMessage: string
  fieldErrors: Record<string, string>

  productGetAll: () => Promise<void>
  productUpsert: (payload: IProductUpsertPayload) => Promise<boolean>
  productRemove: (id: string) => Promise<boolean>
  productUploadImage: (productId: string, file: File, alt: string) => Promise<boolean>
  productRemoveImage: (imageId: string) => Promise<boolean>
  productSelect: (item: IProduct | null) => void
  productClearError: () => void
}

const NO_ERROR = { hasError: false, errorMessage: '', fieldErrors: {} }

export const useProductStore = create<ProductState>((set, get) => {
  const fail = (err: unknown, fallback: string) => {
    const { message, fieldErrors } = parseApiError(err, fallback)
    set({ isLoading: false, hasError: true, errorMessage: message, fieldErrors })
    return false
  }

  return {
    productList: [],
    selectedProduct: null,
    isLoading: false,
    ...NO_ERROR,

    productGetAll: async () => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await productService.getAll()
        set({ productList: data.data!, isLoading: false })
      } catch (err) {
        fail(err, 'No se pudo cargar la lista')
      }
    },

    productUpsert: async (payload) => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await productService.upsert(payload)
        set({ selectedProduct: data.data! })
        await get().productGetAll()
        return true
      } catch (err) {
        return fail(err, 'No se pudo guardar')
      }
    },

    productRemove: async (id) => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await productService.remove(id)
        set({ productList: data.data!, selectedProduct: null, isLoading: false })
        return true
      } catch (err) {
        return fail(err, 'No se pudo eliminar')
      }
    },

    productUploadImage: async (productId, file, alt) => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await productService.uploadImage(productId, file, alt)
        const updated = data.data!
        set((state) => ({
          selectedProduct: updated,
          productList: state.productList.map((p) => (p.id === updated.id ? updated : p)),
          isLoading: false,
        }))
        return true
      } catch (err) {
        return fail(err, 'No se pudo subir la foto')
      }
    },

    productRemoveImage: async (imageId) => {
      set({ isLoading: true, ...NO_ERROR })
      try {
        const { data } = await productService.removeImage(imageId)
        const updated = data.data!
        set((state) => ({
          selectedProduct: updated,
          productList: state.productList.map((p) => (p.id === updated.id ? updated : p)),
          isLoading: false,
        }))
        return true
      } catch (err) {
        return fail(err, 'No se pudo quitar la foto')
      }
    },

    productSelect: (item) => set({ selectedProduct: item, ...NO_ERROR }),
    productClearError: () => set(NO_ERROR),
  }
})
