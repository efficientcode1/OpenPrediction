/**
 * Hashing utilities for data provenance and verification.
 * All resolution sources must be hashed for audit.
 */

import { createHash } from "node:crypto";

export function sha256(data: string | Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

export function hashSourceResponse(response: string): string {
  return `sha256:${sha256(response)}`;
}

export function verifyHash(data: string, expectedHash: string): boolean {
  if (!expectedHash.startsWith("sha256:")) {
    throw new Error("Invalid hash format; expected sha256:...");
  }
  const computed = sha256(data);
  const expected = expectedHash.replace(/^sha256:/, "");
  return computed === expected;
}
