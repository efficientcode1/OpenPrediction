import { describe, it, expect } from "vitest";
import {
  detectSelfTrades,
  detectWashTrading,
  createManipulationAlerts,
} from "../../src/monitoring/manipulationDetection.js";
import type { SubgraphTrade } from "../../src/integrations/subgraph.js";

const addr1 = "0x1111111111111111111111111111111111111111";
const addr2 = "0x2222222222222222222222222222222222222222";

describe("manipulationDetection", () => {
  it("detects self-trades", () => {
    const trades: SubgraphTrade[] = [
      { id: "1", maker: addr1, taker: addr1, size: "100", price: "0.5", outcome: "Yes", timestamp: "1" },
    ];
    const self = detectSelfTrades(trades);
    expect(self).toHaveLength(1);
  });

  it("ignores non-self-trades", () => {
    const trades: SubgraphTrade[] = [
      { id: "1", maker: addr1, taker: addr2, size: "100", price: "0.5", outcome: "Yes", timestamp: "1" },
    ];
    const self = detectSelfTrades(trades);
    expect(self).toHaveLength(0);
  });

  it("detects wash trading pairs", () => {
    const trades: SubgraphTrade[] = Array(15)
      .fill(null)
      .map((_, i) => ({
        id: String(i),
        maker: i % 2 === 0 ? addr1 : addr2,
        taker: i % 2 === 0 ? addr2 : addr1,
        size: "10",
        price: "0.5",
        outcome: "Yes",
        timestamp: String(i),
      }));
    const pairs = detectWashTrading(trades);
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs[0]!.count).toBe(15);
  });

  it("creates alerts for self-trades", () => {
    const trades: SubgraphTrade[] = [
      { id: "1", maker: addr1, taker: addr1, size: "100", price: "0.5", outcome: "Yes", timestamp: "1" },
    ];
    const alerts = createManipulationAlerts("cond1", trades);
    expect(alerts.some((a) => a.type === "self_trade")).toBe(true);
  });
});
