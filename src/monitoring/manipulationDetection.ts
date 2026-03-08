/**
 * Manipulation detection - wash trading, self-trades, spoofing patterns.
 */

import type { SubgraphTrade } from "../integrations/subgraph.js";
import { logger } from "../utils/logger.js";

export interface ManipulationAlert {
  market_id: string;
  type: "wash_trading" | "self_trade" | "spoofing";
  message: string;
  severity: "warn" | "error";
  evidence?: Record<string, unknown>;
}

/**
 * Detect self-trades: same address as maker and taker.
 */
export function detectSelfTrades(trades: SubgraphTrade[]): SubgraphTrade[] {
  return trades.filter((t) => t.maker?.toLowerCase() === t.taker?.toLowerCase());
}

/**
 * Detect wash trading: repeated round-trip between same pair of addresses.
 */
export function detectWashTrading(trades: SubgraphTrade[]): Array<{ a: string; b: string; count: number }> {
  const pairCounts = new Map<string, number>();

  for (const t of trades) {
    const a = (t.maker ?? "").toLowerCase();
    const b = (t.taker ?? "").toLowerCase();
    if (a === b) continue;
    const key = [a, b].sort().join("|");
    pairCounts.set(key, (pairCounts.get(key) ?? 0) + 1);
  }

  const suspicious: Array<{ a: string; b: string; count: number }> = [];
  const WASH_THRESHOLD = 10;

  for (const [key, count] of pairCounts) {
    if (count >= WASH_THRESHOLD) {
      const [a, b] = key.split("|");
      suspicious.push({ a: a!, b: b!, count });
    }
  }

  return suspicious;
}

export function createManipulationAlerts(
  conditionId: string,
  trades: SubgraphTrade[]
): ManipulationAlert[] {
  const alerts: ManipulationAlert[] = [];

  const selfTrades = detectSelfTrades(trades);
  if (selfTrades.length > 0) {
    alerts.push({
      market_id: conditionId,
      type: "self_trade",
      message: `${selfTrades.length} self-trades detected (same maker/taker)`,
      severity: selfTrades.length >= 5 ? "error" : "warn",
      evidence: { count: selfTrades.length, sample: selfTrades.slice(0, 3) },
    });
  }

  const washPairs = detectWashTrading(trades);
  if (washPairs.length > 0) {
    for (const p of washPairs) {
      alerts.push({
        market_id: conditionId,
        type: "wash_trading",
        message: `Wash trading suspected: ${p.count} trades between ${p.a.slice(0, 8)}... and ${p.b.slice(0, 8)}...`,
        severity: "error",
        evidence: p,
      });
    }
  }

  if (alerts.length > 0) {
    logger.warn("Manipulation alerts", { conditionId, alerts });
  }

  return alerts;
}
