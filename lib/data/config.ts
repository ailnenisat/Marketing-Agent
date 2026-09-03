// Ported from CONFIG in the mock — constants for the Product Research
// scoring model (problem-evidence track + novelty track) and the two
// feedback edges that let outcomes adjust scoring (see the "Feedback edges"
// panel on the Home page).

import type { ScoringConfig } from "../types";

export const CONFIG: ScoringConfig = {
  peThreshold: 0.65,
  softCap: 70,
  bothBonus: 6,
  minOrdersForFeedback: 20,
  refundFloor: 0.05,
  refundPenalty: 2,
};
