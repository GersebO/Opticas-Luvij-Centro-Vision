// Registra todas las rutas de la API bajo /api/v1
import { Router } from "express";
import authRouter from "./auth";
import productRouter from "./product";
import promotionRouter from "./promotion";
import storeRouter from "./store";
import eventRouter from "./event";

const router = Router();

router.use("/auth", authRouter);
router.use("/products", productRouter);
router.use("/promotions", promotionRouter);
router.use("/store", storeRouter);
router.use("/events", eventRouter);

export default router;
