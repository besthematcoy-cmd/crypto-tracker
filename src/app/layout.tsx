import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteFooter, SiteHeader } from "@/components/site-header";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "Crypto Tracker — Live Prices, Charts & Market Data",
    template: "%s | Crypto Tracker",
  },
  description:
    "Track top cryptocurrencies in real time. Live prices, 24h change, market cap, and 7-day charts powered by CoinGecko.",
  openGraph: {
    title: "Crypto Tracker",
    description:
      "Live prices, 24h change, market cap, and 7-day charts for the top cryptocurrencies.",
    type: "website",
  },
  metadataBase: new URL("https://crypto-tracker.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
