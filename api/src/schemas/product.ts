import { z } from "zod";

const slug = z
  .string()
  .trim()
  .toLowerCase()
  .max(80)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use solo minúsculas, números y guiones");

export const upsertProductSchema = z.object({
  id: z.string().uuid().optional(),
  slug,
  name: z.string().trim().min(1, "El nombre es obligatorio").max(120),
  price: z.number({ error: "Ingrese el precio en pesos" }).int("El precio debe ser un entero en pesos").positive("El precio debe ser mayor que 0").max(100_000_000),
  tag: z.string().trim().max(40).nullable().default(null).transform((v) => v || null),
  description: z.string().trim().max(600).default(""),
  features: z.array(z.string().trim().min(1).max(80)).max(12).default([]),
  isActive: z.boolean().default(true),
  sortOrder: z.number({ error: "Ingrese un número" }).int().min(0).max(10_000).default(0),
});

export const uploadImageSchema = z.object({
  alt: z.string().trim().max(160).default(""),
});

export type UpsertProductInput = z.infer<typeof upsertProductSchema>;
