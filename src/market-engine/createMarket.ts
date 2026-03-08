/**
 * Market creation - parses YAML, validates, and prepares for Polymarket submission.
 */

import { readFileSync } from "node:fs";
import yaml from "js-yaml";
import type { MarketDefinition } from "../types/market.js";
import { validateMarket } from "./validateMarket.js";
import { logger } from "../utils/logger.js";

export interface CreateMarketInput {
  yamlPath?: string;
  definition?: MarketDefinition;
}

export interface CreateMarketResult {
  success: boolean;
  market_id?: string;
  definition: MarketDefinition;
  errors?: string[];
}

export function loadMarketFromYaml(path: string): MarketDefinition {
  const content = readFileSync(path, "utf-8");
  const parsed = yaml.load(content);
  if (!parsed || typeof parsed !== "object") {
    throw new Error(`Invalid YAML at ${path}`);
  }
  return parsed as MarketDefinition;
}

export function createMarket(input: CreateMarketInput): CreateMarketResult {
  let definition: MarketDefinition;

  if (input.definition) {
    definition = input.definition;
  } else if (input.yamlPath) {
    definition = loadMarketFromYaml(input.yamlPath);
  } else {
    throw new Error("Either yamlPath or definition must be provided");
  }

  const validation = validateMarket(definition);
  if (!validation.valid) {
    logger.error("Market validation failed", { errors: validation.errors });
    return {
      success: false,
      definition,
      errors: validation.errors,
    };
  }

  logger.info("Market validated successfully", {
    title: definition.title,
    outcomes: definition.outcomes,
  });

  // Actual Polymarket API submission would happen here via polymarketAPI
  // For now, return success with a placeholder ID (integration submits async)
  return {
    success: true,
    market_id: `draft-${Date.now()}`,
    definition,
  };
}
