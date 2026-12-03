import { Router } from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { validateRequest } from "../middlewares/validateRequest";
import { upsertStoreSchema } from "../schemas/store";
import * as StoreController from "../controllers/store";

const router = Router();

router.get("/get", StoreController.get);
router.post("/upsert", authenticate, authorize("admin"), validateRequest(upsertStoreSchema), StoreController.upsert);

export default router;
