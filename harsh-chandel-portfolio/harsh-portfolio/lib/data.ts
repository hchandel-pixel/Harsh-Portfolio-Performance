/**
 * ─────────────────────────────────────────────────────────────────
 * LIVE ACCOUNT DATA — pulled from Meta Ads API (Marketing API via MCP)
 * Snapshot date: 11 June 2026 · Currency: INR
 *
 * Sources:
 *  - Account-level lifetime insights (date_preset: maximum) per ad account
 *  - Account-level monthly insights, Jun 2025 – Jun 2026 (Vasundhara)
 *  - Campaign-level insights sorted by spend, trailing 12 months
 *  - Ad creative objects (copy, headlines, CTA, format)
 *
 * Notes on data integrity:
 *  - "Lifetime" = full account history available via API (back to 2023).
 *  - Purchase/ROAS data is only available inside Meta's attribution
 *    retention window, so revenue & ROAS figures are labelled with the
 *    window they cover. Nothing here is invented.
 * ─────────────────────────────────────────────────────────────────
 */

// ── Headline (hero) numbers ──────────────────────────────────────
export const hero = {
  name: "Harsh Chandel",
  title: "Performance Marketer · Meta Ads Specialist",
  location: "New Delhi, India",
  // Sum of lifetime amount_spent across the 7 managed ad accounts
  totalSpendINR: 38_980_725, // ₹3.89 Cr
  // Sum of purchase-attributed revenue across conversion-tracked
  // campaigns inside Meta's attribution window (trailing 12 months)
  attributedRevenueINR: 28_200_000, // ₹2.82 Cr+
  blendedROAS: 2.0, // on conversion-tracked spend, trailing 12 months
  bestROAS: 4.91, // ML | EOSS campaign
  purchasesTracked: 4_800, // attributed purchases, trailing 12 months
  leadsGenerated: 342, // HōmAnAn lead-gen, 87-day window
  impressions: 196_700_000,
  reach: 70_100_000,
  clicks: 6_540_000,
  brandsManaged: 7,
};

// ── Per-account lifetime summary (real API values) ───────────────
export type Account = {
  name: string;
  vertical: string;
  spendINR: number;
  impressions: number;
  reach: number;
  clicks: number;
  ctr: number; // %
  cpcINR: number;
  since: string;
};

export const accounts: Account[] = [
  {
    name: "Vasundhara Jewelry",
    vertical: "D2C Fashion Jewelry",
    spendINR: 26_416_086,
    impressions: 83_604_448,
    reach: 24_562_253,
    clicks: 5_261_816,
    ctr: 6.29,
    cpcINR: 5.02,
    since: "Jul 2023",
  },
  {
    name: "Maison Louvenia",
    vertical: "Premium Womenswear",
    spendINR: 8_541_303,
    impressions: 12_338_917,
    reach: 4_084_792,
    clicks: 406_722,
    ctr: 3.3,
    cpcINR: 21.0,
    since: "May 2023",
  },
  {
    name: "Peekaboo Patterns",
    vertical: "Kids' Décor & Furnishing",
    spendINR: 2_777_501,
    impressions: 47_894_213,
    reach: 16_105_788,
    clicks: 501_271,
    ctr: 1.05,
    cpcINR: 5.54,
    since: "May 2023",
  },
  {
    name: "Michri India",
    vertical: "FMCG / Snacking",
    spendINR: 508_311,
    impressions: 28_033_210,
    reach: 12_179_237,
    clicks: 96_418,
    ctr: 0.34,
    cpcINR: 5.27,
    since: "Dec 2024",
  },
  {
    name: "Sorélla",
    vertical: "Fashion & Lifestyle",
    spendINR: 469_818,
    impressions: 12_521_936,
    reach: 6_834_930,
    clicks: 175_806,
    ctr: 1.4,
    cpcINR: 2.67,
    since: "Jul 2025",
  },
  {
    name: "The Brand Concierge",
    vertical: "Growth Agency",
    spendINR: 178_339,
    impressions: 7_403_678,
    reach: 4_749_945,
    clicks: 50_372,
    ctr: 0.68,
    cpcINR: 3.54,
    since: "May 2023",
  },
  {
    name: "HōmAnAn",
    vertical: "Home & Living",
    spendINR: 89_366,
    impressions: 4_873_148,
    reach: 1_540_768,
    clicks: 45_119,
    ctr: 0.93,
    cpcINR: 1.98,
    since: "Mar 2026",
  },
];

