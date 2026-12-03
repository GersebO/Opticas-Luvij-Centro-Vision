import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AxiosError } from 'axios'
import { fallbackProducts } from '@/data/fallbackCatalog'
import { productService } from '@/store/services/product.service'
import { useProductStore } from '@/store/zustand/product.store'

vi.mock('@/store/services/product.service')

const ok = <T,>(data: T) => Promise.resolve({ data: { success: true, data, error: null } }) as never

describe('useProductStore', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    useProductStore.setState({ productList: [], hasError: false, fieldErrors: {} })
  })

  it('guarda y recarga la lista', async () => {
    vi.mocked(productService.upsert).mockImplementation(() => ok(fallbackProducts[0]))
    vi.mocked(productService.getAll).mockImplementation(() => ok(fallbackProducts))
    expect(await useProductStore.getState().productUpsert({} as never)).toBe(true)
    expect(useProductStore.getState().productList).toHaveLength(6)
  })

  it('expone el mensaje y los errores por campo de la API', async () => {
    vi.mocked(productService.upsert).mockRejectedValue(new AxiosError('x', 'x', undefined, {}, {
      status: 400, data: { success: false, data: null, error: 'Datos de entrada inválidos', details: [{ field: 'price', message: 'Mayor que 0' }] },
    } as never))
    expect(await useProductStore.getState().productUpsert({} as never)).toBe(false)
    expect(useProductStore.getState()).toMatchObject({ errorMessage: 'Datos de entrada inválidos', fieldErrors: { price: 'Mayor que 0' } })
  })
})
