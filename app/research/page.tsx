"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { useMarket } from "@/lib/market-context";
import { MARKETS } from "@/lib/data/markets";
import type { Product } from "@/lib/types";

type SortKey = "blended" | "pe" | "nov";

function blendedScore(p: Product) {
  // TODO: port the real blended-score formula (higher track + bonus when
  // both qualify + soft cap) from CONFIG in lib/data/config.ts and the
  // mock's `derive()` function.
  return Math.max(p.peScore, p.novScore);
}

export default function ResearchPage() {
  const { market } = useMarket();
  const products = MARKETS[market].products;
  const [sort, setSort] = useState<SortKey>("blended");
  const [selectedId, setSelectedId] = useState<string | null>(products[0]?.id ?? null);

  const ranked = useMemo(() => {
    const key = (p: Product) => (sort === "blended" ? blendedScore(p) : sort === "pe" ? p.peScore : p.novScore);
    return [...products].sort((a, b) => key(b) - key(a));
  }, [products, sort]);

  const selected = ranked.find((p) => p.id === selectedId) ?? null;

  return (
    <AppShell
      title="Product Research"
      sub="Finds products worth selling, shows the evidence, and launches the top qualifier itself."
    >
      <main className="rshell" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 16, alignItems: "start" }}>
        <section aria-label="Ranked products">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <h1 className="disp" style={{ fontSize: 20 }}>Ranked products</h1>
              <div className="muted" style={{ fontSize: 12 }}>{ranked.length} products · {market}</div>
            </div>
            <div className="seg sm" role="group" aria-label="Sort by">
              {(["blended", "pe", "nov"] as SortKey[]).map((k) => (
                <button key={k} aria-pressed={sort === k} onClick={() => setSort(k)}>
                  {k === "blended" ? "Blended" : k === "pe" ? "Problem-evidence" : "Novelty"}
                </button>
              ))}
            </div>
          </div>

          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            {ranked.map((p, i) => (
              <li key={p.id}>
                <button
                  className="panel"
                  style={{ width: "100%", textAlign: "left", padding: 14, border: p.id === selectedId ? "1px solid var(--focus)" : undefined }}
                  onClick={() => setSelectedId(p.id)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div>
                      <div className="mono muted" style={{ fontSize: 11 }}>#{i + 1} · {p.cat}</div>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{blendedScore(p)}</div>
                      <div className="muted" style={{ fontSize: 11 }}>pe {p.peScore} · nov {p.novScore}</div>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <aside className="panel" aria-label="Evidence" style={{ position: "sticky", top: 88 }}>
          {selected ? (
            <div className="panel-b">
              <div className="lbl">Evidence</div>
              <h2 style={{ margin: "4px 0" }}>{selected.name}</h2>
              <p className="muted" style={{ fontSize: 12, marginBottom: 12 }}>{selected.reviewCorr}</p>
              <div className="lbl" style={{ marginTop: 8 }}>Quotes</div>
              {selected.quotes.map((q, idx) => (
                <blockquote key={idx} style={{ margin: "8px 0", fontSize: 13, borderLeft: "2px solid var(--line-2)", paddingLeft: 10 }}>
                  &ldquo;{q.t}&rdquo;
                  <div className="muted" style={{ fontSize: 11 }}>{q.s}</div>
                </blockquote>
              ))}
              <div className="lbl" style={{ marginTop: 12 }}>Novelty notes</div>
              <p style={{ fontSize: 13 }}>{selected.novNotes}</p>
              {/* TODO: port cost breakdown, competitor rows and sources grid from the mock's evidence pane */}
            </div>
          ) : (
            <div className="panel-b muted">Select a product</div>
          )}
        </aside>
      </main>
    </AppShell>
  );
}
