import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AxiosError } from 'axios'
import { fallbackPromotion, fallbackStore } from '@/data/fallbackCatalog'
import { authService } from '@/store/services/auth.service'
import { eventService } from '@/store/services/event.service'
import { productService } from '@/store/services/product.service'
import { promotionService } from '@/store/services/promotion.service'
import { storeService } from '@/store/services/store.service'
import { useAuthStore } from '@/store/zustand/auth.store'
import { useEventStore } from '@/store/zustand/event.store'
import { useProductStore } from '@/store/zustand/product.store'
import { usePromotionStore } from '@/store/zustand/promotion.store'
import { useStoreStore } from '@/store/zustand/store.store'

vi.mock('@/store/services/auth.service')
vi.mock('@/store/services/event.service')
vi.mock('@/store/services/product.service')
vi.mock('@/store/services/promotion.service')
vi.mock('@/store/services/store.service')

const ok = <T,>(data: T) => Promise.resolve({ data: { success: true, data, error: null } }) as never
const fail = (error: string, field = 'price') => () => Promise.reject(new AxiosError('x', 'x', undefined, {}, {
  status: 400, data: { success: false, data: null, error, details: [{ field, message: 'mal' }] },
} as never)) as never
const token = `x.${btoa(JSON.stringify({ sub: 'u1', email: 'a@b.cl', role: 'admin' }))}.y`

beforeEach(() => vi.resetAllMocks())

describe('useAuthStore', () => {
  it('inicia, restaura y cierra la sesión', async () => {
    vi.mocked(authService.login).mockImplementation(() => ok({ accessToken: token }))
    expect(await useAuthStore.getState().authLogin({ email: 'a@b.cl', password: 'x' })).toBe(true)
    expect(useAuthStore.getState().user?.role).toBe('admin')
    await useAuthStore.getState().authLogout()
    expect(useAuthStore.getState().user).toBeNull()
    vi.mocked(authService.refresh).mockResolvedValue(token)
    await useAuthStore.getState().authRestoreSession()
    expect(useAuthStore.getState().user?.id).toBe('u1')
  })

  it('muestra el mensaje del backend y queda sin sesión', async () => {
    useAuthStore.getState().clearSession()
    vi.mocked(authService.login).mockImplementation(fail('Credenciales inválidas'))
    expect(await useAuthStore.getState().authLogin({ email: 'a@b.cl', password: 'x' })).toBe(false)
    expect(useAuthStore.getState().errorMessage).toBe('Credenciales inválidas')
    vi.mocked(authService.refresh).mockRejectedValue(new Error('sin cookie'))
    await useAuthStore.getState().authRestoreSession()
    expect(useAuthStore.getState()).toMatchObject({ user: null, isInitialized: true })
  })
})

describe('usePromotionStore y useStoreStore', () => {
  it('guardan con éxito', async () => {
    vi.mocked(promotionService.upsert).mockImplementation(() => ok(fallbackPromotion))
    vi.mocked(promotionService.getAll).mockImplementation(() => ok([fallbackPromotion]))
    expect(await usePromotionStore.getState().promotionUpsert({} as never)).toBe(true)
    expect(usePromotionStore.getState().promotionList).toHaveLength(1)
    vi.mocked(storeService.get).mockImplementation(() => ok(fallbackStore))
    await useStoreStore.getState().storeGet()
    vi.mocked(storeService.upsert).mockImplementation(() => ok({ ...fallbackStore, unit: 'B' }))
    expect(await useStoreStore.getState().storeUpsert({} as never)).toBe(true)
    expect(useStoreStore.getState().store?.unit).toBe('B')
  })

  it('exponen el mensaje y los errores por campo', async () => {
    vi.mocked(promotionService.upsert).mockImplementation(fail('Datos'))
    expect(await usePromotionStore.getState().promotionUpsert({} as never)).toBe(false)
    expect(usePromotionStore.getState().fieldErrors).toEqual({ price: 'mal' })
    vi.mocked(promotionService.getAll).mockImplementation(fail('Sin lista'))
    await usePromotionStore.getState().promotionGetAll()
    expect(usePromotionStore.getState().errorMessage).toBe('Sin lista')
    usePromotionStore.getState().promotionSelect(fallbackPromotion)
    usePromotionStore.getState().promotionClearError()
    vi.mocked(storeService.upsert).mockImplementation(fail('No', 'whatsapp'))
    expect(await useStoreStore.getState().storeUpsert({} as never)).toBe(false)
    expect(useStoreStore.getState().fieldErrors).toEqual({ whatsapp: 'mal' })
  })
})

describe('useProductStore: borrado y fotos', () => {
  it('actualiza la lista o informa el error', async () => {
    const product = { id: '1' } as never
    useProductStore.setState({ productList: [product] })
    vi.mocked(productService.uploadImage).mockImplementation(() => ok({ id: '1', images: [1] }))
    vi.mocked(productService.removeImage).mockImplementation(() => ok({ id: '1', images: [] }))
    expect(await useProductStore.getState().productUploadImage('1', new File([], 'a'), '')).toBe(true)
    expect(await useProductStore.getState().productRemoveImage('i')).toBe(true)
    vi.mocked(productService.remove).mockImplementation(() => ok([]))
    expect(await useProductStore.getState().productRemove('1')).toBe(true)
    vi.mocked(productService.remove).mockImplementation(fail('No'))
    vi.mocked(productService.uploadImage).mockImplementation(fail('No'))
    vi.mocked(productService.removeImage).mockImplementation(fail('No'))
    expect(await useProductStore.getState().productRemove('1')).toBe(false)
    expect(await useProductStore.getState().productUploadImage('1', new File([], 'a'), '')).toBe(false)
    expect(await useProductStore.getState().productRemoveImage('i')).toBe(false)
  })
})

describe('useEventStore', () => {
  it('carga el resumen o informa el error', async () => {
    vi.mocked(eventService.getSummary).mockImplementation(() => ok({ whatsappClicks: 3 }))
    await useEventStore.getState().eventGetSummary()
    expect(useEventStore.getState().summary?.whatsappClicks).toBe(3)
    vi.mocked(eventService.getSummary).mockImplementation(fail('Rango inválido'))
    await useEventStore.getState().eventGetSummary()
    expect(useEventStore.getState().errorMessage).toBe('Rango inválido')
  })
})
