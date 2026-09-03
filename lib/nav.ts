// Sidenav content — ported verbatim from AGENTS / PLANNED in the mock.
// This drives components/shell/Sidenav.tsx.

import type { Agent, PlannedAgent } from "./types";

export const AGENTS: Agent[] = [
  { id: "home", href: "/", mg: "HQ", name: "Home", desc: "Caps, profit and the human queue" },
  { id: "research", href: "/research", mg: "PR", name: "Product Research", desc: "Finds winners, launches the top one" },
  { id: "creatives", href: "/creatives", mg: "AD", name: "Ad Creatives", desc: "Writes and uploads ads from the evidence" },
  { id: "suppliers", href: "/suppliers", mg: "SP", name: "Suppliers", desc: "Vets suppliers, orders samples" },
  { id: "listings", href: "/listings", mg: "LS", name: "Listings", desc: "Writes and publishes the product page" },
  { id: "campaign", href: "/campaign", mg: "CM", name: "Campaign Monitor", desc: "Runs ad spend inside the caps" },
  { id: "fulfillment", href: "/fulfillment", mg: "FF", name: "Fulfillment", desc: "Pushes orders to CJ, syncs tracking" },
  { id: "support", href: "/support", mg: "CS", name: "Customer Support", desc: "Answers and refunds inside the caps" },
];

export const PLANNED: PlannedAgent[] = [
  {
    mg: "PX",
    name: "Pricing",
    desc: "Tests price points against margin",
    long: "Tests price points against the margin estimate and competitor medians, one change per product per week.",
    alone: "Change a live price within ±15% of the research price",
    cap: "One change per product per week",
    stops: "Margin would fall under 20%",
  },
];
