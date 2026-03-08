/**
 * Market resolution - fetches oracle data, determines outcome, submits resolution.
 */

import type { MarketDefinition, ResolutionProof } from "../types/market.js";
import { oracleAggregate } from "../oracle/oracleAggregator.js";
import { logger } from "../utils/logger.js";
import { isPastDeadline } from "../utils/time.js";

export interface ResolveMarketInput {
  market_id: string;
  definition: MarketDefinition;
}

export interface ResolveMarketResult {
  success: boolean;
  outcome?: string;
  proof?: ResolutionProof;
  error?: string;
}

export async function resolveMarket(input: ResolveMarketInput): Promise<ResolveMarketResult> {
  const { market_id, definition } = input;

  if (!isPastDeadline(definition.resolution_deadline)) {
    return {
      success: false,
      error: `Resolution deadline ${definition.resolution_deadline} has not passed`,
    };
  }

  try {
    const result = await oracleAggregate(definition);

    if (result.conflict) {
      logger.warn("Oracle conflict - escalation required", {
        market_id,
        sources: result.sources,
      });
      return {
        success: false,
        error: "Oracle sources conflict; escalation to governance required",
      };
    }

    const outcome = result.outcome;
    if (!outcome || !definition.outcomes.includes(outcome)) {
      return {
        success: false,
        error: `Invalid outcome "${outcome}"; must be one of ${definition.outcomes.join(", ")}`,
      };
    }

    const proof: ResolutionProof = {
      market_id,
      outcome,
      resolved_at: new Date().toISOString(),
      sources: result.sources.map((s) => ({
        name: s.name,
        url: s.url,
        value: s.value,
        hash: s.hash,
        fetched_at: s.fetched_at,
      })),
    };

    logger.info("Market resolved", {
      market_id,
      outcome,
      proof,
    });

    return {
      success: true,
      outcome,
      proof,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logger.error("Resolution failed", { market_id, error: message });
    return {
      success: false,
      error: message,
    };
  }
}
