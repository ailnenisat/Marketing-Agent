import type { ReactNode } from "react";

export function Pill({ tone = "good", children }: { tone?: "good" | "warn" | "bad"; children: ReactNode }) {
  return <span className={`pill ${tone}`}>{children}</span>;
}
