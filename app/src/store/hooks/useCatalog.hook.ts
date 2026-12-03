import { useCatalogStore } from '@/store/zustand/catalog.store'

export const useCatalog = () => {
  const productList = useCatalogStore((s) => s.productList)
  const promotion = useCatalogStore((s) => s.promotion)
  const storeInfo = useCatalogStore((s) => s.storeInfo)
  const isReady = useCatalogStore((s) => s.isReady)
  const isStale = useCatalogStore((s) => s.isStale)
  const catalogLoad = useCatalogStore((s) => s.catalogLoad)
  const catalogTrack = useCatalogStore((s) => s.catalogTrack)

  return { productList, promotion, storeInfo, isReady, isStale, catalogLoad, catalogTrack }
}
