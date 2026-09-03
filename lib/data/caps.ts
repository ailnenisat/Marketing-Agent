// Ported from CAPS in the mock — the hard autonomy limits each agent runs
// inside, per market, plus the global campaign kill rule.

import type { CapsConfig } from "../types";

export const CAPS: CapsConfig = {
  AU: { daySpend: 150, monthSpend: 3000, refundTicket: 80, refundDay: 300, sampleBudget: 120, orderCap: 250 },
  US: { daySpend: 300, monthSpend: 6000, refundTicket: 120, refundDay: 600, sampleBudget: 200, orderCap: 400 },
  IN: { daySpend: 8000, monthSpend: 150000, refundTicket: 2500, refundDay: 12000, sampleBudget: 6000, orderCap: 8000 },
  killRule: { cpaMult: 1.5, minConv: 10, noSaleMult: 2 },
  scaleStep: 0.2,
  dailyShareOfBalance: 0.03,
  newAccounts: false,
};
