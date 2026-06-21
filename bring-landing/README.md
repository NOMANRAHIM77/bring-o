# Bring — Landing Page

A pixel-faithful recreation of the "Bring" peer-to-peer delivery marketplace landing page, built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Frontend only — no backend/API calls, all data is static/mocked.

## Sections

1. **Navbar** — logo, nav links, sign in / request a product
2. **Hero** — headline, checklist, CTAs, traveler photo + route map card
3. **How it works** — 4-step process (yellow band)
4. **Marketplace** — search/filter bar + traveler cards grid
5. **Buy & Bring** — category pills + product request cards
6. **Testimonials** — review cards grid
7. **Footer** — brand, link columns, legal bar

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for production

```bash
npm run build
npm run start
```

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- [lucide-react](https://lucide.dev/) for icons
- `next/font` (Inter) for typography
- Placeholder imagery via picsum.photos (swap with real assets in `components/Hero.tsx` and `components/BuyAndBring.tsx`)

## Notes

- All copy, traveler/testimonial data, and product cards mirror the source design and are hard-coded as static arrays in their respective components — wire these up to a real API whenever a backend is ready.
- The brand yellow is defined as `brand` in `tailwind.config.ts` — change it there to retheme the whole site.
