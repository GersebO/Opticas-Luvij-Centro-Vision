import { describe, it, expect, vi, beforeEach } from "vitest";
import sharp from "sharp";
import { randomBytes } from "crypto";
import { MAX_WEBP_BYTES } from "../../../src/utils/image";
import * as ProductService from "../../../src/services/product";
import * as ProductModel from "../../../src/models/product";
import * as storage from "../../../src/utils/storage";
import { ConflictError, NotFoundError, ValidationError } from "../../../src/utils/errors";

vi.mock("../../../src/models/product");
vi.mock("../../../src/utils/storage");

const png = () => sharp({ create: { width: 40, height: 30, channels: 3, background: "#e60000" } }).png().toBuffer();

const input = {
  slug: "clasicos", name: "Clásicos", price: 29990, tag: null, description: "",
  features: [], isActive: true, sortOrder: 1,
};

describe("ProductService", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(storage.saveImage).mockResolvedValue("/uploads/a.webp");
  });

  it("propaga AP409 (slug repetido) como ConflictError", async () => {
    vi.mocked(ProductModel.upsert).mockRejectedValue(new ConflictError("slug repetido"));
    await expect(ProductService.upsert(input)).rejects.toBeInstanceOf(ConflictError);
  });

  it("propaga AP404 como NotFoundError", async () => {
    vi.mocked(ProductModel.getBySlug).mockRejectedValue(new NotFoundError());
    await expect(ProductService.getBySlug("nada")).rejects.toBeInstanceOf(NotFoundError);
  });

  it("guarda la foto convertida a WebP", async () => {
    await ProductService.addImage("id-1", await png(), "Frente");
    const saved = vi.mocked(storage.saveImage).mock.calls[0][0];
    expect((await sharp(saved).metadata()).format).toBe("webp");
    expect(ProductModel.insertImage).toHaveBeenCalledWith("id-1", "/uploads/a.webp", "Frente");
  });

  it.each(["jpeg", "png", "webp"] as const)("reduce una foto %s grande y ruidosa a menos de 200 KB", async (format) => {
    const raw = { width: 1800, height: 1200, channels: 3 as const };
    const noisy = await sharp(randomBytes(raw.width * raw.height * 3), { raw }).toFormat(format, { quality: 95 }).toBuffer();
    expect(noisy.length).toBeGreaterThan(MAX_WEBP_BYTES);
    await ProductService.addImage("id-1", noisy, "");
    const saved = vi.mocked(storage.saveImage).mock.calls[0][0];
    expect(saved.length).toBeLessThanOrEqual(MAX_WEBP_BYTES);
    expect((await sharp(saved).metadata()).format).toBe("webp");
  }, 30_000);

  it("delega lecturas, borrado y fotos en el model", async () => {
    await ProductService.getAll(); await ProductService.getPublic(); await ProductService.getById("1");
    await ProductService.remove("1"); await ProductService.removeImage("2");
    expect(ProductModel.removeImage).toHaveBeenCalledWith("2");
  });

  it("rechaza un archivo que no es imagen sin guardarlo", async () => {
    await expect(ProductService.addImage("id-1", Buffer.from("hola"), "")).rejects.toBeInstanceOf(ValidationError);
    expect(storage.saveImage).not.toHaveBeenCalled();
  });

  it("rechaza un formato no permitido (GIF)", async () => {
    const gif = await sharp(await png()).gif().toBuffer();
    await expect(ProductService.addImage("id-1", gif, "")).rejects.toThrow("JPG, PNG o WebP");
  });

  it("borra el archivo si la BD rechaza la foto", async () => {
    vi.mocked(ProductModel.insertImage).mockRejectedValue(new NotFoundError("Producto no encontrado"));
    await expect(ProductService.addImage("id-1", await png(), "")).rejects.toBeInstanceOf(NotFoundError);
    expect(storage.deleteImage).toHaveBeenCalledWith("/uploads/a.webp");
  });
});
