/**
 * Dispute resolution for market resolution challenges.
 */

import { logger } from "../utils/logger.js";

export type DisputeStatus = "open" | "under_review" | "resolved" | "rejected";

export interface Dispute {
  id: string;
  market_id: string;
  resolution_id: string;
  challenger: string;
  reason: string;
  evidence?: string[];
  status: DisputeStatus;
  created_at: string;
  resolved_at?: string;
  resolution_decision?: "uphold" | "overturn";
  resolution_rationale?: string;
}

export function createDispute(
  market_id: string,
  resolution_id: string,
  challenger: string,
  reason: string,
  evidence?: string[]
): Dispute {
  const now = new Date().toISOString();
  return {
    id: `dispute-${Date.now()}`,
    market_id,
    resolution_id,
    challenger,
    reason,
    evidence,
    status: "open",
    created_at: now,
  };
}

export function resolveDispute(
  dispute: Dispute,
  decision: "uphold" | "overturn",
  rationale: string
): Dispute {
  if (dispute.status !== "open" && dispute.status !== "under_review") {
    throw new Error(`Dispute ${dispute.id} cannot be resolved in status ${dispute.status}`);
  }

  const now = new Date().toISOString();
  logger.info("Dispute resolved", {
    dispute_id: dispute.id,
    market_id: dispute.market_id,
    decision,
    rationale,
  });

  return {
    ...dispute,
    status: "resolved",
    resolved_at: now,
    resolution_decision: decision,
    resolution_rationale: rationale,
  };
}
