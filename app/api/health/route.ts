import { NextResponse } from "next/server";

/**
 * Placeholder API route — confirms the app/api convention works.
 * Real endpoints go beside this one, e.g.:
 *   app/api/research/route.ts     — trigger / read the Product Research pipeline
 *   app/api/creatives/route.ts    — generate + save ad creative sets
 *   app/api/suppliers/route.ts    — vet suppliers, place sample orders
 *   app/api/listings/route.ts     — draft + publish store listings
 *   app/api/campaign/route.ts     — read/update ad-set state, apply the kill rule
 *   app/api/fulfillment/route.ts  — CJ Dropshipping push + tracking sync
 *   app/api/support/route.ts      — tickets + refunds inside CAPS
 * Each should read/write real data and make lib/data/*.ts obsolete for that
 * domain — the client components in app/*\/page.tsx are already shaped to
 * consume that data, so swapping the source is the main remaining step.
 */
export async function GET() {
  return NextResponse.json({ ok: true });
}
