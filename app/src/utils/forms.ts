import type { IProduct, IProductUpsertPayload } from '@/store/interfaces/product.interface'

/** "Clásicos XL" → "clasicos-xl" */
export function slugify(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

/** Texto de un campo numérico → número; vacío o inválido → NaN (la API responde con el error del campo). */
export const toNumber = (value: string): number => (value.trim() === '' ? NaN : Number(value.replace(/[.$\s]/g, '')))

export type ProductFormValues = {
  name: string; slug: string; price: string; tag: string; description: string
  features: string; sortOrder: string; isActive: boolean
}

export const productToForm = (product: IProduct | null): ProductFormValues => ({
  name: product?.name ?? '',
  slug: product?.slug ?? '',
  price: product ? String(product.price) : '',
  tag: product?.tag ?? '',
  description: product?.description ?? '',
  features: product?.features.join('\n') ?? '',
  sortOrder: String(product?.sortOrder ?? 0),
  isActive: product?.isActive ?? true,
})

export const formToProduct = (values: ProductFormValues, id?: string): IProductUpsertPayload => ({
  id,
  name: values.name,
  slug: values.slug || slugify(values.name),
  price: toNumber(values.price),
  tag: values.tag.trim() || null,
  description: values.description,
  features: values.features.split('\n').map((f) => f.trim()).filter(Boolean),
  sortOrder: toNumber(values.sortOrder),
  isActive: values.isActive,
})

/** ISO → valor de <input type="datetime-local"> en la hora del navegador. */
export function isoToLocalInput(iso: string | null): string {
  if (!iso) return ''
  const date = new Date(iso)
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

export const localInputToIso = (value: string): string | null => (value ? new Date(value).toISOString() : null)
