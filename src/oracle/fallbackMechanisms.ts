/**
 * Fallback and conflict resolution for oracle aggregation.
 */

import type { SourceResult } from "./dataSources.js";
import { logger } from "../utils/logger.js";

export type ConflictResolution = "escalate" | "majority" | "highest_weight";

export interface ConflictResult {
  conflict: true;
  sources: SourceResult[];
  message: string;
}

export function detectConflict(
  results: SourceResult[],
  consensusThreshold: number = 0.8
): ConflictResult | null {
  const valueCounts = new Map<string, number>();
  let totalWeight = 0;

  for (const r of results) {
    const count = (valueCounts.get(r.value) ?? 0) + 1;
    valueCounts.set(r.value, count);
    totalWeight += 1; // Simplified; in production use source weights
  }

  const sorted = [...valueCounts.entries()].sort((a, b) => b[1]! - a[1]!);
  const [topValue, topCount] = sorted[0] ?? ["", 0];
  const agreement = totalWeight > 0 ? topCount / totalWeight : 0;

  if (agreement < consensusThreshold) {
    return {
      conflict: true,
      sources: results,
      message: `Sources disagree: ${[...valueCounts.keys()].join(" vs ")}. Agreement: ${(agreement * 100).toFixed(0)}%`,
    };
  }

  return null;
}

export function escalateConflict(conflict: ConflictResult): void {
  logger.warn("Oracle conflict escalated to governance", {
    message: conflict.message,
    sources: conflict.sources.map((s) => ({ name: s.name, value: s.value })),
  });
  // In production: create governance proposal, notify reviewers
}
