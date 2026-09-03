"use client";

import { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useMarket } from "@/lib/market-context";
import { MARKETS } from "@/lib/data/markets";

/**
 * Brief (left) + drafted listing (right).
 *
 * TODO:
 * - wire "Draft the listing" to app/api/listings/route.ts
 * - render title / bullets / description / FAQ / keywords / shot list,
 *   each bullet citing the evidence it came from (see `draft()` in the mock)
 * - persist published listings to replace `prov.listings` localStorage key
 */
export default function ListingsPage() {
  const { market } = useMarket();
  const products = MARKETS[market].products;
  const [productId, setProductId] = useState(products[0]?.id ?? "");

  return (
    <AppShell
      title="Listings"
      sub="Writes and publishes the product page: title, bullets, description, FAQ, keywords and shot list"
    >
      <div className="wrap">
        <aside className="panel brief">
          <PanelHeader title="Product" note="what to write for" />
          <PanelBody>
            <label style={{ display: "block", marginBottom: 12 }}>
              <div className="lbl">Product</div>
              <select value={productId} onChange={(e) => setProductId(e.target.value)}>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "block", marginBottom: 12 }}>
              <div className="lbl">Store platform</div>
              <select defaultValue="shopify">
                <option value="shopify">Shopify</option>
                <option value="woo">WooCommerce</option>
                <option value="amazon">Amazon listing</option>
              </select>
            </label>
            <Button variant="primary" size="lg">Draft the listing</Button>
          </PanelBody>
        </aside>

        <section aria-live="polite">
          <Panel>
            <PanelBody className="muted">
              No listing drafted yet. Pick a product and draft — every bullet shows which piece of evidence it came
              from.
            </PanelBody>
          </Panel>
        </section>
      </div>
    </AppShell>
  );
}
