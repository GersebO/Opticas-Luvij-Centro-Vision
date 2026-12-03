import * as PromotionService from "../services/promotion";
import { createdOrUpdated, handle } from "./handle";

export const getAll = handle(() => PromotionService.getAll());
export const getActive = handle(() => PromotionService.getActive());
export const upsert = handle((req) => PromotionService.upsert(req.body), createdOrUpdated);
