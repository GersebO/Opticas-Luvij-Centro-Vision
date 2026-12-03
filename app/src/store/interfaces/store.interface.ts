// Datos de la sucursal. Sincronizar con: api/src/interfaces/models/store.ts y api/src/schemas/store.ts
export interface IStore {
  id: string
  address: string
  unit: string
  mall: string
  city: string
  phone: string
  whatsapp: string
  schedule: string | null
  instagramUrl: string | null
  facebookUrl: string | null
  createdAt: string
  updatedAt: string | null
}

export type IStoreUpsertPayload = Omit<IStore, 'id' | 'createdAt' | 'updatedAt'>
