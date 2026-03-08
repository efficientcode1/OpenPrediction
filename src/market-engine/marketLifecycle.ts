/**
 * Market lifecycle state machine.
 * States: draft → pending → active → resolved | disputed | invalid
 */

import type { MarketDefinition, MarketLifecycle, MarketStatus } from "../types/market.js";

export function createLifecycle(
  market_id: string,
  definition: MarketDefinition
): MarketLifecycle {
  const now = new Date().toISOString();
  return {
    market_id,
    definition,
    status: "draft",
    created_at: now,
    updated_at: now,
  };
}

const VALID_TRANSITIONS: Partial<Record<MarketStatus, MarketStatus[]>> = {
  draft: ["pending"],
  pending: ["active", "invalid"],
  active: ["resolved", "disputed", "invalid"],
  resolved: [],
  disputed: ["resolved", "invalid"],
  invalid: [],
};

export function canTransition(from: MarketStatus, to: MarketStatus): boolean {
  const allowed = VALID_TRANSITIONS[from];
  if (!allowed) return false;
  return allowed.includes(to);
}

export function transition(
  lifecycle: MarketLifecycle,
  to: MarketStatus,
  outcome?: string
): MarketLifecycle {
  if (!canTransition(lifecycle.status, to)) {
    throw new Error(
      `Invalid transition from ${lifecycle.status} to ${to}`
    );
  }

  const now = new Date().toISOString();
  const updated: MarketLifecycle = {
    ...lifecycle,
    status: to,
    updated_at: now,
  };

  if (to === "resolved" && outcome) {
    updated.resolved_at = now;
    updated.outcome = outcome;
  }

  return updated;
}
