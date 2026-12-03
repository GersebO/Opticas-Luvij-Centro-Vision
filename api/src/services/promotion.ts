import * as PromotionModel from "../models/promotion";
import type { Promotion } from "../interfaces/models/promotion";
import type { UpsertPromotionInput } from "../schemas/promotion";

export const getAll = (): Promise<Promotion[]> => PromotionModel.getAll();
export const getActive = (): Promise<Promotion> => PromotionModel.getActive();
export const upsert = (input: UpsertPromotionInput): Promise<Promotion> => PromotionModel.upsert(input);
