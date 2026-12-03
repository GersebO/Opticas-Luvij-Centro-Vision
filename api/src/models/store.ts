import { dbQuery } from "../utils/database";
import * as queries from "../queries/store";
import type { Store } from "../interfaces/models/store";
import type { UpsertStoreInput } from "../schemas/store";

export const get = (): Promise<Store> => dbQuery(queries.get);

export function upsert(input: UpsertStoreInput): Promise<Store> {
  return dbQuery(queries.upsert, [
    input.address, input.unit, input.mall, input.city, input.phone, input.whatsapp,
    input.schedule, input.instagramUrl, input.facebookUrl,
  ]);
}
