/**
 * Polymarket subgraph for on-chain order and trade data.
 * Used by monitoring for liquidity and manipulation detection.
 */

const SUBGRAPH_URL = "https://api.thegraph.com/subgraphs/name/polymarket/matic-markets-3";

export interface SubgraphTrade {
  id: string;
  size: string;
  price: string;
  outcome: string;
  timestamp: string;
  maker: string;
  taker: string;
}

export interface SubgraphOrder {
  id: string;
  size: string;
  price: string;
  outcome: string;
  maker: string;
}

export async function querySubgraph<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(SUBGRAPH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`Subgraph error: ${res.status} ${await res.text()}`);
  }

  const json = (await res.json()) as { data?: T; errors?: Array<{ message: string }> };
  if (json.errors?.length) {
    throw new Error(`Subgraph errors: ${json.errors.map((e) => e.message).join(", ")}`);
  }

  return json.data as T;
}

export async function fetchTradesForMarket(
  conditionId: string,
  limit: number = 100
): Promise<SubgraphTrade[]> {
  const query = `
    query GetTrades($conditionId: String!, $limit: Int!) {
      trades(where: { conditionId: $conditionId }, first: $limit, orderBy: timestamp, orderDirection: desc) {
        id
        size
        price
        outcome
        timestamp
        maker
        taker
      }
    }
  `;
  const result = await querySubgraph<{ trades: SubgraphTrade[] }>(query, {
    conditionId,
    limit,
  });
  return result.trades ?? [];
}
