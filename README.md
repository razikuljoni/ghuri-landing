# Ghuri — The money app for Bangladeshi freelancers (demo landing)

**Live demo:** [ghuri-landing.vercel.app](https://ghuri-landing.vercel.app)

A full landing page rebuilt from the Kite Astro template (MIT) in the author’s own stack, under a new
name, with a new angle and design tokens. Not a copy: new brand, new copy, new palette, new currency
angle, rebuilt components in Next.js.

**Ghuri is a demo concept, not a real financial product.** All figures are sample data, labelled where
they appear. No real money moves here. Inspired by the Kite Astro template (MIT).

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
pnpm typecheck  # next typegen && tsc --noEmit
pnpm lint       # eslint
pnpm test       # Vitest unit tests
pnpm test:e2e   # Playwright (desktop + 360px mobile, axe)
```

Node ≥ 22 (`pnpm` 10). No environment variables are required to run locally.

## Deploy to Vercel

1. Push this repository to GitHub and import it in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
2. Vercel auto-detects `pnpm-lock.yaml` and runs `pnpm build`.
3. **Environment variables** (optional — see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL`: canonical URL for metadata, `/sitemap.xml`, and `/robots.txt`. If unset on Vercel, `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` is used automatically (falling back to `https://ghuri-landing.vercel.app` locally).

## Stack

Next.js 16 (App Router, Turbopack) + React 19 + TypeScript strict + Tailwind 4 + Motion (`motion`
package) + lucide-react. Fonts via `next/font/google` (Titan One, Gabarito, Hind Siliguri — self-hosted
at build, no runtime Google Fonts import). No backend, no accounts, no secrets, no paid services, no
raster images — the holo card foil and all visuals are CSS gradients / SVG / divs.

## Design tokens

| Token | Value | Role |
| --- | --- | --- |
| Paper | `#FFF6E9` | Page background |
| Ink | `#1B1713` | Text, borders, hard shadows |
| Mango | `#FFC531` | Hero field, primary accent |
| Leaf | `#2E9E5B` | Success, tax pot |
| Lilac | `#C6B0FF` | Currency section, secondary accent |
| Pink | `#FF9CC5` | Accent |
| Sky | `#7DD3FC` | Accent |

Display font: Titan One. Body: Gabarito. Bengali accent (wordmark only): Hind Siliguri.
Sticker language: 2.5px ink borders, hard offset shadows, rotated stickers, chunky pill buttons with
press-down active states.

## Sections (in order)

Nav → Hero (holo card, floating payment sticker, tax-pot chip, spinning “0% FX markup” badge,
scroll-linked kite string) → InvoiceDemo (invoice sent → paid, with status steps) → Currency (rolling
odometer balance, BDT/USD/EUR/GBP/JPY switcher, sample rates labelled) → TaxPot (slider + animated
progress, BDT amounts) → PhoneTour (4 screens: Home, Invoices, Tax pot, Card) → StickerWall (6 sample
quotes, labelled) → Pricing (3 plans, monthly/yearly switch, sample prices in ৳/month) → FAQ
(accessible accordion) → Footer → KiteString scroll link.

## Motion system

- `useScroll` + `useTransform` + `useSpring` scroll-linked string and parallax; `useMotionValue`
  pointer tilt on the holo card; `whileInView` reveals; spring “sticker slap” entrances; odometer
  `RollingNumber` (digit columns); `Magnetic` buttons (mouse only); CSS wave/spin/bob/rise keyframes.
- `MotionConfig reducedMotion="user"` + `prefers-reduced-motion` disables all of it; smooth scroll
  only when motion is allowed.

## Honesty note

- Every figure is sample data: balances, exchange rates, invoice amounts, tax calculations, prices.
- Currency section is labelled “Sample rates — not live FX” on the card and under the rate line.
- Sticker wall is labelled “Sample quotes — demo copy, not real testimonials”. No fake user counts,
  no fake ratings (the template’s “4.9 from 31,400 freelancers” line was dropped entirely).
- Pricing is labelled “Sample pricing for the demo — no real charges”.
- Footer: “Demo concept — Ghuri is not a real financial product. No real money moves here.”

## Budgets (stated; measured where the VM allows)

Lighthouse 90+ all categories, LCP < 2.5s, CLS < 0.1, INP < 200ms. Lighthouse was **not measured**
in this VM (no Lighthouse runner here) — measure on the deployed URL before claiming the numbers.

## Launch checklist

- [x] Sitemap (`/sitemap.xml`) + robots (`/robots.txt`)
- [x] Privacy (`/privacy`) + Terms (`/terms`) pages — minimal, honest demo text
- [x] No secrets in frontend code
- [x] Social preview (OG image generated at build via `app/opengraph-image.tsx`)
- [x] HTTPS — Vercel default on deploy
- [x] Mobile responsive — no overflow at 360px (e2e test)
- [x] Meta titles + descriptions on every page
- [x] Custom 404 page
- [x] Alt text / aria labels on visuals
- [x] No raster images at all (nothing to compress)
- [x] Contrast check — ink on paper/mango/lilac-soft/leaf-soft passes AA for text sizes used
- [x] Favicon — own kite SVG (`app/icon.svg`)
- [x] Broken-link check — internal anchors + `/privacy` + `/terms` covered by e2e
- [ ] Cookie banner — N/A: no cookies, no tracking, no analytics
- [ ] Form validation — N/A: no forms on the site
- [ ] Spam protection — N/A: no forms on the site
- [ ] Analytics — N/A: none installed by design

## Project structure

```
src/
  app/            layout (fonts + metadata), page, not-found, privacy, terms,
                  sitemap, robots, opengraph-image, icon.svg, globals.css
  components/ghuri/
                  data.ts (content), ui.tsx (Motion helpers, marks),
                  Nav, Hero, HoloCard, GhuriString, InvoiceDemo, Currency,
                  TaxPot, PhoneTour, StickerWall, Pricing, Faq, Footer
  lib/            money.ts (conversion, tax, pricing — pure, unit-tested),
                  site.ts (canonical URL resolution)
e2e/              smoke.spec.ts (Playwright desktop + mobile, axe)
.github/          workflows/ci.yml (typecheck, lint, unit tests, build)
```
