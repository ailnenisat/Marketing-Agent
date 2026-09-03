"use client";

// Replaces the mock's `Store` (a thin localStorage wrapper) with a React
// context. Same job: remember which market (AU/US/IN) is selected and make
// it available to every page without prop-drilling.

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { MarketCode } from "./types";

const STORAGE_KEY = "prov.market";

interface MarketContextValue {
  market: MarketCode;
  setMarket: (m: MarketCode) => void;
}

const MarketContext = createContext<MarketContextValue | null>(null);

export function MarketProvider({ children }: { children: ReactNode }) {
  const [market, setMarketState] = useState<MarketCode>("AU");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as MarketCode | null;
      if (saved === "AU" || saved === "US" || saved === "IN") setMarketState(saved);
    } catch {
      // localStorage unavailable — fall back to the AU default
    }
  }, []);

  const setMarket = (m: MarketCode) => {
    setMarketState(m);
    try {
      localStorage.setItem(STORAGE_KEY, m);
    } catch {
      // ignore
    }
  };

  return <MarketContext.Provider value={{ market, setMarket }}>{children}</MarketContext.Provider>;
}

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) throw new Error("useMarket must be used within a MarketProvider");
  return ctx;
}
