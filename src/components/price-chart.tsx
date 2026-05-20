"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDate, formatUsd } from "@/lib/format";

type Point = { t: number; p: number };

type Props = {
  data: [number, number][];
  positive: boolean;
};

export function PriceChart({ data, positive }: Props) {
  const points: Point[] = data.map(([t, p]) => ({ t, p }));
  const stroke = positive ? "rgb(var(--positive))" : "rgb(var(--negative))";
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity={0.35} />
              <stop offset="100%" stopColor={stroke} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
          <XAxis
            dataKey="t"
            tickFormatter={(v) =>
              new Date(v).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })
            }
            stroke="rgb(var(--muted-foreground))"
            fontSize={12}
            minTickGap={32}
          />
          <YAxis
            dataKey="p"
            stroke="rgb(var(--muted-foreground))"
            fontSize={12}
            tickFormatter={(v) => formatUsd(v, { compact: true })}
            width={60}
            domain={["dataMin", "dataMax"]}
          />
          <Tooltip
            contentStyle={{
              background: "rgb(var(--card))",
              border: "1px solid rgb(var(--border))",
              borderRadius: 8,
              color: "rgb(var(--card-foreground))",
            }}
            labelStyle={{ color: "rgb(var(--muted-foreground))" }}
            labelFormatter={(label) => formatDate(Number(label))}
            formatter={(value) => [formatUsd(Number(value)), "Price"]}
          />
          <Area
            type="monotone"
            dataKey="p"
            stroke={stroke}
            strokeWidth={2}
            fill="url(#priceFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
