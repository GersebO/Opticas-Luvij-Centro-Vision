import { dbQuery } from "../utils/database";
import * as queries from "../queries/promotion";
import type { Promotion } from "../interfaces/models/promotion";
import type { UpsertPromotionInput } from "../schemas/promotion";

export const getAll = (): Promise<Promotion[]> => dbQuery(queries.getAll);
export const getActive = (): Promise<Promotion> => dbQuery(queries.getActive);

export function upsert(input: UpsertPromotionInput): Promise<Promotion> {
  return dbQuery(queries.upsert, [
    input.id ?? null, input.title, input.subtitle, input.conditions, input.price,
    input.startsAt, input.endsAt, input.isActive,
  ]);
}