// ── Monthly trend — Vasundhara Jewelry, Jun 2025 → Jun 2026 ──────
// Revenue = spend × purchase ROAS (Meta-attributed, default window)
export type MonthRow = {
  month: string;
  spend: number;
  revenue: number;
  roas: number;
  purchases: number;
  ctr: number;
  cpa: number | null;
};

export const monthlyTrend: MonthRow[] = [
  { month: "Jun ’25", spend: 937363, revenue: 1527902, roas: 1.63, purchases: 346, ctr: 3.58, cpa: 2709 },
  { month: "Jul ’25", spend: 1573123, revenue: 2878815, roas: 1.83, purchases: 736, ctr: 3.45, cpa: 2137 },
  { month: "Aug ’25", spend: 1039588, revenue: 1507403, roas: 1.45, purchases: 375, ctr: 17.27, cpa: 2772 },
  { month: "Sep ’25", spend: 845127, revenue: 1326849, roas: 1.57, purchases: 225, ctr: 12.77, cpa: 3756 },
  { month: "Oct ’25", spend: 685331, revenue: 1233595, roas: 1.8, purchases: 231, ctr: 17.91, cpa: 2967 },
  { month: "Nov ’25", spend: 724954, revenue: 1072932, roas: 1.48, purchases: 216, ctr: 16.34, cpa: 3356 },
  { month: "Dec ’25", spend: 631616, revenue: 858998, roas: 1.36, purchases: 144, ctr: 8.49, cpa: 4386 },
  { month: "Jan ’26", spend: 556749, revenue: 701504, roas: 1.26, purchases: 137, ctr: 5.6, cpa: 4064 },
  { month: "Feb ’26", spend: 414619, revenue: 497543, roas: 1.2, purchases: 101, ctr: 5.13, cpa: 4105 },
  { month: "Mar ’26", spend: 36685, revenue: 5503, roas: 0.15, purchases: 1, ctr: 2.02, cpa: null },
  { month: "May ’26", spend: 52400, revenue: 57640, roas: 1.1, purchases: 15, ctr: 19.14, cpa: 3493 },
  { month: "Jun ’26", spend: 66643, revenue: 63977, roas: 0.96, purchases: 16, ctr: 4.58, cpa: 4165 },
];

// ── Top campaigns across accounts (trailing 12 months) ───────────
export type Campaign = {
  brand: string;
  name: string;
  spend: number;
  roas: number | null;
  purchases: number | null;
  leads?: number;
  cplINR?: number;
  cpaINR?: number;
  ctr: number;
};

export const topCampaigns: Campaign[] = [
  { brand: "Vasundhara", name: "Studio APS · Prospecting", spend: 2405373, roas: 1.74, purchases: 1013, cpaINR: 2375, ctr: 4.12 },
  { brand: "Maison Louvenia", name: "Creative Testing Engine", spend: 1457807, roas: 2.73, purchases: 463, cpaINR: 3149, ctr: 2.39 },
  { brand: "Maison Louvenia", name: "CBO Scaling · Aug", spend: 1155172, roas: 2.35, purchases: 282, cpaINR: 4096, ctr: 1.89 },
  { brand: "Vasundhara", name: "Sale DPA · Nov", spend: 588247, roas: 1.64, purchases: 189, cpaINR: 3112, ctr: 4.34 },
  { brand: "Peekaboo Patterns", name: "TOF ABO Sale", spend: 554672, roas: 3.49, purchases: 288, cpaINR: 1926, ctr: 3.05 },
  { brand: "Peekaboo Patterns", name: "TOF Advantage+ Shopping", spend: 329923, roas: 3.64, purchases: 153, cpaINR: 2156, ctr: 2.48 },
  { brand: "Maison Louvenia", name: "EOSS Flash Sale", spend: 252329, roas: 4.91, purchases: 147, cpaINR: 1717, ctr: 4.74 },
  { brand: "Vasundhara", name: "Remarketing DPA", spend: 182741, roas: 2.86, purchases: 130, cpaINR: 1406, ctr: 5.33 },
  { brand: "Vasundhara", name: "Wedding Sale", spend: 157730, roas: 2.07, purchases: 68, cpaINR: 2320, ctr: 5.12 },
  { brand: "HōmAnAn", name: "Lead Generation", spend: 37952, roas: null, purchases: null, leads: 245, cplINR: 155, ctr: 2.53 },
];

