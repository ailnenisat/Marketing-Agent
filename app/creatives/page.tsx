"use client";

import { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Panel, PanelHeader, PanelBody } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useMarket } from "@/lib/market-context";
import { MARKETS } from "@/lib/data/markets";

/**
 * Brief (left) + generated output / library (right). Mirrors the mock's
 * `.wrap` two-pane layout on creatives.html.
 *
 * TODO:
 * - wire the brief form (product, platform, angle, formats, tone) to a
 *   real generation endpoint (app/api/creatives/route.ts)
 * - render generated hooks / primary text / headlines / script / static
 *   concept, each citing the evidence line it came from (see the mock's
 *   `generate()` function)
 * - persist saved sets to replace the mock's `prov.creatives` localStorage key
 */
export default function CreativesPage() {
  const { market } = useMarket();
  const products = MARKETS[market].products;
  const [productId, setProductId] = useState(products[0]?.id ?? "");

  return (
    <AppShell
      title="Ad Creatives"
      sub="Writes hooks, copy, scripts and static briefs from the evidence, and uploads them to the ad account paused for Campaign Monitor"
    >
      <div className="wrap">
        <aside className="panel brief" aria-label="Creative brief">
          <PanelHeader title="Brief" note="what the agent works from" />
          <PanelBody>
            <label style={{ display: "block", marginBottom: 12 }}>
              <div className="lbl">Product</div>
              <select value={productId} onChange={(e) => setProductId(e.target.value)}>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </label>

            <div className="lbl" style={{ marginBottom: 6 }}>Platform</div>
            <div className="seg sm" role="group" aria-label="Platform" style={{ marginBottom: 12 }}>
              <button aria-pressed="true">Meta feed &amp; Reels</button>
              <button aria-pressed="false">TikTok</button>
              <button aria-pressed="false">Google</button>
            </div>

            <Button variant="primary" size="lg">Generate creatives</Button>
          </PanelBody>
        </aside>

        <section aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Panel>
            <PanelBody className="muted">Nothing generated yet. Pick a product and an angle, then generate.</PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Library" note="saved creative sets" />
            <PanelBody className="muted">No saved sets yet.</PanelBody>
          </Panel>
        </section>
      </div>
    </AppShell>
  );
}
