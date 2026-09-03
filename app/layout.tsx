import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MarketProvider } from "@/lib/market-context";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Provenance",
  description: "Agents for dropshipping",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Geist+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <MarketProvider>{children}</MarketProvider>
      </body>
    </html>
  );
}
