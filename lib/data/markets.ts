// Ported from MARKETS in the mock. The mock ships 10 AU / 7 US / 7 IN
// products; this file keeps two real AU products (verbatim, from
// provenancestandalone.html) as a shape reference and stubs US/IN so the
// market switcher has something to render. Port the rest by running the
// same page through the extraction the mock itself uses, or by hand —
// each product is self-contained JSON, no cross-references.
//
// In production this whole file is replaced by a fetch to whatever service
// runs the Product Research agent's pipeline.

import type { MarketsData } from "../types";

export const MARKETS: MarketsData = {
  AU: {
    name: "Australia",
    cur: "A$",
    run: "03 Sep 2026, 06:10 AEST",
    next: "next in 3h 52m",
    ship: "AU",
    products: [
      {
        id: "au1",
        name: "Adjustable posture corrector brace",
        cat: "Health & personal care",
        pe: 0.82,
        nov: 0.31,
        peScore: 84,
        novScore: 31,
        prev: { blended: 3, pe: 2, nov: 9 },
        live: { cpa: 12.1, orders: 64, refundRate: 0.03, since: "20 Aug 2026", budget: 72, spent: 41.3, spendMonth: 1120 },
        trend: [22, 24, 23, 27, 31, 30, 36, 41, 44, 43, 49, 52],
        trendPct: "+62%",
        comp: { results: 42, keep: 7, drop: { marketplaces: 12, blogs: 9, similar: 14 } },
        cost: { comp: 49, supplier: 9.4, ship: 6.8, cpa: 14.5, cpaConf: "low", cpaRange: [9.5, 20.5], suppConf: "high", shipConf: "med" },
        sources: { trends: "90d, AU", search: 42, ads: 23, stores: 6, reviews: 318, forums: 14 },
        quotes: [
          { t: "Sitting at a desk 9 hours a day and my upper back is wrecked by 3pm. Tried stretching, nothing sticks.", s: "r/AusFinance thread, 2 Aug 2026" },
          { t: "Is there anything that actually reminds you to sit up? I forget within five minutes.", s: "Whirlpool forum, Health, 19 Jul 2026" },
        ],
        phrases: ["how to stop slouching at desk", "upper back pain from sitting fix", "posture reminder that works"],
        reviewCorr: "41 of 318 reviews (13%) describe the same desk-slouching complaint before purchase. Corroborates the forum language.",
        novNotes: "Low. 23 active ads but creatives are demonstrative, not entertaining. No viral video signal in the window. Price sits above impulse range.",
        compRows: [
          { n: "posturefix.com.au", d: "DTC store, 4 SKUs", p: 49, v: "keep" },
          { n: "Amazon AU listing (x9)", d: "Marketplace", p: null, v: "drop" },
          { n: "The Physio Blog", d: "Editorial content", p: null, v: "drop" },
          { n: "ergolife.au", d: "DTC store, bundles", p: 54, v: "keep" },
        ],
      },
      {
        id: "au2",
        name: "Sunrise wake-up light alarm",
        cat: "Home & sleep",
        pe: 0.74,
        nov: 0.62,
        peScore: 76,
        novScore: 63,
        prev: { blended: 2, pe: 3, nov: 5 },
        trend: [30, 31, 33, 32, 35, 37, 36, 40, 42, 41, 45, 47],
        trendPct: "+57%",
        comp: { results: 38, keep: 9, drop: { marketplaces: 11, blogs: 12, similar: 6 } },
        cost: { comp: 69, supplier: 18.2, ship: 9.4, cpa: 17, cpaConf: "med", cpaRange: [13, 21], suppConf: "high", shipConf: "high" },
        sources: { trends: "90d, AU", search: 38, ads: 31, stores: 8, reviews: 512, forums: 9 },
        quotes: [
          { t: "Winter mornings in Melbourne, I physically cannot get up in the dark. Phone alarm just makes me angry.", s: "r/melbourne, 11 Jul 2026" },
          { t: "Shift worker here, my sleep is chaos. Anything that helps waking feel less violent?", s: "Whirlpool forum, Lifestyle, 28 Jul 2026" },
        ],
        phrases: ["how to wake up in the dark winter", "alarm that wakes you gently", "shift work waking up tired"],
        reviewCorr: "Reviews repeatedly mention dark winter mornings and shift work. 96 of 512 (19%) match the forum complaint.",
        novNotes: "Moderate. Aesthetic bedroom-setup videos feature the product; 31 active ads, 6 with strong engagement. Some desire signal without a stated problem.",
        compRows: [
          { n: "lumiwake.com.au", d: "DTC store", p: 69, v: "keep" },
          { n: "Kmart catalogue page", d: "Big-box retailer", p: 39, v: "keep" },
          { n: "Sleep Foundation article", d: "Editorial", p: null, v: "drop" },
          { n: "eBay AU results (x7)", d: "Marketplace", p: null, v: "drop" },
        ],
      },
    ],
  },
  US: { name: "United States", cur: "$", run: "pending", next: "pending", ship: "US", products: [] },
  IN: { name: "India", cur: "₹", run: "pending", next: "pending", ship: "IN", products: [] },
};
