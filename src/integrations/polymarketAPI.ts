/**
 * Polymarket API integration.
 * Gamma API for markets/events; CLOB for orders (when needed).
 */

const GAMMA_BASE = "https://gamma-api.polymarket.com";

export interface GammaMarket {
  id?: string;
  question?: string;
  condition_id?: string;
  slug?: string;
  resolution_source?: string;
  end_date_iso?: string;
  volume?: number;
  liquidity?: number;
  active?: boolean;
  closed?: boolean;
  [key: string]: unknown;
}

export interface GammaEvent {
  id?: string;
  slug?: string;
  title?: string;
  markets?: GammaMarket[];
  [key: string]: unknown;
}

export async function fetchMarkets(params: {
  slug?: string;
  tag_id?: string;
  active?: boolean;
  closed?: boolean;
  limit?: number;
  offset?: number;
}): Promise<GammaMarket[]> {
  const search = new URLSearchParams();
  if (params.slug) search.set("slug", params.slug);
  if (params.tag_id) search.set("tag_id", params.tag_id);
  if (params.active !== undefined) search.set("active", String(params.active));
  if (params.closed !== undefined) search.set("closed", String(params.closed));
  if (params.limit) search.set("limit", String(params.limit));
  if (params.offset) search.set("offset", String(params.offset));

  const url = `${GAMMA_BASE}/markets?${search}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Gamma API error: ${res.status} ${await res.text()}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data : [data];
}

export async function fetchEvents(params: {
  slug?: string;
  tag_id?: string;
  active?: boolean;
  closed?: boolean;
  limit?: number;
  offset?: number;
}): Promise<GammaEvent[]> {
  const search = new URLSearchParams();
  if (params.slug) search.set("slug", params.slug);
  if (params.tag_id) search.set("tag_id", params.tag_id);
  if (params.active !== undefined) search.set("active", String(params.active));
  if (params.closed !== undefined) search.set("closed", String(params.closed));
  if (params.limit) search.set("limit", String(params.limit));
  if (params.offset) search.set("offset", String(params.offset));

  const url = `${GAMMA_BASE}/events?${search}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Gamma API error: ${res.status} ${await res.text()}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data : [data];
}

export async function fetchMarketBySlug(slug: string): Promise<GammaMarket | null> {
  const markets = await fetchMarkets({ slug, limit: 1 });
  return markets[0] ?? null;
}
