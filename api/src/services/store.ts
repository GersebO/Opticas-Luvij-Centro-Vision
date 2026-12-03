import * as StoreModel from "../models/store";
import type { Store } from "../interfaces/models/store";
import type { UpsertStoreInput } from "../schemas/store";

export const get = (): Promise<Store> => StoreModel.get();
export const upsert = (input: UpsertStoreInput): Promise<Store> => StoreModel.upsert(input);
