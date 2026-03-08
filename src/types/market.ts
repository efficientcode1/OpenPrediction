/**
 * Core market types used across the framework.
 */

export interface MarketDefinition {
  title: string;
  description?: string;
  outcomes: string[];
  resolution_source: string | string[];
  resolution_criteria: string;
  oracle_sources: string[];
  resolution_deadline: string;
  dispute_window?: string;
  creator_metadata?: {
    name?: string;
    contact?: string;
    reputation_id?: string;
  };
  tags?: string[];
}

export type MarketStatus = "draft" | "pending" | "active" | "resolved" | "disputed" | "invalid";

export interface MarketLifecycle {
  market_id: string;
  definition: MarketDefinition;
  status: MarketStatus;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
  outcome?: string;
}

export interface ResolutionProof {
  market_id: string;
  outcome: string;
  resolved_at: string;
  sources: Array<{
    name: string;
    url?: string;
    value: string;
    hash: string;
    fetched_at: string;
  }>;
  conflict_resolution?: string;
}
