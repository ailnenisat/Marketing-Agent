"use client";

import { useMarket } from "@/lib/market-context";
import type { MarketCode } from "@/lib/types";

const MARKET_LABELS: Record<MarketCode, string> = { AU: "Australia", US: "United States", IN: "India" };

export function Topbar({ title, sub }: { title: string; sub?: string }) {
  const { market, setMarket } = useMarket();

  return (
    <header className="topbar">
      <div className="ttl">
        <h1>{title}</h1>
        {sub ? <span className="sub">{sub}</span> : null}
      </div>
      <div className="right">
        <div className="seg" role="group" aria-label="Market">
          {(Object.keys(MARKET_LABELS) as MarketCode[]).map((k) => (
            <button key={k} aria-pressed={k === market} onClick={() => setMarket(k)}>
              <span className="cc">{k}</span>
              {MARKET_LABELS[k]}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
