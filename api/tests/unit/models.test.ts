import { describe, it, expect, vi, beforeEach } from "vitest";
import { dbQuery } from "../../src/utils/database";
import * as Product from "../../src/models/product";
import * as Promotion from "../../src/models/promotion";
import * as Store from "../../src/models/store";
import * as Event from "../../src/models/event";
import * as User from "../../src/models/user";
import { upsertProductSchema } from "../../src/schemas/product";
import { eventSummarySchema } from "../../src/schemas/event";

const date = new Date();

describe("models → stored functions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(dbQuery).mockResolvedValue({ blacklisted: false });
  });

  it.each([
    ["product_get_all", () => Product.getAll()],
    ["product_get_public", () => Product.getPublic()],
    ["product_get_by_id", () => Product.getById("1")],
    ["product_get_by_slug", () => Product.getBySlug("a")],
    ["product_delete_by_id", () => Product.remove("1")],
    ["product_image_insert", () => Product.insertImage("1", "u", "a")],
    ["product_image_delete_by_id", () => Product.removeImage("1")],
    ["promotion_get_all", () => Promotion.getAll()],
    ["promotion_get_active", () => Promotion.getActive()],
    ["promotion_upsert", () => Promotion.upsert({ title: "t", subtitle: "", conditions: "", price: 1, startsAt: null, endsAt: null, isActive: true })],
    ["store_get", () => Store.get()],
    ["store_upsert", () => Store.upsert({ address: "a", unit: "", mall: "", city: "", phone: "1", whatsapp: "56900000000", schedule: null, instagramUrl: null, facebookUrl: null })],
    ["event_register", () => Event.register({ type: "detail_open", origin: "link", slug: null })],
    ["event_get_summary", () => Event.getSummary("2026-01-01", "2026-01-02")],
    ["user_get_by_email", () => User.getByEmail("a")],
    ["user_get_active_by_id", () => User.getActiveById("1")],
    ["user_refresh_token_insert", () => User.insertRefreshToken("1", "h", date)],
    ["user_refresh_token_get_by_hash", () => User.getRefreshTokenByHash("h")],
    ["user_refresh_token_revoke", () => User.revokeRefreshToken("1")],
    ["user_refresh_tokens_revoke_all", () => User.revokeAllRefreshTokens("1")],
    ["token_blacklist_insert", () => User.blacklistToken("j", "1", date)],
    ["token_blacklist_exists", () => User.isTokenBlacklisted("j")],
    ["user_upsert", () => User.upsert(null, "a", "admin", "h", true)],
    ["auth_tokens_cleanup", () => User.cleanupTokens()],
  ])("%s", async (fn, call) => {
    await call();
    expect(vi.mocked(dbQuery).mock.calls[0][0]).toContain(`app.${fn}(`);
  });

  it("envía las características como jsonb", async () => {
    await Product.upsert(upsertProductSchema.parse({ slug: "a", name: "A", price: 1, features: ["x"] }));
    expect(vi.mocked(dbQuery).mock.calls[0][1]).toContain('["x"]');
  });

  it("rechaza fechas imposibles", () => {
    expect(eventSummarySchema.safeParse({ from: "2026-02-31" }).success).toBe(false);
    expect(eventSummarySchema.safeParse({ from: "2026-02-28" }).success).toBe(true);
  });
});
