import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from '@/utils/api'
import { authService } from '@/store/services/auth.service'
import { eventService } from '@/store/services/event.service'
import { productService } from '@/store/services/product.service'
import { promotionService } from '@/store/services/promotion.service'
import { storeService } from '@/store/services/store.service'

// Las rutas del front deben ser las mismas de los routers de la API
describe('services → rutas de la API', () => {
  beforeEach(() => vi.clearAllMocks())

  it.each([
    ['get', '/products/getPublic', () => productService.getPublic()],
    ['get', '/products/getAll', () => productService.getAll()],
    ['get', '/products/getById/1', () => productService.getById('1')],
    ['post', '/products/upsert', () => productService.upsert({} as never)],
    ['delete', '/products/remove/1', () => productService.remove('1')],
    ['post', '/products/uploadImage/1', () => productService.uploadImage('1', new File([], 'a'), '')],
    ['delete', '/products/removeImage/1', () => productService.removeImage('1')],
    ['get', '/promotions/getActive', () => promotionService.getActive()],
    ['get', '/promotions/getAll', () => promotionService.getAll()],
    ['post', '/promotions/upsert', () => promotionService.upsert({} as never)],
    ['get', '/store/get', () => storeService.get()],
    ['post', '/store/upsert', () => storeService.upsert({} as never)],
    ['post', '/events/register', () => eventService.register({} as never)],
    ['get', '/events/getSummary', () => eventService.getSummary()],
    ['post', '/auth/login', () => authService.login({ email: 'a', password: 'b' })],
    ['post', '/auth/logout', () => authService.logout()],
    ['get', '/auth/me', () => authService.me()],
  ] as const)('%s %s', (method, url, call) => {
    call()
    expect(vi.mocked(api[method]).mock.calls[0][0]).toBe(url)
  })
})