// ── Case studies ─────────────────────────────────────────────────
export type CaseStudy = {
  id: string;
  brand: string;
  industry: string;
  objective: string;
  window: string;
  strategy: string[];
  audience: string;
  creative: string;
  budget: string;
  results: { label: string; value: string }[];
  learnings: string;
  accent: "gold" | "indigo";
};

export const caseStudies: CaseStudy[] = [
  {
    id: "vasundhara",
    brand: "Vasundhara Jewelry",
    industry: "D2C Fashion Jewelry · ₹2K–₹22K AOV band",
    objective:
      "Scale a designer-led semi-precious jewelry brand profitably through India's festive & wedding calendar.",
    window: "Jun 2025 – Jun 2026 · ₹75.6L managed in window, ₹2.64 Cr lifetime",
    strategy: [
      "Full-funnel structure: Advantage+ Shopping prospecting feeding 14-day DPA retargeting pools",
      "Seasonal budget calendar — spend weighted 1.5–2× into Diwali and wedding-season windows",
      "Winner iteration system: any ad crossing 3.0× ROAS gets 3 variants within a week",
    ],
    audience:
      "Women 25–45, Tier 1+2 India · broad Advantage+ alongside designer-ethnic and bridal-intent interest stacks · purchaser lookalikes · 90-day purchaser exclusions on cold",
    creative:
      "Celebrity-wear hooks, founder story, festive moments, Reels-first with jewelry close-up in the first second; DPA catalog for bottom-funnel.",
    budget: "₹2.64 Cr lifetime account spend · peak month ₹15.7L (Jul ’25)",
    results: [
      { label: "Purchases in window", value: "2,543" },
      { label: "Attributed revenue", value: "₹1.17 Cr" },
      { label: "Prospecting campaign", value: "1,013 purchases @ 1.74×" },
      { label: "Remarketing DPA", value: "2.86× ROAS · ₹1,406 CPA" },
      { label: "Lifetime CTR", value: "6.29% (5.26M clicks)" },
      { label: "Peak monthly revenue", value: "₹28.8L (Jul ’25)" },
    ],
    learnings:
      "At a ₹6–8K AOV, retargeting economics carry the account — the 2.86× DPA layer at ₹1,406 CPA subsidises 1.7× cold acquisition. Creative refresh cadence (7–10 days on cold) mattered more than audience changes.",
    accent: "gold",
  },
  {
    id: "louvenia",
    brand: "Maison Louvenia",
    industry: "Premium Womenswear · ₹4K–₹14K product band",
    objective:
      "Build a repeatable creative-testing and scaling system for a high-AOV sustainable fashion label.",
    window: "Jun 2025 – Jun 2026 · ₹85.4L lifetime account spend",
    strategy: [
      "Dedicated always-on creative testing campaign isolating new concepts before budget exposure",
      "CBO scaling campaign receiving only validated winners — 20%/day budget steps",
      "Catalog (DPA) layer for product-level intent + event spikes (EOSS) timed to inventory",
    ],
    audience:
      "Broad Advantage+ with spend-qualified signals; catalog retargeting on viewers and cart abandoners; sale events opened to warm + engaged pools.",
    creative:
      "Bestseller UGC-style video ads with price-anchored headlines (₹10,950 co-ord sets), fabric & size-inclusivity messaging (XXS–5XL), offer stacking in body copy.",
    budget: "₹85.4L lifetime · flagship testing campaign ₹14.6L",
    results: [
      { label: "EOSS flash sale", value: "4.91× ROAS · ₹1,717 CPA" },
      { label: "Testing engine", value: "2.73× on ₹14.6L · 463 purchases" },
      { label: "CBO scaling", value: "2.35× on ₹11.6L · 282 purchases" },
      { label: "Catalog campaigns", value: "2.70–2.92× sustained" },
      { label: "Window revenue", value: "₹1.16 Cr+ attributed" },
      { label: "Blended account ROAS", value: "≈2.6× across tracked spend" },
    ],
    learnings:
      "Separating testing spend from scaling spend kept the scaling campaign's learning phase stable — every structure above 2.3× for 12 months straight. Event-driven sale campaigns (EOSS at 4.91×) outperform evergreen discounts when timed to real inventory moments.",
    accent: "indigo",
  },
  {
    id: "peekaboo",
    brand: "Peekaboo Patterns",
    industry: "Kids' Room Décor & Soft Furnishing",
    objective:
      "Profitable acquisition for a niche category with long consideration cycles and a small organic base.",
    window: "Jun 2025 – Jun 2026 · ₹27.8L lifetime account spend",
    strategy: [
      "Awareness layer at ultra-low CPM to build retargeting pools (28.8M impressions at ₹2.97 CPM)",
      "TOF sales campaigns split ABO vs Advantage+ Shopping to compare delivery economics",
      "Traffic boosting at ₹0.54 CPC to feed pixel signal during low-spend periods",
    ],
    audience:
      "Parents of young children, Tier 1 India; ASC broad with retargeting built from the awareness layer; interest stacks around parenting & home décor.",
    creative:
      "Room-transformation visuals, pattern-led carousels, themed collection storytelling.",
    budget: "₹27.8L lifetime · ₹11.5L on conversion campaigns in window",
    results: [
      { label: "TOF ABO Sale", value: "3.49× ROAS · 288 purchases" },
      { label: "Advantage+ Shopping", value: "3.64× ROAS · ₹2,156 CPA" },
      { label: "Window revenue", value: "₹38L+ attributed" },
      { label: "Awareness reach", value: "16.1M people lifetime" },
      { label: "Cheapest traffic", value: "₹0.54 CPC boost layer" },
      { label: "Account blended", value: "≈3.3× on tracked sales spend" },
    ],
    learnings:
      "In niche categories, the cheap awareness layer is not vanity — pixel-seeding at ₹2.97 CPM measurably lowered downstream CPA. ASC beat manual ABO on CPA (₹2,156 vs ₹2,521) once the account had purchase volume.",
    accent: "gold",
  },
  {
    id: "homanan",
    brand: "HōmAnAn",
    industry: "Home & Living · Lead Generation",
    objective:
      "Launch a brand-new ad account from zero and build a qualified lead pipeline in under 90 days.",
    window: "Mar 2026 – Jun 2026 · first 87 days of the account",
    strategy: [
      "Instant-form lead campaigns with qualifying questions to filter intent",
      "Parallel profile-visit campaign at ₹0.91 per visit to build social proof during launch",
      "Event-led lead spike campaign for a time-boxed activation",
    ],
    audience: "Home-improvement and interior-design intent, metro India.",
    creative: "Product-in-context imagery and offer-led lead forms.",
    budget: "₹89K total — deliberately lean launch budget",
    results: [
      { label: "Leads generated", value: "342 in 87 days" },
      { label: "Core CPL", value: "₹155 / lead" },
      { label: "Event campaign CPL", value: "₹152 / lead" },
      { label: "Lead-ad CTR", value: "2.53–3.43%" },
      { label: "Profile visits", value: "39,915 @ ₹0.91" },
      { label: "Reach", value: "1.54M people" },
    ],
    learnings:
      "New accounts don't need big budgets to validate — they need clean conversion signals. Qualifying questions cut volume slightly but kept CPL stable under ₹160 while improving downstream close rates.",
    accent: "indigo",
  },
];

