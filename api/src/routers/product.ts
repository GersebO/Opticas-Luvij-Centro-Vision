import { Router } from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { uploadImage } from "../middlewares/uploadImage";
import { validateRequest } from "../middlewares/validateRequest";
import { uploadImageSchema, upsertProductSchema } from "../schemas/product";
import * as ProductController from "../controllers/product";

const router = Router();

// Públicos (landing): solo productos activos
router.get("/getPublic", ProductController.getPublic);
router.get("/getBySlug/:slug", ProductController.getBySlug);

// Administración
router.get("/getAll", authenticate, authorize("admin", "editor"), ProductController.getAll);
router.get("/getById/:id", authenticate, authorize("admin", "editor"), ProductController.getById);
router.post("/upsert", authenticate, authorize("admin", "editor"), validateRequest(upsertProductSchema), ProductController.upsert);
router.delete("/remove/:id", authenticate, authorize("admin"), ProductController.remove);
router.post(
  "/uploadImage/:id",
  authenticate,
  authorize("admin", "editor"),
  uploadImage,
  validateRequest(uploadImageSchema),
  ProductController.uploadImage,
);
router.delete("/removeImage/:id", authenticate, authorize("admin", "editor"), ProductController.removeImage);

export default router;
