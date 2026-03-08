import { describe, it, expect, vi, beforeEach } from "vitest";
import { oracleAggregate } from "../../src/oracle/oracleAggregator.js";
import type { MarketDefinition } from "../../src/types/market.js";

// Mock fetch for oracle HTTP calls
const mockFetch = vi.fn();
beforeEach(() => {
  vi.stubGlobal("fetch", mockFetch);
});

const def: MarketDefinition = {
  title: "Test",
  outcomes: ["Yes", "No"],
  resolution_source: "https://example.com/source",
  resolution_criteria: "Test",
  oracle_sources: ["Example"],
  resolution_deadline: "2026-12-31T00:00:00Z",
};

describe("oracleAggregate", () => {
  it("returns outcome when sources agree", async () => {
    mockFetch.mockResolvedValue({ ok: true, text: () => "Yes" });
    const r = await oracleAggregate(def);
    expect(r.conflict).toBe(false);
    expect(r.outcome).toBe("Yes");
    expect(r.sources.length).toBeGreaterThan(0);
  });

  it("fetches from resolution_source URL", async () => {
    mockFetch.mockResolvedValue({ ok: true, text: () => "No" });
    await oracleAggregate(def);
    expect(mockFetch).toHaveBeenCalledWith(
      "https://example.com/source",
      expect.any(Object)
    );
  });

  it("throws when no sources succeed", async () => {
    mockFetch.mockRejectedValue(new Error("Network error"));
    await expect(oracleAggregate(def)).rejects.toThrow("No oracle sources");
  });
});
