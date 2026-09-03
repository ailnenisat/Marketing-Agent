// Provenance — shared domain types.
// These mirror the shapes used by the mock's inline MARKETS / BANKROLL / CAPS
// objects (provenancestandalone.html). Treat this file as the contract between
// the UI and whatever eventually replaces lib/data/*.ts with a real API.

export type MarketCode = "AU" | "US" | "IN";

export interface Agent {
  id: string;
  href: string;
  /** two-letter monogram shown in the sidenav */
  mg: string;
  name: string;
  desc: string;
}

export interface PlannedAgent {
  mg: string;
  name: string;
  desc: string;
  long: string;
  alone: string;
  cap: string;
  stops: string;
}

/** Per-market autonomy limits — hard caps the agents run inside. */
export interface MarketCaps {
  daySpend: number;
  monthSpend: number;
  refundTicket: number;
  refundDay: number;
  sampleBudget: number;
  orderCap: number;
}

/** Full CAPS object: per-market limits plus the global campaign kill rule. */
export interface CapsConfig {
  AU: MarketCaps;
  US: MarketCaps;
  IN: MarketCaps;
  killRule: { cpaMult: number; minConv: number; noSaleMult: number };
  scaleStep: number;
  dailyShareOfBalance: number;
  newAccounts: boolean;
}

/** Single-run bankroll for the agent fleet. */
export interface Bankroll {
  name: string;
  started: string;
  horizon: number;
  cur: string;
  stake: number;
  balance: number;
  killAt: number;
  ads: number;
  cogs: number;
  refunds: number;
  samples: number;
  collected: number;
  heldPayouts: number;
  mandate: string;
  rule: string;
  /** derived: balance - stake */
  pnl?: number;
  runwayDays?: number;
  daysIn?: number;
}

/** Scoring constants for the two research tracks (problem-evidence / novelty). */
export interface ScoringConfig {
  peThreshold: number;
  softCap: number;
  bothBonus: number;
  minOrdersForFeedback: number;
  refundFloor: number;
  refundPenalty: number;
}

export interface ProductCostBreakdown {
  comp: number;
  supplier: number;
  ship: number;
  cpa: number;
  cpaConf: "low" | "med" | "high";
  cpaRange: [number, number];
  suppConf: "low" | "med" | "high";
  shipConf: "low" | "med" | "high";
}

export interface ProductLiveStats {
  cpa: number;
  orders: number;
  refundRate: number;
  since: string;
  budget: number;
  spent: number;
  spendMonth: number;
}

export interface ProductQuote {
  t: string;
  s: string;
}

export interface CompetitorRow {
  n: string;
  d: string;
  p: number | null;
  v: "keep" | "drop";
}

export interface Product {
  id: string;
  name: string;
  cat: string;
  /** problem-evidence confidence, 0..1 */
  pe: number;
  /** novelty confidence, 0..1 */
  nov: number;
  peScore: number;
  novScore: number;
  prev: { blended: number | null; pe: number | null; nov: number | null };
  live?: ProductLiveStats;
  trend: number[];
  trendPct: string;
  comp: { results: number; keep: number; drop: Record<string, number> };
  cost: ProductCostBreakdown;
  sources: { trends: string; search: number; ads: number; stores: number; reviews: number; forums: number };
  quotes: ProductQuote[];
  phrases: string[];
  reviewCorr: string;
  novNotes: string;
  compRows: CompetitorRow[];
}

export interface MarketData {
  name: string;
  cur: string;
  run: string;
  next: string;
  ship: string;
  products: Product[];
}

export type MarketsData = Record<MarketCode, MarketData>;
