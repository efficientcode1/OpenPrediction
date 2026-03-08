/**
 * Alert aggregation and notification.
 */

import type { LiquidityAlert } from "./liquidityMonitor.js";
import type { ManipulationAlert } from "./manipulationDetection.js";
import type { AnomalyAlert } from "./anomalyDetection.js";
import { logger } from "../utils/logger.js";

export type Alert = LiquidityAlert | ManipulationAlert | AnomalyAlert;

export interface AlertSummary {
  total: number;
  by_severity: { warn: number; error: number };
  by_type: Record<string, number>;
}

export function aggregateAlerts(alerts: Alert[]): AlertSummary {
  const by_severity = { warn: 0, error: 0 };
  const by_type: Record<string, number> = {};

  for (const a of alerts) {
    by_severity[a.severity]++;
    const type = "type" in a ? (a as { type: string }).type : "unknown";
    by_type[type] = (by_type[type] ?? 0) + 1;
  }

  return {
    total: alerts.length,
    by_severity,
    by_type,
  };
}

export function emitAlerts(alerts: Alert[]): void {
  for (const a of alerts) {
    const msg = "message" in a ? (a as { message: string }).message : "";
    if (a.severity === "error") {
      logger.error("Alert", { type: (a as { type: string }).type, message: msg, market_id: (a as { market_id: string }).market_id });
    } else {
      logger.warn("Alert", { type: (a as { type: string }).type, message: msg, market_id: (a as { market_id: string }).market_id });
    }
  }
}

// In production: integrate with PagerDuty, Slack, email, etc.
export function notifyCritical(summary: AlertSummary): void {
  if (summary.by_severity.error > 0) {
    logger.error("Critical alerts require attention", summary);
    // await slack.send(...) or similar
  }
}
