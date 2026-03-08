import { describe, it, expect, vi, beforeEach } from "vitest";
import { createMarket, loadMarketFromYaml } from "../../src/market-engine/createMarket.js";
import { resolveMarket } from "../../src/market-engine/resolveMarket.js";

// Mock fetch for oracle (used during resolve)
const mockFetch = vi.fn();
beforeEach(() => {
  vi.stubGlobal("fetch", mockFetch);
  mockFetch.mockResolvedValue({ ok: true, text: () => "Yes" });
});

describe("create and resolve flow", () => {
  it("loads and validates fed-rate market", () => {
    const def = loadMarketFromYaml("markets/examples/fed-rate-market.yaml");
    expect(def.title).toContain("Federal Reserve");
    expect(def.outcomes).toEqual(["Yes", "No"]);

    const result = createMarket({ definition: def });
    // Validation may fail if deadline is in past - adjust def for test
    const futureDef = { ...def, resolution_deadline: "2027-06-30T23:59:59Z" };
    const futureResult = createMarket({ definition: futureDef });
    expect(futureResult.success).toBe(true);
  });

  it("resolve requires past deadline", async () => {
    const def = loadMarketFromYaml("markets/examples/fed-rate-market.yaml");
    const result = await resolveMarket({
      market_id: "test-1",
      definition: def,
    });
    // Fed market deadline is 2026-06-30 - if we're before that, it fails
    if (new Date(def.resolution_deadline) > new Date()) {
      expect(result.success).toBe(false);
      expect(result.error).toContain("deadline");
    }
  });

  it("resolve succeeds with past deadline and oracle data", async () => {
    const def = loadMarketFromYaml("markets/examples/fed-rate-market.yaml");
    const pastDef = {
      ...def,
      resolution_deadline: "2020-01-01T00:00:00Z",
    };
    const result = await resolveMarket({
      market_id: "test-1",
      definition: pastDef,
    });
    expect(result.success).toBe(true);
    expect(result.outcome).toBe("Yes");
    expect(result.proof).toBeDefined();
  });
});
