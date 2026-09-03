"use client";

import { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useMarket } from "@/lib/market-context";
import { MARKETS } from "@/lib/data/markets";

/**
 * Brief (left) + supplier results (right).
 *
 * TODO:
 * - wire "Find and vet suppliers" to app/api/suppliers/route.ts
 * - render ranked suppliers by landed cost (see `suppliersFor()` / `vet()`
 *   in the mock)
 */
export default function SuppliersPage() {
  const { market } = useMarket();
  const products = MARKETS[market].products;
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [qty, setQty] = useState("10");

  return (
    <AppShell
      title="Suppliers"
      sub="Vets suppliers for every launched product, picks one, and orders samples inside the sample budget"
    >
      <div className="wrap">
        <aside className="panel brief">
          <PanelHeader title="Product" note="what to source" />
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
              <div className="lbl">Test order size</div>
              <select value={qty} onChange={(e) => setQty(e.target.value)}>
                <option value="1">1 unit (sample)</option>
                <option value="10">10 units</option>
                <option value="50">50 units</option>
                <option value="200">200 units</option>
              </select>
            </label>
            <Button variant="primary" size="lg">Find and vet suppliers</Button>
          </PanelBody>
        </aside>

        <section aria-live="polite">
          <Panel>
            <PanelBody className="muted">
              No supplier search yet. Pick a product and run the agent — it pulls quotes, checks ratings and order
              history, and ranks by landed cost, not sticker price.
            </PanelBody>
          </Panel>
        </section>
      </div>
    </AppShell>
  );
}
