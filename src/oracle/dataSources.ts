/**
 * Data source adapters for oracle aggregation.
 * Each adapter fetches from a named source and returns structured result.
 */

import { hashSourceResponse } from "../utils/hashing.js";

export interface SourceResult {
  name: string;
  url?: string;
  value: string;
  hash: string;
  fetched_at: string;
}

export interface DataSourceAdapter {
  name: string;
  weight: number;
  fetch(marketContext: { resolution_criteria: string; outcomes: string[] }): Promise<SourceResult>;
}

/**
 * Mock HTTP fetcher - in production, replace with actual API clients.
 * For Fed, Bloomberg, Reuters - use their respective APIs or proxies.
 */
export async function fetchUrl(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { "User-Agent": "OpenPrediction-Oracle/1.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.text();
}

/**
 * Generic HTTP source adapter - fetches URL and parses for outcome.
 * Production: use source-specific parsers (e.g., Fed JSON, Bloomberg API).
 */
export function createHttpSource(
  name: string,
  url: string,
  weight: number,
  parser: (body: string, outcomes: string[]) => string
): DataSourceAdapter {
  return {
    name,
    weight,
    async fetch(marketContext) {
      const body = await fetchUrl(url);
      const value = parser(body, marketContext.outcomes);
      const hash = hashSourceResponse(body);
      return {
        name,
        url,
        value,
        hash,
        fetched_at: new Date().toISOString(),
      };
    },
  };
}

/**
 * Placeholder parser - looks for outcome keywords in body.
 * Production: implement source-specific logic (e.g., Fed rate decision parsing).
 */
export function simpleKeywordParser(body: string, outcomes: string[]): string {
  const lower = body.toLowerCase();
  for (const outcome of outcomes) {
    if (lower.includes(outcome.toLowerCase())) {
      return outcome;
    }
  }
  return outcomes[0]!; // Default to first outcome if no match (conservative)
}
