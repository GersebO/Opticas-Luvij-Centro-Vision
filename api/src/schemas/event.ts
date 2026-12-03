import { z } from "zod";

// strictObject: cualquier campo extra (p. ej. datos personales) se rechaza
export const registerEventSchema = z.strictObject({
  type: z.enum(["whatsapp_click", "detail_open"]),
  origin: z.enum(["header", "floating", "hero", "promo", "product", "store", "footer", "catalog", "link"]),
  slug: z.string().max(80).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).nullable().default(null),
});

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use el formato AAAA-MM-DD").refine((v) => !Number.isNaN(Date.parse(v)), "Fecha inválida");

export const eventSummarySchema = z.object({
  from: day.optional(),
  to: day.optional(),
});

export type RegisterEventInput = z.infer<typeof registerEventSchema>;
