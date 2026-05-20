import { getGlobalStats } from "@/lib/api";
import { formatNumber, formatPercent, formatUsd } from "@/lib/format";

export async function GlobalStats() {
  let stats;
  try {
    stats = await getGlobalStats();
  } catch {
    return null;
  }
  const d = stats.data;
  const change = d.market_cap_change_percentage_24h_usd;
  const positive = change >= 0;
  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatCard label="Market Cap" value={formatUsd(d.total_market_cap.usd, { compact: true })} sub={<span className={positive ? "text-positive" : "text-negative"}>{formatPercent(change)} (24h)</span>} />
      <StatCard label="24h Volume" value={formatUsd(d.total_volume.usd, { compact: true })} />
      <StatCard label="BTC Dominance" value={`${d.market_cap_percentage.btc.toFixed(1)}%`} sub={<span className="text-muted-foreground">ETH {d.market_cap_percentage.eth.toFixed(1)}%</span>} />
      <StatCard label="Active Coins" value={formatNumber(d.active_cryptocurrencies)} sub={<span className="text-muted-foreground">{formatNumber(d.markets)} markets</span>} />
    </section>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
        {value}
      </p>
      {sub && <p className="mt-1 text-xs tabular-nums">{sub}</p>}
    </div>
  );
}
