const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

export type Coin = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number | null;
  low_24h: number | null;
  price_change_24h: number | null;
  price_change_percentage_24h: number | null;
  price_change_percentage_1h_in_currency?: number | null;
  price_change_percentage_7d_in_currency?: number | null;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  atl: number;
  atl_change_percentage: number;
  sparkline_in_7d?: { price: number[] };
  last_updated: string;
};

export type CoinDetail = {
  id: string;
  symbol: string;
  name: string;
  description: { en: string };
  image: { thumb: string; small: string; large: string };
  market_cap_rank: number;
  market_data: {
    current_price: { usd: number };
    market_cap: { usd: number };
    total_volume: { usd: number };
    high_24h: { usd: number };
    low_24h: { usd: number };
    price_change_percentage_24h: number;
    price_change_percentage_7d: number;
    price_change_percentage_30d: number;
    price_change_percentage_1y: number;
    ath: { usd: number };
    ath_change_percentage: { usd: number };
    atl: { usd: number };
    circulating_supply: number;
    total_supply: number | null;
    max_supply: number | null;
  };
  links: {
    homepage: string[];
  };
  categories: string[];
};

export type MarketChart = {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
};

type FetchOpts = {
  revalidate?: number;
};

async function cgFetch<T>(path: string, opts: FetchOpts = {}): Promise<T> {
  const revalidate = opts.revalidate ?? 60;
  const res = await fetch(`${COINGECKO_BASE}${path}`, {
    next: { revalidate },
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(
      `CoinGecko request failed (${res.status} ${res.statusText}) for ${path}`,
    );
  }
  return (await res.json()) as T;
}

export async function getTopCoins(
  perPage: number = 50,
  page: number = 1,
): Promise<Coin[]> {
  const params = new URLSearchParams({
    vs_currency: "usd",
    order: "market_cap_desc",
    per_page: String(perPage),
    page: String(page),
    sparkline: "true",
    price_change_percentage: "1h,24h,7d",
  });
  return cgFetch<Coin[]>(`/coins/markets?${params.toString()}`, {
    revalidate: 60,
  });
}

export async function getCoinDetail(id: string): Promise<CoinDetail> {
  const params = new URLSearchParams({
    localization: "false",
    tickers: "false",
    market_data: "true",
    community_data: "false",
    developer_data: "false",
    sparkline: "false",
  });
  return cgFetch<CoinDetail>(`/coins/${id}?${params.toString()}`, {
    revalidate: 120,
  });
}

export async function getMarketChart(
  id: string,
  days: number | "max" = 7,
): Promise<MarketChart> {
  const params = new URLSearchParams({
    vs_currency: "usd",
    days: String(days),
  });
  return cgFetch<MarketChart>(
    `/coins/${id}/market_chart?${params.toString()}`,
    { revalidate: 300 },
  );
}

export async function getGlobalStats(): Promise<{
  data: {
    active_cryptocurrencies: number;
    markets: number;
    total_market_cap: { usd: number };
    total_volume: { usd: number };
    market_cap_percentage: { btc: number; eth: number };
    market_cap_change_percentage_24h_usd: number;
  };
}> {
  return cgFetch(`/global`, { revalidate: 120 });
}
