# Crypto Tracker

A modern, responsive cryptocurrency market dashboard built with Next.js 14, TypeScript, and Tailwind CSS. Tracks top cryptocurrencies in real time using the free [CoinGecko API](https://www.coingecko.com/en/api) — **no API key required**.

> **Live demo:** _deployed to Vercel_

## Features

- **Live market data** for the top 50 cryptocurrencies (price, 24h change, market cap, volume)
- **7-day sparkline** charts on the home page for quick trend scanning
- **Coin detail pages** with historical price charts (24H / 7D / 30D / 90D / 1Y / MAX)
- **Search & sort** by rank, price, 24h change, market cap, or volume
- **Global market stats** card (total market cap, BTC dominance, active coins)
- **Dark / light theme** toggle with system preference detection (`next-themes`)
- **Fully responsive** — works great on mobile, tablet, and desktop
- **Server-side rendered** with 60-second revalidation for fast, fresh data
- **Zero-config Vercel deploy** — works out of the box on the free tier

## Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) for interactive price charts
- [next-themes](https://github.com/pacocoursey/next-themes) for theme switching
- [CoinGecko Public API](https://www.coingecko.com/en/api/documentation) (free, no key)

## Getting Started

### Prerequisites

- Node.js 20+ (or 22)
- npm 10+

### Install & Run

```bash
git clone https://github.com/fikocr7/crypto-tracker.git
cd crypto-tracker
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start dev server (Next.js Turbopack disabled by default) |
| `npm run build` | Production build |
| `npm run start` | Run production build locally |
| `npm run lint` | ESLint check |

## Deploy to Vercel

This project is preconfigured for Vercel's free tier:

1. Push the repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Use the default Next.js build settings — no environment variables required.
4. Click **Deploy**.

## Project Structure

```
src/
├── app/
│   ├── coin/[id]/         # Dynamic coin detail page
│   ├── layout.tsx         # Root layout (theme provider, header, footer)
│   ├── loading.tsx        # Global loading skeleton
│   └── page.tsx           # Home page (top coins table)
├── components/
│   ├── chart-range-selector.tsx
│   ├── coin-table.tsx     # Sortable + searchable coin table
│   ├── global-stats.tsx   # Server component: market summary
│   ├── price-chart.tsx    # Recharts area chart
│   ├── site-header.tsx
│   ├── sparkline.tsx      # Lightweight SVG sparkline
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
└── lib/
    ├── api.ts             # CoinGecko fetch helpers (with ISR caching)
    └── format.ts          # USD / number / percent formatters
```

## API Notes

CoinGecko's public API has rate limits (~10–30 requests/minute on the free tier). To stay within limits, all server-side fetches use Next.js ISR caching:

- Top coins list: revalidated every 60 seconds
- Coin detail: revalidated every 120 seconds
- Price chart: revalidated every 300 seconds

## License

MIT
