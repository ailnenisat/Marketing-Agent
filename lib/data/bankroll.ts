// Ported from BANKROLL in the mock. In production this becomes a fetch
// against a real ledger/accounting endpoint (see app/api).

import type { Bankroll } from "../types";

export const BANKROLL: Bankroll = {
  name: "Agent 03",
  started: "12 Aug 2026",
  horizon: 90,
  cur: "$",
  stake: 5000,
  balance: 4180,
  killAt: 500,
  ads: 2960,
  cogs: 5210,
  refunds: 1188,
  samples: 74,
  collected: 8612,
  heldPayouts: 1420,
  mandate: "Turn $5,000 into more than $5,000 in 90 days. Touch $500 and the run ends.",
  rule:
    "The day the balance touches the kill line, every ad set stops, open orders ship, and the agent is retired. A new agent starts with the same stake and this one's logbook. Nothing else is inherited.",
  daysIn: 22,
};

BANKROLL.pnl = BANKROLL.balance - BANKROLL.stake;
BANKROLL.runwayDays = Math.round((BANKROLL.balance - BANKROLL.killAt) / 62);
