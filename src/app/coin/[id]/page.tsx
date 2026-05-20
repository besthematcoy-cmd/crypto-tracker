import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCoinDetail, getMarketChart } from "@/lib/api";
import { formatNumber, formatPercent, formatUsd } from "@/lib/format";
import { PriceChart } from "@/components/price-chart";
import { ChartRangeSelector } from "@/components/chart-range-selector";

export const revalidate = 120;

type Props = {
  params: { id: string };
  searchParams: { range?: string };
};

const VALID_RANGES = new Set(["1", "7", "30", "90", "365", "max"]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const coin = await getCoinDetail(params.id);
    return {
      title: `${coin.name} (${coin.symbol.toUpperCase()}) Price`,
      description: `Live ${coin.name} price, market cap, supply, and historical chart.`,
    };
  } catch {
    return { title: "Coin" };
  }
}

export default async function CoinDetailPage({ params, searchParams }: Props) {
  const rawRange = searchParams.range ?? "7";
  const range = VALID_RANGES.has(rawRange) ? rawRange : "7";

  let coin;
  let chart;
  try {
    [coin, chart] = await Promise.all([
      getCoinDetail(params.id),
      getMarketChart(params.id, range === "max" ? "max" : Number(range)),
    ]);
  } catch (e) {
    if (e instanceof Error && e.message.includes("404")) notFound();
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Link href="/" className="text-sm text-primary hover:underline">
          ← Back
        </Link>
        <div className="mt-6 rounded-xl border border-negative/40 bg-negative/10 p-6 text-sm text-negative">
          <p className="font-medium">Failed to load coin data.</p>
          <p className="mt-1 text-muted-foreground">
            CoinGecko may be rate-limiting requests. Try again shortly.
          </p>
        </div>
      </div>
    );
  }

  const md = coin.market_data;
  const positive24h = md.price_change_percentage_24h >= 0;
  const chartPositive =
    chart.prices.length >= 2 &&
    chart.prices[chart.prices.length - 1][1] >= chart.prices[0][1];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          ← All coins
        </Link>
      </div>

      <header className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src={coin.image.large}
            alt={coin.name}
            width={64}
            height={64}
            className="rounded-full"
            unoptimized
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {coin.name}
              </h1>
              <span className="rounded-md bg-muted px-2 py-0.5 text-xs uppercase tracking-wide text-muted-foreground">
                {coin.symbol}
              </span>
              {coin.market_cap_rank && (
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Rank #{coin.market_cap_rank}
                </span>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
                {formatUsd(md.current_price.usd)}
              </span>
              <span
                className={`text-sm font-medium tabular-nums ${
                  positive24h ? "text-positive" : "text-negative"
                }`}
              >
                {formatPercent(md.price_change_percentage_24h)} (24h)
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Price Chart
          </h2>
          <ChartRangeSelector current={range} />
        </div>
        <PriceChart data={chart.prices} positive={chartPositive} />
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        <Stat label="Market Cap" value={formatUsd(md.market_cap.usd, { compact: true })} />
        <Stat label="24h Volume" value={formatUsd(md.total_volume.usd, { compact: true })} />
        <Stat label="24h High" value={formatUsd(md.high_24h.usd)} />
        <Stat label="24h Low" value={formatUsd(md.low_24h.usd)} />
        <Stat
          label="All-Time High"
          value={formatUsd(md.ath.usd)}
          sub={
            <span
              className={
                md.ath_change_percentage.usd >= 0
                  ? "text-positive"
                  : "text-negative"
              }
            >
              {formatPercent(md.ath_change_percentage.usd)} from ATH
            </span>
          }
        />
        <Stat label="All-Time Low" value={formatUsd(md.atl.usd)} />
        <Stat
          label="Circulating Supply"
          value={`${formatNumber(md.circulating_supply, { compact: true })} ${coin.symbol.toUpperCase()}`}
        />
        <Stat
          label="Max Supply"
          value={
            md.max_supply
              ? `${formatNumber(md.max_supply, { compact: true })} ${coin.symbol.toUpperCase()}`
              : "∞"
          }
        />
        <Stat
          label="7d Change"
          value={formatPercent(md.price_change_percentage_7d)}
          valueClassName={
            md.price_change_percentage_7d >= 0
              ? "text-positive"
              : "text-negative"
          }
        />
        <Stat
          label="30d Change"
          value={formatPercent(md.price_change_percentage_30d)}
          valueClassName={
            md.price_change_percentage_30d >= 0
              ? "text-positive"
              : "text-negative"
          }
        />
        <Stat
          label="1y Change"
          value={formatPercent(md.price_change_percentage_1y)}
          valueClassName={
            (md.price_change_percentage_1y ?? 0) >= 0
              ? "text-positive"
              : "text-negative"
          }
        />
        {coin.links.homepage[0] && (
          <Stat
            label="Website"
            value={
              <a
                href={coin.links.homepage[0]}
                target="_blank"
                rel="noreferrer noopener"
                className="text-primary hover:underline"
              >
                Visit ↗
              </a>
            }
          />
        )}
      </section>

      {coin.description.en && (
        <section className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-6">
          <h2 className="text-lg font-semibold text-foreground">
            About {coin.name}
          </h2>
          <div
            className="prose-sm max-w-none text-sm leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline-offset-2 [&_a:hover]:underline"
            dangerouslySetInnerHTML={{
              __html: truncateHtml(coin.description.en, 1200),
            }}
          />
        </section>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
  valueClassName,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p
        className={`mt-1 text-base font-semibold tabular-nums text-foreground ${valueClassName ?? ""}`}
      >
        {value}
      </p>
      {sub && <p className="mt-1 text-xs tabular-nums">{sub}</p>}
    </div>
  );
}

function truncateHtml(html: string, max: number): string {
  if (html.length <= max) return html;
  const trimmed = html.slice(0, max);
  const lastSpace = trimmed.lastIndexOf(" ");
  return `${trimmed.slice(0, lastSpace > 0 ? lastSpace : max)}…`;
}
