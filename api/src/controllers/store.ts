import * as StoreService from "../services/store";
import { handle } from "./handle";

export const get = handle(() => StoreService.get());
export const upsert = handle((req) => StoreService.upsert(req.body));
