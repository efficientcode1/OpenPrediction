/**
 * Multi-source oracle aggregation.
 * Combines data from multiple sources with weighting and conflict detection.
 */

import type { MarketDefinition } from "../types/market.js";
import type { SourceResult } from "./dataSources.js";
import { detectConflict, escalateConflict } from "./fallbackMechanisms.js";
import { createHttpSource, simpleKeywordParser } from "./dataSources.js";

const SOURCE_WEIGHTS: Record<string, number> = {
  "Federal Reserve": 1.0,
  "Congress (official certification)": 1.0,
  "OpenAI (official)": 1.0,
  Bloomberg: 0.9,
  Reuters: 0.9,
  "Associated Press": 0.9,
  TechCrunch: 0.8,
  "League Official": 1.0,
  ESPN: 0.8,
};

function getWeight(name: string): number {
  return SOURCE_WEIGHTS[name] ?? 0.5;
}

/**
 * Resolve sources from market definition to fetch URLs.
 * In production: map oracle_sources to actual API endpoints.
 */
function getSourceUrls(definition: MarketDefinition): Array<{ name: string; url: string }> {
  const urls: Array<{ name: string; url: string }> = [];
  const raw = Array.isArray(definition.resolution_source)
    ? definition.resolution_source
    : [definition.resolution_source];

  for (let i = 0; i < definition.oracle_sources.length; i++) {
    const name = definition.oracle_sources[i]!;
    const url = raw[i] ?? raw[0];
    if (url && typeof url === "string" && url.startsWith("http")) {
      urls.push({ name, url });
    }
  }

  if (urls.length === 0) {
    // Fallback: use first resolution_source for first oracle_source
    const firstUrl = raw.find((u) => typeof u === "string" && u.startsWith("http"));
    const firstSource = definition.oracle_sources[0];
    if (firstUrl && firstSource) {
      urls.push({ name: firstSource, url: firstUrl });
    }
  }

  return urls;
}

export interface OracleAggregateResult {
  outcome: string | null;
  conflict: boolean;
  sources: SourceResult[];
}

export async function oracleAggregate(definition: MarketDefinition): Promise<OracleAggregateResult> {
  const sourceUrls = getSourceUrls(definition);
  const results: SourceResult[] = [];

  const marketContext = {
    resolution_criteria: definition.resolution_criteria,
    outcomes: definition.outcomes,
  };

  for (const { name, url } of sourceUrls) {
    try {
      const adapter = createHttpSource(name, url, getWeight(name), simpleKeywordParser);
      const result = await adapter.fetch(marketContext);
      results.push(result);
    } catch (err) {
      // Log but continue with other sources
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`Oracle source ${name} failed: ${message}`);
    }
  }

  if (results.length === 0) {
    throw new Error("No oracle sources could be fetched");
  }

  const conflict = detectConflict(results);
  if (conflict) {
    escalateConflict(conflict);
    return {
      outcome: null,
      conflict: true,
      sources: results,
    };
  }

  // Weighted majority
  const weighted: Record<string, number> = {};
  for (const r of results) {
    const w = getWeight(r.name);
    weighted[r.value] = (weighted[r.value] ?? 0) + w;
  }

  const winner = Object.entries(weighted).sort((a, b) => b[1]! - a[1]!)[0];
  const outcome = winner?.[0] ?? results[0]!.value;

  return {
    outcome,
    conflict: false,
    sources: results,
  };
}
