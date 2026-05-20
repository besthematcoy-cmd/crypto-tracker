"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

const RANGES: { label: string; value: string }[] = [
  { label: "24H", value: "1" },
  { label: "7D", value: "7" },
  { label: "30D", value: "30" },
  { label: "90D", value: "90" },
  { label: "1Y", value: "365" },
  { label: "MAX", value: "max" },
];

export function ChartRangeSelector({ current }: { current: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  function setRange(value: string) {
    const sp = new URLSearchParams(params.toString());
    sp.set("range", value);
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1">
      {RANGES.map((r) => (
        <button
          key={r.value}
          type="button"
          onClick={() => setRange(r.value)}
          className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
            current === r.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
