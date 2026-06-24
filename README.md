# Wyze Security System Builder

A responsive React prototype for configuring a Wyze home security bundle. Shoppers pick cameras, plans, sensors, and accessories in a four-step accordion builder while a live review panel keeps totals and line items in sync.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Features

- **Data-driven UI** — products, steps, pricing, and seed quantities live in [`src/data/bundleData.json`](src/data/bundleData.json)
- **Variant-aware quantities** — each color variant tracks its own count; the card stepper edits the active variant only
- **Synced steppers** — quantities update together in product cards and the review panel
- **Live totals** — subtotal, compare-at total, and savings recalculate on every change
- **Accordion builder** — step 1 opens by default; "N selected" reflects distinct products with quantity > 0 in that step
- **Save for later** — persists configuration to `localStorage` and restores it on reload

## Project structure

```
src/
  components/     UI building blocks (accordion, cards, review panel, steppers)
  data/           JSON catalog + typed loader
  utils/          cart math, pricing formatters, localStorage helpers
  App.tsx         App state and layout
public/products/  Product SVG thumbnails
```

## Decisions & tradeoffs

- **Product images:** SVG thumbnails inspired by the provided mockups are used instead of cropped bitmaps so assets stay crisp and lightweight in git.
- **Variant chip styling:** selection behavior and review-panel sync are implemented; active-chip visual polish was intentionally deferred per the brief.
- **Checkout:** the button shows a placeholder toast — there is no backend checkout flow in this prototype.
- **Required hub:** the Wyze Sense Hub has a minimum quantity of 1 and cannot be removed from the bundle.
- **Persistence scope:** saved state includes quantities, active variants, and the open accordion step.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
