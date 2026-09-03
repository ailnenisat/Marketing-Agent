# Provenance

A dashboard for a fleet of AI agents that run a dropshipping business end to
end — research, ad creatives, suppliers, listings, campaign spend,
fulfillment, and customer support — operating inside autonomy caps derived
from a bankroll, and escalating to a human only for the things platforms
require a person for (identity, payments, legal acceptance, account
appeals).

This is a Next.js (App Router) scaffold generated from the HTML mock
(`provenancestandalone.html`). It ports the mock's design tokens, shell,
data shapes and page layouts into real components; the interactive business
logic on each page (scoring, generation, vetting, decisioning) is left as
`TODO` for you to build, since that's the actual product work.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The market switcher (AU / US / IN) in the
topbar is wired to real state via `lib/market-context.tsx`; only `AU` has
sample product data (`lib/data/markets.ts`) — `US`/`IN` render empty until
you port or fetch their data.

## How the mock maps to this codebase

| Mock (`provenancestandalone.html`) | Here |
|---|---|
| `PAGES.index` (dashboard) | `app/page.tsx` |
| `PAGES.research` | `app/research/page.tsx` |
| `PAGES.creatives` | `app/creatives/page.tsx` |
| `PAGES.suppliers` | `app/suppliers/page.tsx` |
| `PAGES.listings` | `app/listings/page.tsx` |
| `PAGES.campaign` | `app/campaign/page.tsx` |
| `PAGES.fulfillment` | `app/fulfillment/page.tsx` |
| `PAGES.support` | `app/support/page.tsx` |
| `:root` CSS variables (light/dark tokens) | `styles/tokens.css` |
| shared `.app` / `.sidenav` / `.topbar` / panel / tile / etc. CSS | `styles/globals.css` |
| `navHTML()`, `AGENTS`, `PLANNED` | `components/shell/Sidenav.tsx`, `lib/nav.ts` |
| `topbarHTML()` + market segmented control | `components/shell/Topbar.tsx` |
| `.autobar` | `components/shell/AutonomyBar.tsx` |
| `Store` (localStorage wrapper, `prov.market`) | `lib/market-context.tsx` (React context, same key) |
| `BANKROLL` | `lib/data/bankroll.ts` |
| `CAPS` | `lib/data/caps.ts` |
| `CONFIG` (scoring constants) | `lib/data/config.ts` |
| `MARKETS` (product research data) | `lib/data/markets.ts` — **only AU, and only 2 of 10 products, are ported**; see below |

## What's real vs. placeholder

**Real, ported as-is:** design tokens (colors, spacing, fonts) in
`styles/tokens.css`; the shell layout (sidenav, topbar, autonomy bar) in
`components/shell/`; the `AGENTS`/`PLANNED` nav content in `lib/nav.ts`;
`BANKROLL`, `CAPS`, and `CONFIG` constants; two AU products in
`lib/data/markets.ts` copied verbatim from the mock as a data-shape
reference.

**Placeholder — build these next:** every button that doesn't yet call an
API (`Generate creatives`, `Find and vet suppliers`, `Draft the listing`);
the Product Research blended-score formula (`blendedScore()` in
`app/research/page.tsx` currently just takes the higher track score — the
real formula uses `CONFIG.softCap` and `CONFIG.bothBonus`); the Campaign
Monitor ad-set state machine (live/paused/killed, driven by
`CAPS.killRule`); Fulfillment order rows and CJ Dropshipping integration;
Support tickets and refund handling; the "Needs a human" escalation queue
and "Actions taken" feed on the Home page; the rest of `MARKETS` (8 more
products across AU/US/IN — same shape as the two that are already there).

Each stub page has a `TODO` comment naming the mock function it replaces
(e.g. `campaignFor()`, `ordersFor()`, `draft()`, `generate()`, `vet()`) so
you can go back to `provenancestandalone.html` and read that logic when
you're ready to port it.

## Suggested next steps

1. Decide where real data comes from (a database + the actual research/ad/
   supplier pipelines) and start replacing `lib/data/*.ts` with fetches —
   the API route stubs are sketched in `app/api/health/route.ts`'s comment
   block.
2. Port the Product Research scoring formula into `app/research/page.tsx`
   (or better, into `lib/scoring.ts`) using `CONFIG`.
3. Build out Campaign Monitor and Fulfillment, since those are the two
   pages moving real money.
4. Split the Home page and other client components into server/client
   boundaries where it matters for performance — everything is a client
   component (`"use client"`) right now for simplicity.
