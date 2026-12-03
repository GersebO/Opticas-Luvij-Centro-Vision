import * as ProductModel from "../models/product";
import type { Product } from "../interfaces/models/product";
import type { UpsertProductInput } from "../schemas/product";
import { toWebp } from "../utils/image";
import { deleteImage, saveImage } from "../utils/storage";

export const getAll = (): Promise<Product[]> => ProductModel.getAll();
export const getPublic = (): Promise<Product[]> => ProductModel.getPublic();
export const getById = (id: string): Promise<Product> => ProductModel.getById(id);
export const getBySlug = (slug: string): Promise<Product> => ProductModel.getBySlug(slug);
export const upsert = (input: UpsertProductInput): Promise<Product> => ProductModel.upsert(input);
export const remove = (id: string): Promise<Product[]> => ProductModel.remove(id);

export async function addImage(productId: string, file: Buffer, alt: string): Promise<Product> {
  const url = await saveImage(await toWebp(file));
  try {
    return await ProductModel.insertImage(productId, url, alt);
  } catch (err) {
    await deleteImage(url); // no dejar archivos huérfanos si la BD rechaza la foto
    throw err;
  }
}

// Soft delete: el archivo se conserva, como el registro
export const removeImage = (imageId: string): Promise<Product> => ProductModel.removeImage(imageId);
