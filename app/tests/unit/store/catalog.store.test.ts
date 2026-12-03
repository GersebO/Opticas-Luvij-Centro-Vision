import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AxiosError } from 'axios'
import { fallbackProducts, fallbackPromotion, fallbackStore } from '@/data/fallbackCatalog'
import { productService } from '@/store/services/product.service'
import { promotionService } from '@/store/services/promotion.service'
import { storeService } from '@/store/services/store.service'
import { useCatalogStore } from '@/store/zustand/catalog.store'

vi.mock('@/store/services/product.service')
vi.mock('@/store/services/promotion.service')
vi.mock('@/store/services/store.service')

const ok = <T,>(data: T) => Promise.resolve({ data: { success: true, data, error: null } }) as never
const httpError = (status: number) => Promise.reject(new AxiosError('x', 'x', undefined, {}, { status, data: {} } as never)) as never
const fresh = [{ ...fallbackProducts[0], price: 31990 }]

describe('useCatalogStore', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    localStorage.clear()
    useCatalogStore.setState({ productList: fallbackProducts, promotion: fallbackPromotion, storeInfo: fallbackStore, isReady: false, isStale: false })
    vi.mocked(productService.getPublic).mockImplementation(() => ok(fresh))
    vi.mocked(promotionService.getActive).mockImplementation(() => ok(fallbackPromotion))
    vi.mocked(storeService.get).mockImplementation(() => ok(fallbackStore))
  })

  it('muestra los precios vigentes de la API', async () => {
    await useCatalogStore.getState().catalogLoad()
    expect(useCatalogStore.getState()).toMatchObject({ productList: fresh, isReady: true, isStale: false })
  })

  it('si la API falla usa la copia guardada en el navegador', async () => {
    await useCatalogStore.getState().catalogLoad()
    useCatalogStore.setState({ productList: fallbackProducts }, false)
    localStorage.setItem('luvij-catalog', JSON.stringify({ state: { productList: fresh }, version: 1 }))
    vi.mocked(productService.getPublic).mockImplementation(() => httpError(500))
    await useCatalogStore.getState().catalogLoad()
    expect(useCatalogStore.getState().productList[0].price).toBe(31990)
    expect(useCatalogStore.getState().isStale).toBe(true)
  })

  it('sin copia guardada usa la incluida en el sitio', async () => {
    vi.mocked(productService.getPublic).mockImplementation(() => httpError(500))
    await useCatalogStore.getState().catalogLoad()
    expect(useCatalogStore.getState().productList).toHaveLength(6)
    expect(useCatalogStore.getState().isReady).toBe(true)
  })

  it('oculta la promoción cuando no hay una vigente (404)', async () => {
    vi.mocked(promotionService.getActive).mockImplementation(() => httpError(404))
    await useCatalogStore.getState().catalogLoad()
    expect(useCatalogStore.getState()).toMatchObject({ promotion: null, isStale: false })
  })
})
