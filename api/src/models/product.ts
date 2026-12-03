import { dbQuery } from "../utils/database";
import * as queries from "../queries/product";
import type { Product } from "../interfaces/models/product";
import type { UpsertProductInput } from "../schemas/product";

export const getAll = (): Promise<Product[]> => dbQuery(queries.getAll);
export const getPublic = (): Promise<Product[]> => dbQuery(queries.getPublic);
export const getById = (id: string): Promise<Product> => dbQuery(queries.getById, [id]);
export const getBySlug = (slug: string): Promise<Product> => dbQuery(queries.getBySlug, [slug]);

export function upsert(input: UpsertProductInput): Promise<Product> {
  return dbQuery(queries.upsert, [
    input.id ?? null, input.slug, input.name, input.price, input.tag,
    // node-pg convierte arrays JS en arrays de PostgreSQL: el jsonb se envía serializado
    input.description, JSON.stringify(input.features), input.isActive, input.sortOrder,
  ]);
}

export const remove = (id: string): Promise<Product[]> => dbQuery(queries.remove, [id]);

export const insertImage = (productId: string, url: string, alt: string): Promise<Product> =>
  dbQuery(queries.insertImage, [productId, url, alt]);

export const removeImage = (imageId: string): Promise<Product> => dbQuery(queries.removeImage, [imageId]);
