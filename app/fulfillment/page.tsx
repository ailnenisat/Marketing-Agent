"use client";

import { AppShell } from "@/components/shell/AppShell";
import { Panel, PanelBody, PanelHeader } from "@/components/ui/Panel";
import { Tile } from "@/components/ui/Tile";
import { Table } from "@/components/ui/Table";

/**
 * TODO:
 * - port `ordersFor()` from the mock: order rows (order id, product, placed,
 *   status, CJ order id, tracking, what the agent did)
 * - render Holds list and Money/float panel
 * - this is the natural place for a real CJ Dropshipping integration —
 *   see app/api/fulfillment/route.ts
 */
interface OrderRow {
  id: string;
  product: string;
  placed: string;
  status: "pushed" | "held";
  cjOrder: string;
  tracking: string;
}

const SAMPLE_ORDERS: OrderRow[] = [];

export default function FulfillmentPage() {
  return (
    <AppShell
      title="Fulfillment"
      sub="Pushes paid orders to CJ Dropshipping, writes tracking back to the store, and holds what it cannot fulfil"
    >
      <div className="tiles sec">
        <Tile label="Pushed" value={String(SAMPLE_ORDERS.filter((o) => o.status === "pushed").length)} />
        <Tile label="Held" value={String(SAMPLE_ORDERS.filter((o) => o.status === "held").length)} />
      </div>

      <Panel className="sec">
        <PanelHeader title="Recent orders" note="pushed to CJ within 15 minutes of payment" />
        <PanelBody>
          {SAMPLE_ORDERS.length === 0 ? (
            <p className="muted">No orders yet.</p>
          ) : (
            <Table
              rowKey={(o) => o.id}
              rows={SAMPLE_ORDERS}
              columns={[
                { header: "Order", render: (o) => o.id },
                { header: "Product", render: (o) => o.product },
                { header: "Status", render: (o) => o.status },
                { header: "CJ order", render: (o) => o.cjOrder },
                { header: "Tracking", render: (o) => o.tracking },
              ]}
            />
          )}
        </PanelBody>
      </Panel>
    </AppShell>
  );
}
