"use client";

import { useMarket } from "@/lib/market-context";
import { MARKETS } from "@/lib/data/markets";

/**
 * Sits under the topbar on every page. In the mock this reflects live
 * collector/run status; here it just echoes the selected market's last run
 * time as a placeholder until that's wired to a real status endpoint.
 */
export function AutonomyBar() {
  const { market } = useMarket();
  const m = MARKETS[market];

  return (
    <div className="autobar">
      <span>
        <span className="dot" />
        Last run {m.run}
      </span>
    </div>
  );
}
