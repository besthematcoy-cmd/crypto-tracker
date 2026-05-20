import { Suspense } from "react";
import { CoinTable } from "@/components/coin-table";
import { GlobalStats } from "@/components/global-stats";
import { getTopCoins, type Coin } from "@/lib/api";

export const revalidate = 60;

export default async function HomePage() {
  let coins: Coin[] = [];
  let error: string | null = null;
  try {
    coins = await getTopCoins(50, 1);
  } catch (e) {
    error = e instanceof Error ? e.message : "Unknown error";
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Live Cryptocurrency Market
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Real-time prices, 24-hour change, and 7-day trends for the top
          cryptocurrencies. Click any coin for charts and detailed market
          stats.
        </p>
      </section>

      <Suspense
        fallback={<div className="h-24 animate-pulse rounded-xl bg-muted" />}
      >
        <GlobalStats />
      </Suspense>

      {error ? (
        <div className="rounded-xl border border-negative/40 bg-negative/10 p-6 text-sm text-negative">
          <p className="font-medium">Failed to load market data.</p>
          <p className="mt-1 text-muted-foreground">
            CoinGecko may be rate-limiting requests. Please refresh in a
            minute.
          </p>
          <p className="mt-2 font-mono text-xs opacity-80">{error}</p>
        </div>
      ) : (
        <CoinTable coins={coins} />
      )}
    </div>
  );
}