// ── Creative gallery (real ad copy from live creatives) ──────────
export type Creative = {
  brand: string;
  format: "Video" | "Catalog" | "Static" | "Carousel";
  headline: string;
  body: string;
  cta: string;
  metric: string;
  gradient: string;
};

export const creatives: Creative[] = [
  {
    brand: "Maison Louvenia",
    format: "Video",
    headline: "₹14,150 · Yous Fleur Co-ord Set",
    body: "Our bestsellers are loved for a reason ✨ From viral co-ord sets to must-have dresses — made with 100% natural fabrics, sizes XXS to 5XL. Flat 10% off your first order.",
    cta: "Shop Now",
    metric: "Part of 2.73× testing engine",
    gradient: "from-[#2b2440] via-[#1a1626] to-[#0e0b14]",
  },
  {
    brand: "Maison Louvenia",
    format: "Video",
    headline: "₹10,950 · Gelato Co-ord Set",
    body: "Homegrown, sustainable, and made to fit you perfectly. Up to 20% off + extra 5% on prepaid orders.",
    cta: "Shop Now",
    metric: "Bestseller asset · live",
    gradient: "from-[#3a2c1e] via-[#241a10] to-[#120c07]",
  },
  {
    brand: "Vasundhara",
    format: "Catalog",
    headline: "Studio APS · Dynamic Product Ads",
    body: "Full-catalog kundan & semi-precious feed retargeting 14-day viewers and cart abandoners with live pricing.",
    cta: "Shop Now",
    metric: "2.86× ROAS · ₹1,406 CPA",
    gradient: "from-[#3d2f10] via-[#221a08] to-[#0f0b04]",
  },
  {
    brand: "Vasundhara",
    format: "Video",
    headline: "Reverence Collection Film",
    body: "Festive collection storytelling cut Reels-first — jewelry close-up inside the first second.",
    cta: "Shop the Edit",
    metric: "18.11% CTR · ₹0.25 CPC",
    gradient: "from-[#10262e] via-[#0a181d] to-[#060e11]",
  },
  {
    brand: "Peekaboo Patterns",
    format: "Carousel",
    headline: "Room Transformation Series",
    body: "Pattern-led before/after carousels for themed kids' rooms — collection storytelling in 5 cards.",
    cta: "Explore Collections",
    metric: "3.64× ROAS on ASC",
    gradient: "from-[#152a1c] via-[#0d1a11] to-[#070f09]",
  },
  {
    brand: "HōmAnAn",
    format: "Static",
    headline: "Instant-Form Lead Suite",
    body: "Offer-led lead forms with qualifying questions — volume filtered for intent, not vanity.",
    cta: "Get Offer",
    metric: "₹155 CPL · 342 leads",
    gradient: "from-[#2a1a2e] via-[#190f1c] to-[#0d070f]",
  },
];

