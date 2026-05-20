"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Coin } from "@/lib/api";
import { formatPercent, formatUsd, formatNumber } from "@/lib/format";
import { Sparkline } from "@/components/sparkline";

type SortKey =
  | "market_cap_rank"
  | "current_price"
  | "price_change_percentage_24h"
  | "market_cap"
  | "total_volume";

type Props = {
  coins: Coin[];
};

export function CoinTable({ coins }: Props) {
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<SortKey>("market_cap_rank");
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = coins;
    if (q) {
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.symbol.toLowerCase().includes(q),
      );
    }
    const factor = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      const av = (a[sortKey] ?? 0) as number;
      const bv = (b[sortKey] ?? 0) as number;
      if (av === bv) return 0;
      return av < bv ? -1 * factor : 1 * factor;
    });
  }, [coins, query, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "market_cap_rank" ? "asc" : "desc");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coin (e.g. Bitcoin, ETH)"
            className="w-full rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            aria-label="Search coin"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {filtered.length} of {coins.length} coins
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <ThSortable label="#" active={sortKey === "market_cap_rank"} dir={sortDir} onClick={() => toggleSort("market_cap_rank")} className="w-12 px-3 py-3" />
                <th className="px-3 py-3">Name</th>
                <ThSortable label="Price" active={sortKey === "current_price"} dir={sortDir} onClick={() => toggleSort("current_price")} className="px-3 py-3 text-right" align="right" />
                <ThSortable label="24h %" active={sortKey === "price_change_percentage_24h"} dir={sortDir} onClick={() => toggleSort("price_change_percentage_24h")} className="px-3 py-3 text-right" align="right" />
                <ThSortable label="Market Cap" active={sortKey === "market_cap"} dir={sortDir} onClick={() => toggleSort("market_cap")} className="hidden px-3 py-3 text-right md:table-cell" align="right" />
                <ThSortable label="Volume (24h)" active={sortKey === "total_volume"} dir={sortDir} onClick={() => toggleSort("total_volume")} className="hidden px-3 py-3 text-right lg:table-cell" align="right" />
                <th className="hidden px-3 py-3 text-right sm:table-cell">Last 7d</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const positive24h = (c.price_change_percentage_24h ?? 0) >= 0;
                const sparklinePositive =
                  c.sparkline_in_7d &&
                  c.sparkline_in_7d.price.length >= 2 &&
                  c.sparkline_in_7d.price[c.sparkline_in_7d.price.length - 1] >=
                    c.sparkline_in_7d.price[0];
                return (
                  <tr
                    key={c.id}
                    className="border-b border-border/70 transition-colors last:border-0 hover:bg-accent/40"
                  >
                    <td className="px-3 py-3 text-muted-foreground">
                      {c.market_cap_rank ?? "—"}
                    </td>
                    <td className="px-3 py-3">
                      <Link
                        href={`/coin/${c.id}`}
                        className="flex items-center gap-3 hover:text-primary"
                      >
                        <Image
                          src={c.image}
                          alt={c.name}
                          width={28}
                          height={28}
                          className="rounded-full"
                          unoptimized
                        />
                        <span className="flex flex-col">
                          <span className="font-medium text-foreground">
                            {c.name}
                          </span>
                          <span className="text-xs uppercase text-muted-foreground">
                            {c.symbol}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-3 py-3 text-right font-medium tabular-nums">
                      {formatUsd(c.current_price)}
                    </td>
                    <td
                      className={`px-3 py-3 text-right font-medium tabular-nums ${
                        positive24h ? "text-positive" : "text-negative"
                      }`}
                    >
                      {formatPercent(c.price_change_percentage_24h)}
                    </td>
                    <td className="hidden px-3 py-3 text-right tabular-nums md:table-cell">
                      {formatNumber(c.market_cap, { compact: true })}
                    </td>
                    <td className="hidden px-3 py-3 text-right tabular-nums lg:table-cell">
                      {formatNumber(c.total_volume, { compact: true })}
                    </td>
                    <td className="hidden px-3 py-3 text-right sm:table-cell">
                      <div className="flex justify-end">
                        <Sparkline
                          data={c.sparkline_in_7d?.price ?? []}
                          positive={!!sparklinePositive}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-3 py-12 text-center text-muted-foreground">
                    No coins match &ldquo;{query}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

type ThProps = {
  label: string;
  active: boolean;
  dir: "asc" | "desc";
  onClick: () => void;
  className?: string;
  align?: "left" | "right";
};

function ThSortable({ label, active, dir, onClick, className, align = "left" }: ThProps) {
  return (
    <th className={className}>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-1 text-xs uppercase tracking-wide ${
          align === "right" ? "justify-end" : ""
        } ${active ? "text-foreground" : "text-muted-foreground"} hover:text-foreground`}
      >
        <span>{label}</span>
        {active && (
          <span aria-hidden className="text-[10px]">
            {dir === "asc" ? "▲" : "▼"}
          </span>
        )}
      </button>
    </th>
  );
}
