#!/usr/bin/env npx tsx
/**
 * CLI: Monitor active markets for liquidity and manipulation.
 * Usage: npm run monitor-markets
 */

import { fetchEvents } from "../src/integrations/polymarketAPI.js";
import { monitorLiquidity } from "../src/monitoring/liquidityMonitor.js";
import { aggregateAlerts, emitAlerts, notifyCritical } from "../src/monitoring/alerts.js";
import { logger } from "../src/utils/logger.js";

async function main() {
  console.log("Fetching active markets...");

  const events = await fetchEvents({
    active: true,
    closed: false,
    limit: 50,
  });

  const markets = events.flatMap((e) => e.markets ?? []).filter(Boolean);

  if (markets.length === 0) {
    console.log("No active markets found.");
    return;
  }

  console.log(`Monitoring ${markets.length} markets`);

  const liquidityAlerts = monitorLiquidity(markets);
  const allAlerts = [...liquidityAlerts];

  const summary = aggregateAlerts(allAlerts);
  console.log("Alert summary:", JSON.stringify(summary, null, 2));

  emitAlerts(allAlerts);
  notifyCritical(summary);

  if (allAlerts.length === 0) {
    logger.info("No alerts; markets healthy");
  }
}

main().catch((err) => {
  console.error("Error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
