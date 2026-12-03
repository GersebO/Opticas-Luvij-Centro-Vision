import { z } from "zod";

const optionalText = (max: number) =>
  z.string().trim().max(max).nullable().default(null).transform((v) => v || null);

const optionalUrl = z
  .union([z.literal(""), z.string().trim().url("Enlace inválido").startsWith("https://", "Debe comenzar con https://").max(255)])
  .nullable()
  .default(null)
  .transform((v) => v || null);

export const upsertStoreSchema = z.object({
  address: z.string().trim().min(1, "La dirección es obligatoria").max(160),
  unit: z.string().trim().max(60).default(""),
  mall: z.string().trim().max(160).default(""),
  city: z.string().trim().max(100).default(""),
  phone: z.string().trim().min(1, "El teléfono es obligatorio").max(30),
  whatsapp: z.string().trim().regex(/^[0-9]{8,15}$/, "Solo dígitos, con código de país"),
  schedule: optionalText(300),
  instagramUrl: optionalUrl,
  facebookUrl: optionalUrl,
});

export type UpsertStoreInput = z.infer<typeof upsertStoreSchema>;
