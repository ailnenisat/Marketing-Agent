"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AGENTS, PLANNED } from "@/lib/nav";

export function Sidenav() {
  const pathname = usePathname();

  return (
    <nav className="sidenav" aria-label="Agents">
      <Link className="brand" href="/">
        <span className="name">Provenance</span>
        <span className="tag">agents for dropshipping</span>
      </Link>

      <div className="navgroup">
        <span className="lbl">Agents</span>
        {AGENTS.map((a) => {
          const active = a.href === "/" ? pathname === "/" : pathname.startsWith(a.href);
          return (
            <Link key={a.id} className="nav" href={a.href} aria-current={active ? "page" : undefined}>
              <span className="mg">{a.mg}</span>
              <span>
                <span className="nm">{a.name}</span>
                <br />
                <span className="ds">{a.desc}</span>
              </span>
            </Link>
          );
        })}
      </div>

      <div className="navgroup">
        <span className="lbl">Planned</span>
        {PLANNED.map((a) => (
          <a key={a.mg} className="nav planned" href="#" title="Planned agent" onClick={(e) => e.preventDefault()}>
            <span className="mg">{a.mg}</span>
            <span>
              <span className="nm">{a.name}</span>
              <br />
              <span className="ds">{a.desc}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="navfoot">
        <span>
          <span className="dot" />
          All collectors healthy
        </span>
      </div>
    </nav>
  );
}
