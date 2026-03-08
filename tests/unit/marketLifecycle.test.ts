import { describe, it, expect } from "vitest";
import { createLifecycle, transition, canTransition } from "../../src/market-engine/marketLifecycle.js";
import type { MarketDefinition } from "../../src/types/market.js";

const def: MarketDefinition = {
  title: "Test",
  outcomes: ["Yes", "No"],
  resolution_source: "https://example.com",
  resolution_criteria: "Test",
  oracle_sources: ["Example"],
  resolution_deadline: "2026-12-31T00:00:00Z",
};

describe("marketLifecycle", () => {
  it("creates draft lifecycle", () => {
    const lc = createLifecycle("m1", def);
    expect(lc.status).toBe("draft");
    expect(lc.market_id).toBe("m1");
  });

  it("allows draft -> pending", () => {
    expect(canTransition("draft", "pending")).toBe(true);
    const lc = createLifecycle("m1", def);
    const next = transition(lc, "pending");
    expect(next.status).toBe("pending");
  });

  it("allows active -> resolved", () => {
    const lc = createLifecycle("m1", def);
    let next = transition(lc, "pending");
    next = transition(next, "active");
    next = transition(next, "resolved", "Yes");
    expect(next.status).toBe("resolved");
    expect(next.outcome).toBe("Yes");
    expect(next.resolved_at).toBeDefined();
  });

  it("rejects invalid transition", () => {
    expect(canTransition("draft", "resolved")).toBe(false);
    const lc = createLifecycle("m1", def);
    expect(() => transition(lc, "resolved")).toThrow("Invalid transition");
  });
});
