import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import app from "../../../src/app";
import * as ProductService from "../../../src/services/product";
import * as EventService from "../../../src/services/event";
import * as AuthService from "../../../src/services/auth";
import * as jwt from "../../../src/utils/jwt";
import type { UserRole } from "../../../src/interfaces/response";
import { ConflictError, NotFoundError } from "../../../src/utils/errors";

vi.mock("../../../src/services/product");
vi.mock("../../../src/services/event");
vi.mock("../../../src/services/auth");

const auth = (role: UserRole) =>
  `Bearer ${jwt.generateTokenPair({ sub: "user-1", email: "a@b.cl", role }).accessToken}`;

const product = { slug: "nuevo", name: "Nuevo", price: 1000 };

describe("Rutas del catálogo", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(AuthService.isTokenRevoked).mockResolvedValue(false);
    vi.mocked(ProductService.getPublic).mockResolvedValue([]);
  });

  it("200 en el catálogo público sin sesión", async () => {
    const res = await request(app).get("/api/v1/products/getPublic");
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ success: true, data: [] });
  });

  it("401 al administrar sin sesión", async () => {
    expect((await request(app).get("/api/v1/products/getAll")).status).toBe(401);
    expect((await request(app).post("/api/v1/products/upsert").send(product)).status).toBe(401);
    expect((await request(app).post("/api/v1/store/upsert").send({})).status).toBe(401);
    expect((await request(app).get("/api/v1/events/getSummary")).status).toBe(401);
  });

  it("403 cuando un editor intenta eliminar o un viewer editar", async () => {
    expect((await request(app).delete("/api/v1/products/remove/x").set("Authorization", auth("editor"))).status).toBe(403);
    expect((await request(app).post("/api/v1/products/upsert").set("Authorization", auth("viewer")).send(product)).status).toBe(403);
  });

  it("400 con precio 0 y detalle por campo", async () => {
    const res = await request(app).post("/api/v1/products/upsert").set("Authorization", auth("admin")).send({ ...product, price: 0 });
    expect(res.status).toBe(400);
    expect(res.body.details[0].field).toBe("price");
  });

  it("201 al crear, 409 con slug repetido, 404 si no existe", async () => {
    vi.mocked(ProductService.upsert).mockResolvedValueOnce({} as never).mockRejectedValueOnce(new ConflictError("repetido"));
    vi.mocked(ProductService.getBySlug).mockRejectedValue(new NotFoundError("Producto no encontrado"));
    const send = () => request(app).post("/api/v1/products/upsert").set("Authorization", auth("admin")).send(product);
    expect((await send()).status).toBe(201);
    expect((await send()).status).toBe(409);
    expect((await request(app).get("/api/v1/products/getBySlug/nada")).status).toBe(404);
  });

  it("400 al subir una foto de más de 5 MB o sin archivo", async () => {
    const url = "/api/v1/products/uploadImage/id-1";
    const big = await request(app).post(url).set("Authorization", auth("admin")).attach("image", Buffer.alloc(5 * 1024 * 1024 + 1), "a.jpg");
    expect(big.status).toBe(400);
    expect(big.body.error).toContain("5 MB");
    expect((await request(app).post(url).set("Authorization", auth("admin")).field("alt", "x")).status).toBe(400);
  });

  it("rechaza datos personales en un evento y limita la frecuencia (429)", async () => {
    const send = (body: object) => request(app).post("/api/v1/events/register").send(body);
    expect((await send({ type: "detail_open", origin: "catalog", email: "a@b.cl" })).status).toBe(400);
    vi.mocked(EventService.register).mockResolvedValue({ id: "1" });
    let status = 0;
    for (let i = 0; i < 65 && status !== 429; i++) status = (await send({ type: "detail_open", origin: "catalog" })).status;
    expect(status).toBe(429);
  });
});
