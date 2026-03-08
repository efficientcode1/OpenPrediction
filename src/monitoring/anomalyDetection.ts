/**
 * Anomaly detection - price deviations from expected distributions.
 */

import { logger } from "../utils/logger.js";

export interface PriceSnapshot {
  market_id: string;
  outcome: string;
  price: number;
  timestamp: string;
}

export interface AnomalyAlert {
  market_id: string;
  type: "price_deviation" | "sudden_move";

  message: string;
  severity: "warn" | "error";
}

/**
 * Detect sudden price moves (e.g., >20% in short period).
 * In production: compare to historical series.
 */
export function detectSuddenMove(
  marketId: string,
  currentPrice: number,
  previousPrice: number,
  threshold: number = 0.2
): AnomalyAlert | null {
  if (previousPrice <= 0) return null;
  const change = Math.abs(currentPrice - previousPrice) / previousPrice;
  if (change >= threshold) {
    return {
      market_id: marketId,
      type: "sudden_move",
      message: `Price moved ${(change * 100).toFixed(1)}% (${previousPrice} → ${currentPrice})`,
      severity: change >= 0.5 ? "error" : "warn",
    };
  }
  return null;
}

/**
 * Detect price outside valid [0, 1] range (invalid data).
 */
export function detectInvalidPrice(
  marketId: string,
  price: number
): AnomalyAlert | null {
  if (price < 0 || price > 1) {
    return {
      market_id: marketId,
      type: "price_deviation",
      message: `Invalid price ${price} (expected 0-1)`,
      severity: "error",
    };
  }
  return null;
}

export function runAnomalyChecks(
  marketId: string,
  currentPrice: number,
  previousPrice?: number
): AnomalyAlert[] {
  const alerts: AnomalyAlert[] = [];

  const invalid = detectInvalidPrice(marketId, currentPrice);
  if (invalid) alerts.push(invalid);

  if (previousPrice !== undefined) {
    const sudden = detectSuddenMove(marketId, currentPrice, previousPrice);
    if (sudden) alerts.push(sudden);
  }

  if (alerts.length > 0) {
    logger.warn("Anomaly alerts", { marketId, alerts });
  }

  return alerts;
}
