"use client";

import { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";

/**
 * List (left) + ticket detail (right). Mirrors support.html's
 * `.inbox` / `.detail` two-pane layout.
 *
 * TODO:
 * - port ticket data + `renderDetail()` from the mock
 * - wire refund actions to CAPS.refundTicket / CAPS.refundDay
 */
interface Ticket {
  id: string;
  who: string;
  subject: string;
}

const TICKETS: Ticket[] = [];

export default function SupportPage() {
  const [filter, setFilter] = useState<"all" | "money" | "cap">("all");

  return (
    <AppShell
      title="Customer Support"
      sub="Answers every message and applies the refund policy inside the caps. Nothing waits for approval."
    >
      <div className="wrap">
        <aside className="panel inbox">
          <div className="filters" style={{ display: "flex", alignItems: "center", gap: 8, padding: 12 }}>
            <div className="seg sm" role="group" aria-label="Filter">
              <button aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
              <button aria-pressed={filter === "money"} onClick={() => setFilter("money")}>Money moved</button>
              <button aria-pressed={filter === "cap"} onClick={() => setFilter("cap")}>Cap applied</button>
            </div>
          </div>
          <div role="listbox" aria-label="Tickets" style={{ padding: 12 }}>
            {TICKETS.length === 0 ? <p className="muted">No tickets yet.</p> : null}
          </div>
        </aside>
        <section aria-live="polite" className="panel">
          <div className="panel-b muted">Select a ticket.</div>
        </section>
      </div>
    </AppShell>
  );
}
