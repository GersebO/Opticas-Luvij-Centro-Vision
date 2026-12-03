import { useStoreStore } from '@/store/zustand/store.store'

export const useStore = () => {
  const store = useStoreStore((s) => s.store)
  const storeGet = useStoreStore((s) => s.storeGet)
  const storeUpsert = useStoreStore((s) => s.storeUpsert)
  const isLoading = useStoreStore((s) => s.isLoading)
  const hasError = useStoreStore((s) => s.hasError)
  const errorMessage = useStoreStore((s) => s.errorMessage)
  const fieldErrors = useStoreStore((s) => s.fieldErrors)

  return { store, storeGet, storeUpsert, isLoading, hasError, errorMessage, fieldErrors }
}
