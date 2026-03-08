#!/usr/bin/env npx tsx
/**
 * Deployment script - validates config and readiness.
 * Usage: npm run deploy
 */

import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { logger } from "../src/utils/logger.js";

function loadConfig(env: string) {
  const path = join(process.cwd(), "config", `${env}.json`);
  if (!existsSync(path)) {
    throw new Error(`Config not found: ${path}`);
  }
  return JSON.parse(readFileSync(path, "utf-8"));
}

function validateEnv() {
  const required = ["POLYGON_RPC_URL"];
  const optional = ["POLYMARKET_API_KEY", "POLYMARKET_SECRET", "POLYMARKET_PASSPHRASE"];

  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing required env: ${key}`);
    }
  }

  for (const key of optional) {
    if (!process.env[key]) {
      logger.warn(`Optional env not set: ${key} (needed for authenticated API)`);
    }
  }
}

function main() {
  const env = process.env.NODE_ENV ?? "default";
  const config = loadConfig(env);
  validateEnv();

  logger.info("Deploy validation passed", {
    env,
    config_keys: Object.keys(config),
  });

  console.log("Deploy validation OK. Config loaded for:", env);
}

main();
