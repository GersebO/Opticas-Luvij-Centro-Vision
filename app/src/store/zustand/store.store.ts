import { create } from 'zustand'
import { storeService } from '@/store/services/store.service'
import { parseApiError } from '@/utils/apiError'
import type { IStore, IStoreUpsertPayload } from '@/store/interfaces/store.interface'

interface StoreState {
  store: IStore | null
  isLoading: boolean
  hasError: boolean
  errorMessage: string
  fieldErrors: Record<string, string>
  storeGet: () => Promise<void>
  storeUpsert: (payload: IStoreUpsertPayload) => Promise<boolean>
}

const NO_ERROR = { hasError: false, errorMessage: '', fieldErrors: {} }

export const useStoreStore = create<StoreState>((set) => {
  const run = async (request: () => ReturnType<typeof storeService.get>, fallback: string) => {
    set({ isLoading: true, ...NO_ERROR })
    try {
      const { data } = await request()
      set({ store: data.data!, isLoading: false })
      return true
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err, fallback)
      set({ isLoading: false, hasError: true, errorMessage: message, fieldErrors })
      return false
    }
  }

  return {
    store: null,
    isLoading: false,
    ...NO_ERROR,
    storeGet: async () => {
      await run(() => storeService.get(), 'No se pudo cargar la sucursal')
    },
    storeUpsert: (payload) => run(() => storeService.upsert(payload), 'No se pudo guardar'),
  }
})
