"use client";

import { AppShell } from "@/components/shell/AppShell";
import { Panel, PanelHeader, PanelBody } from "@/components/ui/Panel";
import { Tile } from "@/components/ui/Tile";
import { Pill } from "@/components/ui/Pill";
import { Table } from "@/components/ui/Table";
import { BANKROLL } from "@/lib/data/bankroll";
import { CAPS } from "@/lib/data/caps";
import { AGENTS } from "@/lib/nav";
import { useMarket } from "@/lib/market-context";

function fmtMoney(cur: string, n: number) {
  return `${cur}${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

// Autonomy rules table content, ported from the mock's static "what each
// agent does alone" copy on the Home page.
const RULES: { agent: string; alone: string; cap: string; stops: string }[] = [
  { agent: "Product Research", alone: "Ranks and launches the top qualifier", cap: "One new launch per day", stops: "No product clears the problem-evidence threshold" },
  { agent: "Ad Creatives", alone: "Writes and uploads ad sets, paused", cap: "One brief per product per platform", stops: "Never — output always waits paused for Campaign Monitor" },
  { agent: "Suppliers", alone: "Orders samples inside the sample budget", cap: "Sample budget per market (see Caps)", stops: "No supplier clears the rating/history bar" },
  { agent: "Listings", alone: "Drafts and publishes the product page", cap: "One page per product", stops: "Required legal copy is missing" },
  { agent: "Campaign Monitor", alone: "Scales, cuts and kills spend", cap: "Day / month spend caps (see Caps)", stops: "Ad account is restricted" },
  { agent: "Fulfillment", alone: "Pushes orders to CJ, syncs tracking", cap: "Order cap per market (see Caps)", stops: "Order can't be fulfilled at all" },
  { agent: "Customer Support", alone: "Answers messages, refunds", cap: "Refund cap per ticket / per day (see Caps)", stops: "A refund would exceed the day cap" },
];

export default function HomePage() {
  const { market } = useMarket();
  const caps = CAPS[market];
  const b = BANKROLL;

  return (
    <AppShell
      title="Home"
      sub="Caps, profit and loss, and the short list of things only a human can do"
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
        <div>
          <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 22 }}>Good morning</h2>
          <p style={{ maxWidth: 640, color: "var(--ink-2)" }}>
            One agent, given a stake, told to grow it or be retired. Its seven roles research, launch, write ads,
            set budgets, ship and refund with no approval step, inside caps that derive from the balance. The only
            work left for a person is what the platforms force onto a human: identity, payments, legal acceptance
            and account appeals.
          </p>
        </div>
      </div>

      <Panel className="sec">
        <PanelHeader
          title={`${b.name} · bankroll`}
          note={b.mandate}
          right={<Pill tone={(b.pnl ?? 0) >= 0 ? "good" : "warn"}>{(b.pnl ?? 0) >= 0 ? "ahead" : "behind"} {fmtMoney(b.cur, Math.abs(b.pnl ?? 0))}</Pill>}
        />
        <PanelBody>
          <div className="tiles">
            <Tile label="Balance" value={fmtMoney(b.cur, b.balance)} detail={`of ${fmtMoney(b.cur, b.stake)} stake · day ${b.daysIn} of ${b.horizon}`} />
            <Tile label="Kill line" value={fmtMoney(b.cur, b.killAt)} detail={`${fmtMoney(b.cur, b.balance - b.killAt)} above it`} />
            <Tile label="Runway" value={`${b.runwayDays} days`} detail="at the current net burn, before any payout lands" />
            <Tile label="Collected" value={fmtMoney(b.cur, b.collected)} detail={`${fmtMoney(b.cur, b.heldPayouts)} held in payouts`} />
          </div>
        </PanelBody>
      </Panel>

      <Panel className="sec">
        <PanelHeader title={`Autonomy caps · ${market}`} note="hard limits derived from the balance, enforced before any API call" />
        <PanelBody>
          <div className="tiles">
            <Tile label="Day spend" value={fmtMoney(b.cur, caps.daySpend)} />
            <Tile label="Month spend" value={fmtMoney(b.cur, caps.monthSpend)} />
            <Tile label="Refund / ticket" value={fmtMoney(b.cur, caps.refundTicket)} />
            <Tile label="Refund / day" value={fmtMoney(b.cur, caps.refundDay)} />
            <Tile label="Sample budget" value={fmtMoney(b.cur, caps.sampleBudget)} />
            <Tile label="Order cap" value={String(caps.orderCap)} />
          </div>
        </PanelBody>
      </Panel>

      <Panel className="sec">
        <PanelHeader title="Agents" note="the seven roles, each scoped to one page" />
        <PanelBody>
          <div className="tiles">
            {AGENTS.filter((a) => a.id !== "home").map((a) => (
              <Tile key={a.id} label={a.mg} value={a.name} detail={a.desc} />
            ))}
          </div>
        </PanelBody>
      </Panel>

      <Panel className="sec">
        <PanelHeader title="Autonomy rules" note="what each agent does alone, the cap it runs inside, and what stops it" />
        <PanelBody>
          <Table
            rowKey={(r) => r.agent}
            rows={RULES}
            columns={[
              { header: "Agent", render: (r) => r.agent },
              { header: "Runs alone", render: (r) => r.alone },
              { header: "Hard cap", render: (r) => r.cap },
              { header: "Stops when", render: (r) => r.stops },
            ]}
          />
        </PanelBody>
      </Panel>

      <Panel className="sec">
        <PanelHeader title="Needs a human" note="TODO: wire to a real escalation queue" />
        <PanelBody>
          <p className="muted" style={{ fontSize: 11.5 }}>
            Only identity, payments, legal acceptance and account appeals land here. Each item goes to Telegram and
            email when raised, and is re-sent every 12 hours until it's done.
          </p>
        </PanelBody>
      </Panel>
    </AppShell>
  );
}
