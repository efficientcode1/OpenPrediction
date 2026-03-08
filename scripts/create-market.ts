#!/usr/bin/env npx tsx
/**
 * CLI: Create a market from YAML file.
 * Usage: npm run create-market -- markets/examples/fed-rate-market.yaml
 */

import { createMarket } from "../src/market-engine/createMarket.js";
import { logger } from "../src/utils/logger.js";

const yamlPath = process.argv[2];
if (!yamlPath) {
  console.error("Usage: npm run create-market -- <path-to-market.yaml>");
  process.exit(1);
}

try {
  const result = createMarket({ yamlPath });

  if (!result.success) {
    console.error("Market creation failed:");
    for (const err of result.errors ?? []) {
      console.error("  -", err);
    }
    process.exit(1);
  }

  console.log("Market validated successfully:");
  console.log("  Title:", result.definition.title);
  console.log("  Outcomes:", result.definition.outcomes.join(", "));
  console.log("  Deadline:", result.definition.resolution_deadline);
  if (result.market_id) {
    console.log("  Market ID:", result.market_id);
  }

  logger.info("Market created", {
    market_id: result.market_id,
    title: result.definition.title,
  });
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error("Error:", msg);
  process.exit(1);
}
