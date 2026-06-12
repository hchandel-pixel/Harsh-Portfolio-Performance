# Harsh Chandel — Performance Marketing Portfolio

Premium dark-luxury portfolio for a Senior Performance Marketer / Meta Ads
Specialist. Every metric on the site was pulled programmatically from the
Meta Marketing API (snapshot: 11 Jun 2026) — see `lib/data.ts` for the full
sourced dataset and labelling notes.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Recharts (dashboard charts, lazy-loaded)
- Framer Motion (scroll reveals, animated counters)
- next/font (Fraunces · Inter · IBM Plex Mono, zero layout shift)

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
```bash
npx vercel
```
Or push to GitHub and import the repo at vercel.com — zero config needed.

## Before launch — checklist
1. **Contact details** — update `contact` in `lib/data.ts` (email, LinkedIn, WhatsApp).
2. **Contact form** — currently a mailto fallback. Wire to Formspree/Resend or
   add an `app/api/contact/route.ts`.
3. **Domain** — change `metadataBase` in `app/layout.tsx` to your real domain.
4. **Testimonials** — replace the three placeholders in `components/Sections.tsx`.
5. **Creative images** — the gallery uses tonal gradients; export your ad
   creatives from Ads Manager and swap them in (Meta CDN thumbnail URLs
   expire, so they are intentionally not hardcoded).
6. **Refresh data** — re-pull metrics any time via the Meta Ads MCP and update
   `lib/data.ts`; everything on the page renders from that one file.

## Performance notes (Lighthouse 95+ targets)
- Charts are `next/dynamic`-imported so the landing paint ships minimal JS
- Fonts self-hosted via next/font with `display: swap`
- No external images; OG image is a static local PNG
- `prefers-reduced-motion` respected globally
