import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold"
          >
            ₿
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">
            Crypto Tracker
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <a
            href="https://www.coingecko.com/"
            target="_blank"
            rel="noreferrer noopener"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline"
          >
            Data by CoinGecko
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 py-6">
      <div className="mx-auto max-w-6xl px-4 text-center text-xs text-muted-foreground">
        Built with Next.js + Tailwind. Prices via the free{" "}
        <a
          href="https://www.coingecko.com/en/api"
          target="_blank"
          rel="noreferrer noopener"
          className="underline-offset-2 hover:underline"
        >
          CoinGecko API
        </a>
        . Not financial advice.
      </div>
    </footer>
  );
}
