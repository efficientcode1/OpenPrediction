/**
 * Verification utilities for oracle data integrity.
 */

import { verifyHash } from "../utils/hashing.js";
import type { SourceResult } from "./dataSources.js";

export function verifySourceResult(data: string, result: SourceResult): boolean {
  return verifyHash(data, result.hash);
}

export function verifyAllHashes(
  results: SourceResult[],
  rawData: Map<string, string>
): boolean {
  for (const r of results) {
    const data = rawData.get(r.name);
    if (!data) return false;
    if (!verifySourceResult(data, r)) return false;
  }
  return true;
}
