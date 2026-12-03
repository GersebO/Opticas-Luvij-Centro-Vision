// Catálogo público de la landing. Si la API falla se conserva la última copia guardada en el
// navegador o, si no hay, la copia incluida en el sitio.
import axios from 'axios'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { fallbackProducts, fallbackPromotion, fallbackStore } from '@/data/fallbackCatalog'
import { productService } from '@/store/services/product.service'
import { promotionService } from '@/store/services/promotion.service'
import { storeService } from '@/store/services/store.service'
import { eventService } from '@/store/services/event.service'
import type { IProduct } from '@/store/interfaces/product.interface'
import type { IPromotion } from '@/store/interfaces/promotion.interface'
import type { IStore } from '@/store/interfaces/store.interface'
import type { IEventRegisterPayload } from '@/store/interfaces/event.interface'

interface CatalogState {
  productList: IProduct[]
  promotion: IPromotion | null
  storeInfo: IStore
  isReady: boolean    // false mientras no se sepa el precio vigente: no mostrar precios antiguos
  isStale: boolean    // true si se muestra una copia porque la API no respondió

  catalogLoad: () => Promise<void>
  catalogTrack: (payload: IEventRegisterPayload) => void
}

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      productList: fallbackProducts,
      promotion: fallbackPromotion,
      storeInfo: fallbackStore,
      isReady: false,
      isStale: false,

      catalogLoad: async () => {
        await useCatalogStore.persist?.rehydrate()
        const [products, promotion, store] = await Promise.allSettled([
          productService.getPublic(),
          promotionService.getActive(),
          storeService.get(),
        ])
        const next: Partial<CatalogState> = { isReady: true, isStale: false }

        if (products.status === 'fulfilled') next.productList = products.value.data.data!
        else next.isStale = true

        if (promotion.status === 'fulfilled') next.promotion = promotion.value.data.data!
        // 404 = no hay promoción vigente: se oculta. Otro error: se conserva la copia.
        else if (axios.isAxiosError(promotion.reason) && promotion.reason.response?.status === 404) next.promotion = null
        else next.isStale = true

        if (store.status === 'fulfilled') next.storeInfo = store.value.data.data!
        else next.isStale = true

        set(next)
      },

      catalogTrack: (payload) => {
        // La medición nunca interrumpe la visita
        eventService.register(payload).catch(() => undefined)
      },
    }),
    {
      name: 'luvij-catalog',
      version: 1,
      skipHydration: true, // el servidor no conoce localStorage: se rehidrata al cargar
      storage: createJSONStorage(() => window.localStorage),
      partialize: ({ productList, promotion, storeInfo }) => ({ productList, promotion, storeInfo }),
    },
  ),
)
