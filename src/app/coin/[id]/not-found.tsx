import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Coin not found
      </h1>
      <p className="mt-3 text-muted-foreground">
        We couldn&apos;t find that coin on CoinGecko. Try searching from the
        homepage.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        ← Back to market
      </Link>
    </div>
  );
}
