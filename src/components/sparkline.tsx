"use client";

import * as React from "react";

type Props = {
  data: number[];
  positive: boolean;
  width?: number;
  height?: number;
};

export function Sparkline({ data, positive, width = 120, height = 36 }: Props) {
  if (!data || data.length < 2) {
    return <div style={{ width, height }} aria-hidden />;
  }
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const points = data
    .map((v, i) => {
      const x = i * stepX;
      const y = height - ((v - min) / range) * height;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  const stroke = positive ? "rgb(var(--positive))" : "rgb(var(--negative))";
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={positive ? "7-day uptrend" : "7-day downtrend"}
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
