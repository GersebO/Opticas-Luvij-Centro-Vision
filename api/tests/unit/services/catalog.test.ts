import { describe, it, expect, vi, beforeEach } from "vitest";
import * as EventService from "../../../src/services/event";
import * as PromotionService from "../../../src/services/promotion";
import * as StoreService from "../../../src/services/store";
import * as EventModel from "../../../src/models/event";
import * as PromotionModel from "../../../src/models/promotion";
import * as StoreModel from "../../../src/models/store";
import { NotFoundError, ValidationError } from "../../../src/utils/errors";

vi.mock("../../../src/models/event");
vi.mock("../../../src/models/promotion");
vi.mock("../../../src/models/store");

describe("EventService.getSummary", () => {
  beforeEach(() => vi.resetAllMocks());

  it("usa los 30 días que terminan en la fecha pedida", async () => {
    await EventService.getSummary(undefined, "2026-12-30");
    expect(EventModel.getSummary).toHaveBeenCalledWith("2026-12-01", "2026-12-30");
  });

  it("propaga AP422 como ValidationError", async () => {
    vi.mocked(EventModel.getSummary).mockRejectedValue(new ValidationError("rango"));
    await expect(EventService.getSummary("2026-12-02", "2026-12-01")).rejects.toBeInstanceOf(ValidationError);
  });
});

describe("Promotion y Store", () => {
  it("sin promoción vigente → NotFoundError", async () => {
    vi.mocked(PromotionModel.getActive).mockRejectedValue(new NotFoundError());
    await expect(PromotionService.getActive()).rejects.toBeInstanceOf(NotFoundError);
  });

  it("sucursal sin configurar → NotFoundError", async () => {
    vi.mocked(StoreModel.get).mockRejectedValue(new NotFoundError());
    await expect(StoreService.get()).rejects.toBeInstanceOf(NotFoundError);
  });
});
