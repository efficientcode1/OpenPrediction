/**
 * Governance voting and quorum.
 */

import type { Proposal } from "./proposalSystem.js";

const DEFAULT_QUORUM = 2 / 3; // 2/3 of active reviewers

export interface Vote {
  proposal_id: string;
  voter: string;
  support: boolean; // true = for, false = against
  timestamp: string;
}

export function castVote(
  proposal: Proposal,
  voter: string,
  support: boolean
): Proposal {
  if (proposal.status !== "active") {
    throw new Error(`Proposal ${proposal.id} is not active for voting`);
  }

  const now = new Date();
  if (now >= new Date(proposal.voting_ends_at)) {
    throw new Error(`Voting has ended for proposal ${proposal.id}`);
  }

  return {
    ...proposal,
    votes_for: support ? proposal.votes_for + 1 : proposal.votes_for,
    votes_against: !support ? proposal.votes_against + 1 : proposal.votes_against,
  };
}

export function checkQuorum(
  proposal: Proposal,
  totalEligible: number,
  quorumRatio: number = DEFAULT_QUORUM
): boolean {
  const totalVotes = proposal.votes_for + proposal.votes_against;
  const quorum = Math.ceil(totalEligible * quorumRatio);
  return totalVotes >= quorum;
}

export function isPassed(
  proposal: Proposal,
  totalEligible: number,
  quorumRatio: number = DEFAULT_QUORUM
): boolean {
  if (!checkQuorum(proposal, totalEligible, quorumRatio)) return false;
  return proposal.votes_for > proposal.votes_against;
}
