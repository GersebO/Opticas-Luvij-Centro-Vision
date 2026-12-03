import * as ProductService from "../services/product";
import { ValidationError } from "../utils/errors";
import { createdOrUpdated, handle } from "./handle";

export const getAll = handle(() => ProductService.getAll());
export const getPublic = handle(() => ProductService.getPublic());
export const getById = handle((req) => ProductService.getById(req.params.id as string));
export const getBySlug = handle((req) => ProductService.getBySlug(req.params.slug as string));
export const upsert = handle((req) => ProductService.upsert(req.body), createdOrUpdated);
export const remove = handle((req) => ProductService.remove(req.params.id as string));

export const uploadImage = handle(async (req) => {
  if (!req.file) throw new ValidationError("Adjunta una foto en el campo 'image'");
  return ProductService.addImage(req.params.id as string, req.file.buffer, req.body.alt);
}, () => 201);

export const removeImage = handle((req) => ProductService.removeImage(req.params.id as string));
