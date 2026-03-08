import { describe, it, expect } from "vitest";
import { validateMarket } from "../../src/market-engine/validateMarket.js";
import type { MarketDefinition } from "../../src/types/market.js";

const validMarket: MarketDefinition = {
  title: "Will the Fed cut rates before June 2026?",
  outcomes: ["Yes", "No"],
  resolution_source: "https://federalreserve.gov",
  resolution_criteria: "Official Fed announcement",
  oracle_sources: ["Federal Reserve", "Bloomberg"],
  resolution_deadline: "2026-06-30T23:59:59Z",
};

describe("validateMarket", () => {
  it("accepts valid market", () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    const m = { ...validMarket, resolution_deadline: future.toISOString() };
    const r = validateMarket(m);
    expect(r.valid).toBe(true);
    expect(r.errors).toHaveLength(0);
  });

  it("rejects ambiguous wording", () => {
    const m = { ...validMarket, title: "Will something significant happen soon?" };
    const r = validateMarket(m);
    expect(r.valid).toBe(false);
    expect(r.errors.some((e) => e.includes("Ambiguous"))).toBe(true);
  });

  it("rejects missing resolution source", () => {
    const m = { ...validMarket, resolution_source: [] };
    const r = validateMarket(m);
    expect(r.valid).toBe(false);
    expect(r.errors.some((e) => e.includes("resolution_source") || e.includes("Verifiability"))).toBe(true);
  });

  it("rejects past deadline", () => {
    const m = { ...validMarket, resolution_deadline: "2020-01-01T00:00:00Z" };
    const r = validateMarket(m);
    expect(r.valid).toBe(false);
    expect(r.errors.some((e) => e.includes("future"))).toBe(true);
  });
});