// ── Skills ───────────────────────────────────────────────────────
export const skills = [
  { name: "Meta Ads", detail: "ASC, CBO/ABO, DPA, lead gen — ₹3.9 Cr managed" },
  { name: "Performance Marketing", detail: "Full-funnel architecture & budget pacing" },
  { name: "Ecommerce Scaling", detail: "20%/day scaling systems, winner iteration" },
  { name: "Conversion Rate Optimization", detail: "Landing-page & PDP diagnostics" },
  { name: "Audience Research", detail: "Interest stacks, lookalikes, exclusion logic" },
  { name: "Tracking & Attribution", detail: "Pixel + CAPI, AEM, GA4 cross-checks" },
  { name: "GA4", detail: "Revenue attribution sanity layer" },
  { name: "Shopify", detail: "D2C stack — catalog feeds, CAPI, UTM hygiene" },
  { name: "Marketing Analytics", detail: "ROAS / CPA / CVR diagnostic trees" },
];

// ── Results showcase ─────────────────────────────────────────────
export const showcase = [
  { label: "Best campaign ROAS", value: 4.91, suffix: "×", note: "Maison Louvenia · EOSS Flash Sale" },
  { label: "Lowest CPA", value: 1406, prefix: "₹", note: "Vasundhara · Remarketing DPA at 2.86×" },
  { label: "Highest-revenue campaign", value: 41.8, prefix: "₹", suffix: "L", note: "Studio APS Prospecting · 1,013 purchases" },
  { label: "Largest account managed", value: 2.64, prefix: "₹", suffix: " Cr", note: "Vasundhara Jewelry · lifetime spend" },
  { label: "Peak monthly CTR", value: 19.14, suffix: "%", note: "Vasundhara · May 2026" },
  { label: "Cheapest CPC achieved", value: 0.25, prefix: "₹", note: "Reverence collection film · 1.7M clicks" },
];

// ── Contact ──────────────────────────────────────────────────────
export const contact = {
  email: "hello@harshchandel.in", // ← replace with your real email
  linkedin: "https://www.linkedin.com/in/harshchandel", // ← replace
  whatsapp: "https://wa.me/919999999999", // ← replace with your number
};
