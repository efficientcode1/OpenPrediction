#!/usr/bin/env npx tsx
/**
 * CLI: Resolve a market by ID (with definition from YAML or config).
 * Usage: npm run resolve-market -- <market-id> [path-to-market.yaml]
 */

import { resolveMarket } from "../src/market-engine/resolveMarket.js";
import { loadMarketFromYaml } from "../src/market-engine/createMarket.js";
import { logger } from "../src/utils/logger.js";

const marketId = process.argv[2];
const yamlPath = process.argv[3];

if (!marketId) {
  console.error("Usage: npm run resolve-market -- <market-id> [path-to-market.yaml]");
  process.exit(1);
}

async function main() {
  let definition;
  if (yamlPath) {
    definition = loadMarketFromYaml(yamlPath);
  } else {
    // Fallback: use fed-rate example for demo
    definition = loadMarketFromYaml("markets/examples/fed-rate-market.yaml");
  }

  const result = await resolveMarket({ market_id: marketId, definition });

  if (!result.success) {
    console.error("Resolution failed:", result.error);
    process.exit(1);
  }

  console.log("Market resolved:");
  console.log("  Outcome:", result.outcome);
  if (result.proof) {
    console.log("  Resolved at:", result.proof.resolved_at);
    console.log("  Sources:", result.proof.sources.map((s) => `${s.name}: ${s.value}`).join(", "));
  }

  logger.info("Market resolved via CLI", {
    market_id: marketId,
    outcome: result.outcome,
  });
}

main().catch((err) => {
  console.error("Error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
