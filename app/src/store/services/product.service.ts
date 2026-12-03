import { api } from '@/utils/api'
import type { IDataResponse } from '@/store/interfaces/response.interface'
import type { IProduct, IProductUpsertPayload } from '@/store/interfaces/product.interface'

const PUBLIC = { timeout: 6000 } // si la API no responde, la landing muestra la copia

export const productService = {
  getPublic: () => api.get<IDataResponse<IProduct[]>>('/products/getPublic', PUBLIC),
  getAll: () => api.get<IDataResponse<IProduct[]>>('/products/getAll'),
  getById: (id: string) => api.get<IDataResponse<IProduct>>(`/products/getById/${id}`),
  upsert: (payload: IProductUpsertPayload) => api.post<IDataResponse<IProduct>>('/products/upsert', payload),
  remove: (id: string) => api.delete<IDataResponse<IProduct[]>>(`/products/remove/${id}`),
  uploadImage: (productId: string, file: File, alt: string) => {
    const form = new FormData()
    form.append('image', file)
    form.append('alt', alt)
    return api.post<IDataResponse<IProduct>>(`/products/uploadImage/${productId}`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  removeImage: (imageId: string) => api.delete<IDataResponse<IProduct>>(`/products/removeImage/${imageId}`),
}
