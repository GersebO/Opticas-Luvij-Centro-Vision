// Sincronizar con: api/src/interfaces/models/product.ts y api/src/schemas/product.ts
export interface IProductImage {
  id: string
  url: string
  alt: string
}

export interface IProduct {
  id: string
  slug: string
  name: string
  price: number
  currency: string
  tag: string | null
  description: string
  features: string[]
  images: IProductImage[]
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string | null
}

export interface IProductUpsertPayload {
  id?: string
  slug: string
  name: string
  price: number
  tag: string | null
  description: string
  features: string[]
  isActive: boolean
  sortOrder: number
}
