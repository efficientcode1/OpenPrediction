/**
 * Market validation engine.
 * Ensures markets meet clarity, verifiability, and non-manipulability standards.
 */

import Ajv from "ajv";
import addFormats from "ajv-formats";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { MarketDefinition } from "../types/market.js";

const AMBIGUOUS_WORDS = [
  "soon",
  "significant",
  "major",
  "substantial",
  "likely",
  "probably",
  "maybe",
  "approximately",
  "around",
  "roughly",
  "somewhat",
  "fairly",
];

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function loadSchema() {
  const schemaPath = join(process.cwd(), "markets", "schemas", "market.schema.json");
  const schema = JSON.parse(readFileSync(schemaPath, "utf-8"));
  const ajv = new Ajv({ allErrors: true });
  addFormats(ajv);
  return ajv.compile(schema);
}

const validateSchema = loadSchema();

export function validateMarket(definition: MarketDefinition): ValidationResult {
  const errors: string[] = [];

  // Schema validation
  const valid = validateSchema(definition);
  if (!valid && validateSchema.errors) {
    for (const err of validateSchema.errors) {
      errors.push(`Schema: ${err.instancePath} ${err.message ?? ""}`);
    }
  }

  // Clarity: no ambiguous wording
  const text = `${definition.title} ${definition.description ?? ""}`.toLowerCase();
  for (const word of AMBIGUOUS_WORDS) {
    if (text.includes(word)) {
      errors.push(`Clarity: Ambiguous word "${word}" found. Use precise language.`);
    }
  }

  // Binary or categorical outcomes
  if (definition.outcomes.length < 2 || definition.outcomes.length > 10) {
    errors.push("Outcomes: Must have 2-10 clearly defined outcomes.");
  }

  // Verifiability: resolution source must be present
  const sources = Array.isArray(definition.resolution_source)
    ? definition.resolution_source
    : [definition.resolution_source];
  if (sources.length === 0 || sources.every((s) => !s || s.trim() === "")) {
    errors.push("Verifiability: At least one resolution_source required.");
  }

  // Time bound
  const deadline = new Date(definition.resolution_deadline);
  if (isNaN(deadline.getTime())) {
    errors.push("resolution_deadline must be valid ISO 8601 date-time.");
  } else if (deadline.getTime() <= Date.now()) {
    errors.push("resolution_deadline must be in the future.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
