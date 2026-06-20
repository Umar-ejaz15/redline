# REDLINE

A mouse pad and desk pad storefront for PC gamers and desk pros. Speed, control, and hybrid weaves — engineered, honestly specced, and shipped fast. Red-on-dark, built for the dim-bias-lamp desk.

## Stack

- **Next.js 16** (App Router, Turbopack, React Compiler)
- **React 19**, **TypeScript 5**
- **Tailwind CSS v4** (OKLCH theme tokens in `app/globals.css`)
- **Zustand** (client-side cart + wishlist, persisted)
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (spec readouts)

## Run

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

```bash
pnpm build    # production build
pnpm lint     # eslint
```

## Structure

- `app/` — routes: home, shop, product detail, cart, checkout, order-success, wishlist, track-order, account, about, contact
- `components/` — `layout/` (header, footer, cart drawer, search, mobile nav), `store/` (product card, filters, grids, spec guide), `ui/` (button, badge, toast, skeleton)
- `lib/data.ts` — static product catalog + categories (the data layer; swap for Sanity later)
- `lib/orders.ts` — client-side order store (localStorage) powering checkout / track-order / account
- `store/` — Zustand cart + wishlist + toast stores
- `types/index.ts` — domain types

## Data layer

Products and categories are defined statically in `lib/data.ts`. There is **no CMS and no database wired up** yet — by design. To add a headless CMS later (e.g. Sanity), replace the functions in `lib/data.ts` (`getAllProducts`, `getProductBySlug`, `getCategories`, etc.) with CMS fetches and re-add the image component branch in `components/ui/ProductImage.tsx`.

Checkout is a **demo**: orders are saved to `localStorage` (`lib/orders.ts`), not a backend. Track-order and the account page read from the same local store. Wire a real backend + payment processor when ready.

## Design

- `PRODUCT.md` — strategic context (register, users, brand voice, anti-references, principles)
- `DESIGN.md` — visual system (OKLCH palette, typography, motion, components)

The palette is red-on-dark, all OKLCH, neutrals tinted toward the brand hue (~27). Red carries every meaningful accent; it never carries small body text (contrast).

## Notes

- Git history was reset — run `git init` to start a fresh repository.
- Removed: Sanity CMS, Drizzle/Neon database, admin dashboard, DB-backed auth. Re-add as needed.
