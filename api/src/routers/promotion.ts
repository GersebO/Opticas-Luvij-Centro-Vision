import { Router } from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { validateRequest } from "../middlewares/validateRequest";
import { upsertPromotionSchema } from "../schemas/promotion";
import * as PromotionController from "../controllers/promotion";

const router = Router();

router.get("/getActive", PromotionController.getActive);
router.get("/getAll", authenticate, authorize("admin", "editor"), PromotionController.getAll);
router.post("/upsert", authenticate, authorize("admin", "editor"), validateRequest(upsertPromotionSchema), PromotionController.upsert);

export default router;
