/**
 * Polygon network client for contract reads and RPC.
 * Chain ID 137 (Polygon mainnet).
 */

export const POLYGON_CHAIN_ID = 137;

export const POLYMARKET_ADDRESSES = {
  USDCe: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
  CTF: "0x4D97DCd97eC945f40cF65F87097ACe5EA0476045",
  CTF_EXCHANGE: "0x4bFb41d5B3570DeFd03C39a9A4D8dE6Bd8B8982E",
  NEG_RISK_CTF_EXCHANGE: "0xC5d563A36AE78145C45a50134d48A1215220f80a",
  NEG_RISK_ADAPTER: "0xd91E80cF2E7be2e162c6513ceD06f1dD0dA35296",
} as const;

export function getRpcUrl(): string {
  const url = process.env.POLYGON_RPC_URL;
  if (!url) {
    throw new Error("POLYGON_RPC_URL environment variable is required");
  }
  return url;
}

/**
 * Validate we're on Polygon mainnet.
 */
export function assertPolygonMainnet(chainId: number): void {
  if (chainId !== POLYGON_CHAIN_ID) {
    throw new Error(`Expected chain ID ${POLYGON_CHAIN_ID} (Polygon), got ${chainId}`);
  }
}
