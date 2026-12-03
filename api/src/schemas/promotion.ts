import { z } from "zod";

const date = z.string().datetime({ offset: true, message: "Fecha inválida" }).nullable().default(null);

export const upsertPromotionSchema = z
  .object({
    id: z.string().uuid().optional(),
    title: z.string().trim().min(1, "El título es obligatorio").max(120),
    subtitle: z.string().trim().max(120).default(""),
    conditions: z.string().trim().max(400).default(""),
    price: z.number({ error: "Ingrese el precio en pesos" }).int().positive("El precio debe ser mayor que 0").max(100_000_000),
    startsAt: date,
    endsAt: date,
    isActive: z.boolean().default(true),
  })
  .refine((v) => !v.startsAt || !v.endsAt || new Date(v.endsAt) > new Date(v.startsAt), {
    message: "El término debe ser posterior al inicio",
    path: ["endsAt"],
  });

export type UpsertPromotionInput = z.infer<typeof upsertPromotionSchema>;
