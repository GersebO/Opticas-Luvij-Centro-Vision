import { api } from '@/utils/api'
import type { IDataResponse } from '@/store/interfaces/response.interface'
import type { IStore, IStoreUpsertPayload } from '@/store/interfaces/store.interface'

export const storeService = {
  get: () => api.get<IDataResponse<IStore>>('/store/get', { timeout: 6000 }),
  upsert: (payload: IStoreUpsertPayload) => api.post<IDataResponse<IStore>>('/store/upsert', payload),
}
