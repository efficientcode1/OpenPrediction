/**
 * Governance proposal system.
 */

import { logger } from "../utils/logger.js";

export type ProposalType = "market_approval" | "rule_change" | "oracle_source" | "parameter_change";

export interface Proposal {
  id: string;
  type: ProposalType;
  title: string;
  description: string;
  payload: Record<string, unknown>;
  status: "pending" | "active" | "passed" | "rejected";
  created_at: string;
  voting_ends_at: string;
  votes_for: number;
  votes_against: number;
}

export function createProposal(
  type: ProposalType,
  title: string,
  description: string,
  payload: Record<string, unknown>,
  votingPeriodHours: number = 48
): Proposal {
  const now = new Date();
  const endsAt = new Date(now.getTime() + votingPeriodHours * 60 * 60 * 1000);
  return {
    id: `prop-${Date.now()}`,
    type,
    title,
    description,
    payload,
    status: "pending",
    created_at: now.toISOString(),
    voting_ends_at: endsAt.toISOString(),
    votes_for: 0,
    votes_against: 0,
  };
}

export function activateProposal(proposal: Proposal): Proposal {
  if (proposal.status !== "pending") {
    throw new Error(`Cannot activate proposal in status ${proposal.status}`);
  }
  logger.info("Proposal activated", { id: proposal.id, type: proposal.type });
  return { ...proposal, status: "active" };
}
