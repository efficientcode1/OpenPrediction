/**
 * Liquidity monitoring - tracks depth, spread, volume.
 */

import type { GammaMarket } from "../integrations/polymarketAPI.js";
import { logger } from "../utils/logger.js";

export interface LiquiditySnapshot {
  market_id: string;
  liquidity: number;
  volume: number;
  volume_24hr?: number;
  timestamp: string;
}

export interface LiquidityAlert {
  market_id: string;
  type: "low_liquidity" | "volume_spike" | "spread_widening";
  message: string;
  severity: "warn" | "error";
}

const LOW_LIQUIDITY_THRESHOLD = 1000; // USDC
const VOLUME_SPIKE_MULTIPLIER = 5; // 5x average

export function monitorLiquidity(markets: GammaMarket[]): LiquidityAlert[] {
  const alerts: LiquidityAlert[] = [];
  const now = new Date().toISOString();

  for (const m of markets) {
    const liquidity = Number(m.liquidity ?? 0);
    const volume = Number(m.volume ?? 0);
    const volume24 = Number((m as Record<string, unknown>).volume_24hr ?? 0);

    if (liquidity < LOW_LIQUIDITY_THRESHOLD && liquidity > 0) {
      alerts.push({
        market_id: m.condition_id ?? m.id ?? "unknown",
        type: "low_liquidity",
        message: `Liquidity ${liquidity} below threshold ${LOW_LIQUIDITY_THRESHOLD}`,
        severity: "warn",
      });
    }

    // Volume spike: if volume_24hr is 5x+ of typical (simplified: vs volume/30)
    const avgDaily = volume / 30;
    if (avgDaily > 0 && volume24 > avgDaily * VOLUME_SPIKE_MULTIPLIER) {
      alerts.push({
        market_id: m.condition_id ?? m.id ?? "unknown",
        type: "volume_spike",
        message: `24h volume ${volume24} is ${(volume24 / avgDaily).toFixed(1)}x average`,
        severity: "warn",
      });
    }
  }

  if (alerts.length > 0) {
    logger.warn("Liquidity alerts", { count: alerts.length, alerts });
  }

  return alerts;
}

export function createLiquiditySnapshot(market: GammaMarket): LiquiditySnapshot {
  return {
    market_id: market.condition_id ?? market.id ?? "unknown",
    liquidity: Number(market.liquidity ?? 0),
    volume: Number(market.volume ?? 0),
    volume_24hr: Number((market as Record<string, unknown>).volume_24hr ?? 0),
    timestamp: new Date().toISOString(),
  };
}
