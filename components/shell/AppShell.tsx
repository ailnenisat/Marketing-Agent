import type { ReactNode } from "react";
import { Sidenav } from "./Sidenav";
import { Topbar } from "./Topbar";
import { AutonomyBar } from "./AutonomyBar";

/**
 * The persistent chrome around every agent page: sidenav + topbar +
 * autonomy status bar + a scrollable content area. Each page.tsx renders
 * this with its own title/sub, mirroring how the mock's <header id="topbar">
 * read data-title / data-sub per page.
 */
export function AppShell({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="app">
      <Sidenav />
      <div className="page">
        <Topbar title={title} sub={sub} />
        <AutonomyBar />
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
