/**
 * OpenPrediction - Transparent, Verifiable Market Creation Framework for Polymarket
 */

export { createMarket, loadMarketFromYaml } from "./market-engine/createMarket.js";
export { validateMarket } from "./market-engine/validateMarket.js";
export { resolveMarket } from "./market-engine/resolveMarket.js";
export { createLifecycle, transition, canTransition } from "./market-engine/marketLifecycle.js";
export { oracleAggregate } from "./oracle/oracleAggregator.js";
export { monitorLiquidity, createLiquiditySnapshot } from "./monitoring/liquidityMonitor.js";
export { createManipulationAlerts } from "./monitoring/manipulationDetection.js";
export { runAnomalyChecks } from "./monitoring/anomalyDetection.js";
export { aggregateAlerts, emitAlerts } from "./monitoring/alerts.js";
export { fetchMarkets, fetchEvents, fetchMarketBySlug } from "./integrations/polymarketAPI.js";
export { createProposal, activateProposal } from "./governance/proposalSystem.js";
export { castVote, checkQuorum, isPassed } from "./governance/voting.js";
export { createDispute, resolveDispute } from "./governance/disputeResolution.js";
export { logger, setLogLevel } from "./utils/logger.js";
export type { MarketDefinition, MarketLifecycle, MarketStatus, ResolutionProof } from "./types/market.js";
