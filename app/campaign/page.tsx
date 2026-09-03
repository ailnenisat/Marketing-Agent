"use client";

import { AppShell } from "@/components/shell/AppShell";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Tile } from "@/components/ui/Tile";
import { Table } from "@/components/ui/Table";
import { useMarket } from "@/lib/market-context";
import { MARKETS } from "@/lib/data/markets";
import type { Product } from "@/lib/types";

/**
 * TODO:
 * - port `campaignFor()` from the mock: derives ad-set state (live / paused
 *   / killed), spend-vs-CPA, and the "why, and what happens next" copy per
 *   product from CAPS.killRule + CAPS.scaleStep
 * - render the "Decisions today" feed and "Ad accounts" panel
 */
export default function CampaignPage() {
  const { market } = useMarket();
  const live = MARKETS[market].products.filter((p) => p.live);

  return (
    <AppShell
      title="Campaign Monitor"
      sub="Runs ad spend inside the caps. Scales winners, cuts losers, kills on the rule. Never asks."
    >
      <div className="tiles sec">
        <Tile label="Live ad sets" value={String(live.length)} />
        <Tile label="Killed" value="0" />
        <Tile label="Paused by account" value="0" />
      </div>

      <Panel className="sec">
        <PanelHeader title="Ad sets" note="one ad set per live product, checked every 6 hours" />
        <PanelBody>
          <Table
            rowKey={(p) => p.id}
            rows={live}
            columns={[
              { header: "Product", render: (p: Product) => p.name },
              { header: "Budget today", align: "right", render: (p: Product) => `${MARKETS[market].cur}${p.live?.budget ?? "–"}` },
              { header: "Spent", align: "right", render: (p: Product) => `${MARKETS[market].cur}${p.live?.spent ?? "–"}` },
              { header: "CPA", align: "right", render: (p: Product) => `${MARKETS[market].cur}${p.live?.cpa ?? "–"}` },
              { header: "Orders", align: "right", render: (p: Product) => String(p.live?.orders ?? 0) },
            ]}
          />
        </PanelBody>
      </Panel>
    </AppShell>
  );
}
