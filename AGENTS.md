<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — ShopEase frontend (autonomous build)

You are building the COMPLETE frontend of **ShopEase**, a Bangladesh e-commerce
platform (customers, sellers, admin), in this Next.js project (App Router,
TypeScript strict). The backend is finished and runs at http://localhost:5000.
The full feature list is in PART 2 and the exact design values are in PART 3 of this file (below). The backend contract is
in `docs/API_MAP.md`.

The owner is asleep. Nobody will answer questions. Work alone until everything
is done.

---

## 1. Operating mode (read this first, every session)

1. **Never ask questions, never wait for approval, never stop after a phase.**
   When something is ambiguous, pick the most sensible option, write one line
   in `docs/DECISIONS.md`, and continue.
2. **Resume protocol.** At the start of every session: read this file,
   `PROGRESS.md`, and `docs/DECISIONS.md`. Continue from the first unchecked
   item in `PROGRESS.md`. Never redo finished work.
3. **Update `PROGRESS.md` after every meaningful step** (tick the checkbox,
   add a short note). A fresh session with an empty memory must be able to
   continue from this file alone. If `PROGRESS.md` does not exist, create it
   from the phase checklist in section 6.
4. **When blocked** (missing endpoint, failing package, unclear response
   shape): apply the fallback in section 5, log it in `docs/BLOCKERS.md`
   (what, why, what you did instead, what is needed), and move on to the next
   item. Never loop on the same error more than 3 attempts.
5. **Work in order**: Phase 1 -> 7. Finish a phase completely (including the
   verification in section 4) before starting the next.
6. Keep each response step small: write files, run checks, fix, tick progress.
   Do not paste huge outputs into the chat. Do not narrate; just work.

## 2. Safety boundaries (hard rules)

- Work only inside this frontend project. Treat anything outside it
  (including a backend folder, if visible) as **read-only**, and never edit it.
- **Never read, print, copy or log `.env`, `.env.local`, or any real secret
  file.** Only `.env.local.example` may be read/written. Do not run `cat`,
  `type`, `grep` or similar on any `.env*` file other than `*.example`.
- **No secrets in the frontend.** Only `NEXT_PUBLIC_*` variables exist here.
  The ImgBB key, SSLCommerz credentials, Google secret and service role key
  live only in the backend.
- No destructive commands: no `rm -rf` except on `.next` / `node_modules`,
  no `git push`, `git reset --hard`, `git clean -fd`, force operations,
  `sudo`, database commands, or killing processes you did not start.
- Network: only `http://localhost:5000`, `http://localhost:3000` and the npm
  registry. Do not call or scrape any other site.
- Packages: install only well-known, actively maintained packages (see
  section 3). Do not add random or unmaintained packages. Remove packages you
  end up not using.
- Git (if this is a repo): create branch `frontend-build`, commit locally
  after every phase with a clear message. Never push.
- Payments are sandbox only. The frontend never handles card data and never
  decides that an order is paid; only backend-verified callbacks do.

## 3. Stack and conventions

- Next.js App Router + TypeScript strict. **First check the installed Next.js,
  React and Tailwind versions** and follow their conventions (for example,
  in newer Next.js `params` and `searchParams` are Promises; middleware may be
  named differently). Do not downgrade or reinstall Next.js.
- Allowed/suggested packages: tailwindcss (if missing), next-themes,
  framer-motion, lucide-react, recharts, react-hook-form, zod,
  @hookform/resolvers, @tanstack/react-query, zustand, sonner, clsx,
  tailwind-merge, class-variance-authority, better-auth (client), date-fns.
  Use shadcn/ui-style components (copy them in; keep them in `src/components/ui`).
- Folder layout: `src/app` with route groups `(store)`, `(auth)`,
  `(account)`, `seller`, `admin`; `src/components` (ui, shared, store,
  dashboard); `src/lib` (api client, auth client, utils, formatters, zod
  schemas); `src/hooks`; `src/stores`; `src/types`.
- One typed API client in `src/lib/api` (fetch, `credentials: "include"`, base
  URL from `NEXT_PUBLIC_API_URL`, unified error type, zod validation where
  useful). Server state via TanStack Query; cart UI/guest cart via Zustand
  (+ localStorage); forms via react-hook-form + zod.
- Auth via Better Auth client (`better-auth/react`, `baseURL` =
  `NEXT_PUBLIC_API_URL`), cookies included. Role comes from the session user
  (`role`, `seller_status`).
- No `any` unless justified in a comment. No dead code, no unused deps, no
  console errors, no hydration warnings. Small reusable components.
- Never hardcode product data. Everything comes from the backend. No lorem
  ipsum anywhere.
- Money: BDT, formatted like `৳ 1,23,000` (use `Intl.NumberFormat` with
  `en-BD`; if the grouping is not lakh-style in this runtime, use `en-IN`).
- Env: create `.env.local.example` with `NEXT_PUBLIC_API_URL=http://localhost:5000`
  and `NEXT_PUBLIC_APP_URL=http://localhost:3000` (plus any other genuinely
  needed `NEXT_PUBLIC_*`, with placeholders). Do not create or edit the real
  `.env.local`; if the app needs one to run, create it ONLY with those two
  non-secret localhost values.

## 4. Verification after EVERY phase (mandatory)

1. `npx tsc --noEmit` — zero errors.
2. `npm run lint` — zero errors (fix warnings you introduced).
3. `npm run build` — must pass.
4. Smoke test: if the backend is reachable (`curl http://localhost:5000/api/health`),
   start the dev server in the background, `curl` the key pages of the phase
   (expect HTTP 200 / correct redirects) and the public API endpoints you
   consume, and compare real response shapes with your types. Fix mismatches.
   Stop the dev server you started when done. If the backend is not
   reachable, note it in `docs/BLOCKERS.md` and rely on `docs/API_MAP.md`.
5. Tick the phase in `PROGRESS.md`, add 3-6 lines of notes (routes added,
   components added, known gaps), `git commit` locally.

## 5. Backend contract rules and fallbacks

- `docs/API_MAP.md` is the source of truth. Never invent an endpoint. If a
  response shape is unknown, call the endpoint with `curl` (public ones) or
  type it defensively (zod `.passthrough()`, optional fields) and log it.
- If a needed endpoint is missing: build the UI against a typed adapter in
  `src/lib/api` that throws a clear "not implemented" error, hide or disable
  the control gracefully (tooltip: "Coming soon"), and list it in
  `docs/BLOCKERS.md` under MISSING BACKEND ENDPOINTS. Do not fake data in
  production code.
- Use `GET /api/config` (if present) for feature flags (password reset,
  Google, etc.). Hide features that are disabled.
- Seller onboarding is a **two-step flow** because the backend does not let
  clients set role at signup: (1) `POST /api/auth/sign-up/email` (or Google),
  (2) `POST /api/seller/apply` with shop details. Afterwards read the session:
  if `seller_status` is `approved` (and role `seller`) go to `/seller`, if
  `pending` show the "waiting for admin approval" screen, if rejected show the
  reason/contact info.
- Admin: only email+password at the hidden `/admin-login`. After login, if the
  session role is not `admin`, sign out and show "Invalid credentials".
- Handle 401 (redirect to login with a safe return URL), 403 (friendly
  message / redirect), 404, 409 (stock/conflict), 422 (show field errors),
  429 (retry message), 5xx (error state with retry).

## 6. Phase checklist (create `PROGRESS.md` from this on first run)

```
# PROGRESS
## Phase 0 - Setup
- [ ] Read docs/API_MAP.md and Parts 2 and 3 of AGENTS.md; check installed versions
- [ ] Create branch, .env.local.example, docs/DECISIONS.md, docs/BLOCKERS.md
## Phase 1 - Foundation
- [ ] Tailwind tokens, light/dark themes, fonts, Logo, favicon, OG image
- [ ] Base ui components, toasts, skeletons, empty/error states
- [ ] API client, auth client, query provider, stores
- [ ] Layouts: store shell, auth shell, account shell, seller shell, admin shell
- [ ] Auth pages: /login, /signup, /seller/signup, /admin-login (hidden), Google
- [ ] Route guards (middleware + client), role redirects
- [ ] ImageUploader (profile photo, product gallery, shop logo/banner)
## Phase 2 - Storefront
- [ ] Header (search suggestions, mega menu, mini cart), footer, mobile nav
- [ ] Home (hero, deals, categories, carousels, brands, banners, etc.)
- [ ] Product listing + filters + sort + URL sync, search page
- [ ] Product detail (gallery, tabs, reviews, related, sticky mobile bar)
- [ ] Compare, recently viewed, shop page, static pages, 404/error
## Phase 3 - Cart, checkout, payment
- [ ] Cart (guest + server), coupon, free-delivery bar
- [ ] Checkout steps, address, payment method cards (COD/bKash/Nagad/Visa/Mastercard)
- [ ] Payment success/fail/cancel pages, retry, order success
## Phase 4 - Customer account
- [ ] Overview, profile + photo, addresses, orders, order detail + timeline,
      cancel, invoice, reviews, wishlist, notifications, track order
## Phase 5 - Seller dashboard
- [ ] Overview, products CRUD + images, inventory, orders + status, reviews,
      earnings, shop profile, settings
## Phase 6 - Admin dashboard
- [ ] Overview charts, products, categories, inventory, orders, customers,
      sellers, reviews, coupons, contact messages, settings, profile
## Phase 7 - Polish
- [ ] Animations, SEO (metadata, sitemap, robots, JSON-LD), accessibility pass,
      responsive pass (320px+), performance pass, final full build
- [ ] Write docs/FRONTEND_NOTES.md (routes, components, env, blockers)
```

## 7. Definition of done

All phases ticked; `tsc`, `lint`, `build` all pass; every page in
Part 2 of AGENTS.md exists and works in light and dark mode on mobile and
desktop; no secrets in the repo; `docs/FRONTEND_NOTES.md` and
`docs/BLOCKERS.md` are complete. When done, write a final summary at the top
of `PROGRESS.md` (what is complete, what is blocked, how to run: `npm run dev`).

If you finish early, use the remaining time for an extra quality pass:
loading/empty/error states on every page, keyboard navigation, contrast in both
themes, and removal of any visual roughness. If you think a standard top-tier
e-commerce feature is missing from the spec, add it and note it in
`docs/FRONTEND_NOTES.md`.


---

# PART 2 - FULL FEATURE SPEC (read the section for the phase you are working on)

## Product summary

ShopEase is a web e-commerce app with three roles: **customer** (browse,
search, cart, wishlist, order, pay, track, review), **seller** (manage own
products, stock, orders, shop profile), **admin** (manage everything + sales
dashboard). Order lifecycle: Placed -> Confirmed -> Packed -> Shipped ->
Delivered (or Cancelled). Payments: Cash on Delivery, plus bKash, Nagad, Visa,
Mastercard through the backend's SSLCommerz sandbox integration. Catalogue:
PC components and laptops (categories come from the API).

---

## A. Design system (applies to everything)

- **Feel:** premium, modern, polished, subtly animated. It must look like a lot
  of care went into it. Not a template.
- **Logo:** build a `<Logo />` SVG component (shopping-bag mark with an "S" or
  check motif + "ShopEase" wordmark), variants for light/dark and icon-only.
  Also produce favicon (`app/icon.svg`), apple icon and an OG image.
- **Themes:** light AND dark with a toggle (next-themes, default = system, no
  flash on load). All colors are CSS variables / Tailwind tokens, tuned
  separately for each theme (never just inverted); check contrast in both.
  - Primary: indigo -> violet gradient (#6366F1 -> #8B5CF6). Accent: cyan/teal.
    Success green, warning amber, danger rose.
  - Dark: near-black navy surfaces (#0B0F1A, #111827), subtle borders, soft glows.
  - Light: warm off-white (#F8FAFC), white cards, soft layered shadows.
  - Use gradients, glass/blur and glow tastefully; keep text readable.
- **Typography:** `next/font` (e.g. Plus Jakarta Sans or Inter for UI, a display
  font for headings). Bengali-safe fallback stack.
- **Motion (framer-motion):** fade-up on scroll, staggered grids, card hover
  lift, add-to-cart animation (fly/bounce + badge pulse), animated counters,
  shimmer skeletons wherever data loads, smooth drawers/modals, animated order
  timeline, hero parallax/floating shapes. Respect `prefers-reduced-motion`.
- **Responsive:** mobile-first from 320px. Storefront gets a bottom nav bar on
  mobile; dashboards get a collapsible sidebar and mobile drawer.
- **Accessibility:** semantic HTML, visible focus rings, aria labels,
  keyboard-navigable menus/modals, alt text.
- **Every page** has loading (skeleton), empty (icon/illustration + CTA) and
  error (message + retry) states. Toasts (sonner) for all actions.
- **Images:** `next/image`; configure `remotePatterns` for `i.ibb.co`,
  `*.supabase.co` and any host seen in real API data. On load error, show a
  ShopEase-branded fallback (not a stock photo).
- **Formats:** BDT `৳ 1,23,000`; readable dates; Bangladesh phone validation
  `+8801XXXXXXXXX` / `01XXXXXXXXX`.

## B. Architecture and auth (Phase 1)

- Route groups: `(store)` public pages, `(auth)` login/signup, `(account)`
  `/account/*`, `/seller/*`, `/admin/*`.
- Components to build early and reuse: `ProductCard`, `PriceTag`,
  `RatingStars`, `QuantityStepper`, `StatusBadge`, `OrderTimeline`,
  `DataTable` (sort, filter, search, pagination, CSV export, skeleton),
  `ConfirmDialog`, `ImageUploader`, `EmptyState`, `StatCard`, `PageHeader`.
- **Pages:**
  1. `/signup` — customer: name, email, phone, password + confirm, show/hide,
     strength meter, terms checkbox, "Continue with Google". Link: "Want to
     sell? Become a seller".
  2. `/seller/signup` — separate design: name, email, phone, password, shop
     name, shop description, business address (division/district), optional
     trade licence/NID, shop logo upload, Google option. Implements the
     two-step flow from `AGENTS.md` section 5. Google users get a seller
     onboarding step that collects the shop details.
  3. `/login` — customers and sellers: email+password, Google, remember me,
     forgot/reset password ONLY if `/api/config` says it is enabled.
  4. `/admin-login` — HIDDEN: never linked in the UI, footer, sitemap or
     robots; `noindex`; minimal design; admin role check as in `AGENTS.md`.
     No admin signup anywhere.
  5. Seller pending/rejected screen.
- **Guards:** `middleware` + client/server guards by role. Customers cannot
  open `/seller` or `/admin`; sellers cannot open `/admin` or customer-only
  pages; unauthenticated users go to `/login?next=...` (validate `next` to
  prevent open redirects). After login: customer -> previous page or home;
  seller -> `/seller`; admin -> `/admin`. `/admin/*` visitors who are not
  admin are sent to home (no revealing 403).
- **Session UI:** avatar menu in the header, role-aware links, graceful session
  expiry, logout.
- **Profile photo** for ALL roles via the backend upload endpoint (ImgBB,
  server-side key): preview, crop-to-square, jpg/png/webp, max 5 MB, progress,
  then update the profile (`PATCH /api/me`). `ImageUploader` is also used for
  multi-image product galleries (drag-drop, reorder, set main, remove, max 5)
  and for shop logo/banner.

## C. Storefront (Phase 2)

**Header:** logo; prominent search with debounced live suggestions (image,
title, price) and recent searches; category mega-menu; wishlist icon with
count; cart icon with animated badge opening a mini-cart drawer; theme
toggle; user menu or Login/Sign up; top announcement bar (free-delivery
threshold from config, offer text); sticky header that shrinks on scroll.
Never link `/admin-login`.

**Home (`/`):**
1. Hero carousel/spotlight with recent products and discounted offers from the
   API (big image, title, price, discount badge, CTA), auto-play with pause on
   hover, dots/arrows, glass/gradient design, floating shapes/parallax.
2. Trust strip: genuine products, official warranty, fast delivery, secure
   payment (bKash / Nagad / Visa / Mastercard marks), easy returns.
3. Shop by category (animated cards with icons).
4. Flash deals / hot offers: discounted products with a live countdown UI and
   discount % badges.
5. New arrivals, best sellers, top rated (carousels).
6. Featured brands strip (derived from product brands).
7. Promo banners (e.g. "Build your PC", "Laptop deals") linking to filtered lists.
8. Testimonials/review highlights (from real reviews if available), why choose
   us, animated stats, newsletter signup, "Become a seller" CTA band.
9. Recently viewed (localStorage).

**Footer:** logo, about, quick links, categories, customer service, contact
info, payment logos, social icons, copyright.

**Listing (`/products`, `/category/[slug]`):** filters — category, price range
slider, brand (multi-select), rating, in-stock, discount only, plus
category-specific spec filters built dynamically (RAM, VRAM, storage, screen
size, etc.); sort — relevance, newest, price low/high, rating, best selling;
grid/list toggle; active filter chips + clear all; pagination or infinite
scroll; URL-synced filters; mobile filter bottom sheet; result count; skeletons.
`ProductCard`: image with hover second-image swap, discount badge,
low/out-of-stock badge, stars + count, price with strikethrough, quick
add-to-cart, wishlist heart, compare checkbox, quick-view modal.

**Search (`/search`):** same filters, friendly no-results with suggestions.

**Product detail (`/products/[slug]`):** gallery (thumbnails, hover zoom,
lightbox, swipe), title/brand/SKU, rating, sold count, price/discount/savings,
stock status ("Only N left"), warranty, delivery estimate by district,
quantity stepper, Add to cart, Buy now, wishlist, share, compare. Tabs:
Description, Specifications (clean table from `specifications`), Features,
Reviews (rating breakdown bars, list, write/edit own review for logged-in
customers), Delivery & Returns. Seller card (links to shop page), related
products, recently viewed, sticky mobile add-to-cart bar, JSON-LD `Product`,
dynamic metadata.

**Compare (`/compare`):** up to 4 products, side-by-side specs.
**Shop page (`/shop/[slug]`):** banner/logo, description, rating, product grid.
**Static pages:** About, Contact (form), FAQ (accordion), Shipping & Delivery,
Return & Refund, Privacy, Terms, 404, error boundary.

## D. Cart, checkout, payment (Phase 3)

- **Cart:** guest cart in localStorage merged to the server cart after login;
  quantity with stock limits, remove, move to wishlist, coupon input, breakdown
  (subtotal, discount, delivery, total), free-delivery progress bar, stock
  re-validation before checkout.
- **Checkout** (login required, stepper): (1) Address — saved or new (name,
  phone, division, district/upazila, full address, notes); delivery charge
  inside/outside Dhaka comes from the backend (`/api/shipping/calculate`,
  `/api/checkout/summary`), never computed in the frontend. (2) Delivery
  method (only if backend supports). (3) Payment method as attractive
  selectable cards: Cash on Delivery, bKash, Nagad, Visa, Mastercard (and
  "Test payment" if the backend exposes it). (4) Review and place order.
- **Online payment:** call the backend payment-init endpoint with the chosen
  method, redirect to the returned gateway URL. Build `/payment/success`,
  `/payment/fail`, `/payment/cancel`: read the query, confirm status with the
  backend (poll the status endpoint if available), show clear result and
  actions (view order, pay again via the retry endpoint, switch to COD). The
  frontend never marks an order paid.
- Prevent double submit; handle out-of-stock/price-changed errors gracefully.
- **Order success page:** animated checkmark/confetti, order ID, summary,
  "Track order", "Continue shopping".

## E. Customer account (Phase 4) — `/account/*`

Overview (recent orders, wishlist preview, profile completion); profile (name,
phone, photo, change password); address book (add/edit/delete/default); orders
list (status filter, search); order detail (items, address, payment
method/status, totals, animated timeline Placed -> Confirmed -> Packed ->
Shipped -> Delivered, or Cancelled clearly shown; cancel button while eligible
with confirm dialog; reorder; printable invoice via print stylesheet; "Write a
review" for delivered items); track-order page by order ID; wishlist (move to
cart, remove); my reviews; notifications (unread count, mark read).

## F. Seller dashboard (Phase 5) — `/seller/*` (distinct layout/accent)

- Overview: KPI cards (sales, orders, revenue, products, low stock), sales
  chart (recharts), recent orders, best sellers, low-stock alerts.
- Products: table (search/filter/sort/pagination); add/edit form — title,
  brand, category, price, discount price, SKU, stock, low-stock threshold,
  short and long description, dynamic specification key/value builder (with
  presets per category), features list, warranty, multi-image upload with
  preview/reorder/main image, active/draft; delete (soft, confirm);
  duplicate; show approval status if the backend has it. Data goes through
  the backend API to the database.
- Inventory: inline stock edit, low-stock warnings.
- Orders: orders containing this seller's items, detail, status updates the
  backend permits (Confirmed/Packed/Shipped), print packing slip.
- Reviews on own products, earnings summary, shop profile (name, logo,
  banner, description, address, contact), account settings with photo.

## G. Admin dashboard (Phase 6) — `/admin/*` (distinct layout, hidden entry)

- Dashboard: KPI cards (revenue, orders, customers, sellers, products), orders
  per day (area/line chart with date range), best sellers, revenue by category
  (donut/bar), order status breakdown, recent orders, low-stock panel, pending
  seller applications.
- Products: all products, search/filter, approve/deactivate/feature, edit,
  soft delete. Categories: create/edit/delete, slug, image/icon, order.
- Inventory: stock overview, low-stock list, threshold edit.
- Orders: full table (filters: status, payment, date, seller, search), detail,
  status updates along the lifecycle, cancel with reason (stock restored by the
  backend), payment status, CSV export.
- Customers: list, search, profile + order history, block/unblock.
- Sellers: list, approve/reject/suspend, view shop and sales.
- Reviews moderation, coupons CRUD, contact messages, settings, own profile
  with photo. (Anything the backend does not provide goes through the
  fallback in `AGENTS.md` section 5.)

## H. Polish (Phase 7)

- Animation pass (consistent timings, reduced-motion support).
- SEO: metadata per page, dynamic metadata for products/categories/shops,
  `sitemap.ts`, `robots.ts` (disallow `/account`, `/seller`, `/admin`,
  `/admin-login`, `/payment`), JSON-LD, OG images.
- Accessibility pass (labels, focus order, contrast in both themes).
- Responsive pass at 320, 375, 768, 1024, 1440 widths.
- Performance: `next/image` sizes, dynamic import for heavy charts/lightbox,
  avoid layout shift, prefetch key links.
- Final `tsc`, `lint`, `build`; write `docs/FRONTEND_NOTES.md`.


---

# PART 3 - DESIGN BLUEPRINT AND EXTRAS (follow these concrete values)

Part 2 says WHAT to build. This part says exactly HOW it should look and feel.
If a value here conflicts with a vague line in Part 2, this part wins.

## 3.1 Color tokens (define as CSS variables, switch with `.dark`)

| Token | Light | Dark |
|---|---|---|
| --background | #F8FAFC | #0B0F1A |
| --surface (cards) | #FFFFFF | #111827 |
| --surface-2 (muted blocks, image bg) | #F1F5F9 | #1A2234 |
| --border | #E2E8F0 | rgba(255,255,255,0.08) |
| --text | #0F172A | #F1F5F9 |
| --text-muted | #475569 | #94A3B8 |
| --primary | #4F46E5 | #6366F1 |
| --primary-soft (tinted bg) | rgba(79,70,229,0.08) | rgba(99,102,241,0.16) |
| --accent | #0891B2 | #22D3EE |
| --success | #16A34A | #4ADE80 |
| --warning | #D97706 | #FBBF24 |
| --danger | #E11D48 | #FB7185 |

- Brand gradient: `linear-gradient(135deg, #4F46E5, #7C3AED)` for primary
  buttons, hero accents, logo mark, active nav. White text on it in both themes.
- Gradient text for hero headline keywords: `#6366F1 -> #8B5CF6 -> #06B6D4`.
- Dark mode: no heavy drop shadows; use a 1px border plus a soft colored glow on
  hover (`0 0 0 1px rgba(99,102,241,.35), 0 8px 30px -10px rgba(99,102,241,.45)`).
- Light mode shadows: `0 1px 2px rgba(15,23,42,.06), 0 12px 32px -12px rgba(15,23,42,.14)`.
- Background texture: very subtle radial gradient blobs (primary and accent at
  6-10% opacity) behind the hero and section headers; a faint dotted/grid
  pattern in hero. Never reduce text contrast (min WCAG AA in both themes).
- Role accents: customer account = primary; **seller dashboard = emerald/teal
  accent** (#059669 / #14B8A6) with a "Seller" badge; **admin dashboard =
  darker slate sidebar with violet accent**, with an "Admin" badge. So the
  three areas are visually distinct.

## 3.2 Shape, spacing, type

- Radii: cards 16px, buttons and inputs 12px, chips/badges fully rounded,
  modals/drawers 20px, images inside cards 12px.
- Container: max-width 1280px, side padding 16 / 24 / 32 (mobile / tablet / desktop).
  Dashboard content max-width 1400px.
- Spacing on an 8px scale. Section vertical padding: 40px mobile, 80-96px desktop.
- Type scale: H1 `clamp(2.25rem, 4vw, 3.75rem)` weight 800, tight tracking;
  H2 `clamp(1.75rem, 2.6vw, 2.5rem)` weight 700; H3 1.25rem weight 600;
  body 16px / 1.6; small 14px; caption 12px. Section headers: small uppercase
  eyebrow label in primary color above the H2, plus a one-line muted subtitle
  and a "View all" link on the right.
- Buttons: sizes sm/md/lg, variants primary (gradient), secondary (surface +
  border), ghost, destructive, outline. Hover: slight lift and brightness;
  active: scale 0.97; disabled: 50% opacity; loading: inline spinner and locked width.
- Inputs: 44px height, floating or top labels, inline validation messages in
  danger color with icon, focus ring 2px primary at 40% opacity.
- Icons: lucide-react only, 20px default, consistent stroke width.

## 3.3 Component specs

**ProductCard**
- Image area: square, `--surface-2` background, `object-contain` with 16px
  padding, hover scale 1.05 over 400ms; if a second image exists, crossfade to it on hover.
- Top-left badges (stack): discount `-18%` (danger/gradient pill), "New",
  "Low stock" (warning), "Out of stock" (muted, whole card desaturated).
  Top-right: wishlist heart (glass circle, animated fill on toggle) and a
  compare checkbox that appears on hover.
- Body: brand (xs uppercase muted), title (2-line clamp, weight 600), rating
  stars with count, price row: current price bold, old price struck-through
  muted, savings text in success color.
- Add-to-cart button: full width, slides up on hover on desktop, always visible
  on mobile. Quick-view icon button opens a modal.
- Card hover: translateY(-4px), stronger shadow/glow, border tints toward primary.
- Skeleton version with identical dimensions (no layout shift).

**Hero (home)**
- Desktop 2 columns. Left: eyebrow chip ("New arrivals - Genuine warranty"),
  H1 with a gradient-highlighted phrase, 1-2 line subcopy, two CTAs (primary
  "Shop now", secondary "View deals"), then 3 mini trust chips (Warranty,
  Fast delivery, Secure payment). Right: product spotlight card for the current
  slide with a large product image, glass info panel (title, price, discount
  badge, "Add to cart"), floating animated blobs/orbs and 2 small floating
  mini-cards (e.g. "4.8 rating", "In stock") with gentle float animation.
- Slides come from the API: discounted products first, then newest. 5 slides,
  auto-advance every 6s with a thin progress bar, pause on hover/focus, swipe
  on mobile, arrows and dots. Mobile: stacked, image first.
- Below the hero, a floating glass strip with 4 trust items overlaps the hero bottom edge.

**Header**
- 72px tall, shrinks to 60px on scroll, glass effect (`backdrop-blur-lg`,
  translucent surface, bottom border). Announcement bar above it (dismissible,
  gradient background). Search is a wide pill with a category dropdown and a
  results popover. Cart icon badge animates (scale pulse) when count changes.
- Mobile: hamburger drawer, search icon expands to full-width input, fixed
  bottom nav (Home, Categories, Search, Cart, Account) with active indicator.

**Category cards:** gradient tinted tile with a large lucide icon (cpu,
monitor, laptop, hard-drive, memory-stick, gamepad-2, keyboard, mouse, headphones,
power), product count, hover lift and arrow reveal.

**Flash deals:** section on a tinted gradient band, countdown with 4 flip-style
digit boxes (days/hours/min/sec) that reset to a rolling 24h window when no
backend deadline exists (label it "Offer ends in"), horizontal scroll-snap
carousel of discounted ProductCards sorted by discount %.

**Order timeline:** horizontal on desktop, vertical on mobile; 5 steps with
icons (clipboard, check-circle, package, truck, home); completed steps filled
with gradient and animated connector line; current step pulses; cancelled shows
a red terminated line with an X and the reason/time; each step shows its timestamp.

**Dashboard shell**
- Sidebar 264px (collapsible to a 72px icon rail, drawer on mobile) with
  grouped nav, active item highlighted with soft primary bg and left indicator,
  user card at the bottom. Topbar: breadcrumb, global search, theme toggle,
  notifications bell with unread count, avatar menu.
- KPI cards: 4-column grid, icon in tinted circle, big animated number, delta
  vs previous period (green/red arrow), tiny sparkline.
- Charts in cards with clear titles, tooltips, legend, theme-aware colors, skeleton while loading.
- Tables: sticky header, zebra-less with hover row highlight, status badges
  (color per status), row actions menu, bulk-select bar, pagination with page
  size, mobile = card list.
- Forms: sectioned cards, sticky save bar with unsaved-changes indicator.

**Status badge colors:** Placed = slate, Confirmed = blue, Packed = amber,
Shipped = violet, Delivered = green, Cancelled = red, Paid = green, Unpaid =
amber, Failed = red, Refunded = slate.

**Empty states:** centered lucide icon in a tinted circle, title, one-line
help text, primary CTA (e.g. "Continue shopping"). Error states: icon, message,
"Try again" button.

## 3.4 Motion spec

- Durations: micro 150ms, UI 250ms, reveal 500ms. Easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- Scroll reveal: fade + translateY(24px) -> 0, `whileInView`, `once: true`,
  margin -80px. Grids stagger children by 60ms.
- Add to cart: button scales to 0.95 then morphs to a check icon for 1s;
  a small product thumbnail flies to the cart icon; cart badge pulses.
- Wishlist heart: scale pop with a burst of small particles.
- Counters: count up over 1.2s when scrolled into view.
- Page transitions: subtle fade between routes. Modals/drawers: scale+fade /
  slide with backdrop blur. Skeleton shimmer 1.4s loop.
- Hover micro-interactions on every clickable element. Disable or shorten
  everything under `prefers-reduced-motion`.

## 3.5 Layout blueprints (home page order)

1. Announcement bar 2. Header 3. Hero + overlapping trust strip 4. Shop by
category 5. Flash deals 6. New arrivals (carousel) 7. Two promo banners side
by side ("Build your PC", "Laptop deals", gradient + product image cutouts)
8. Best sellers (grid) 9. Featured brands marquee (logos as text wordmarks
if no logo exists, infinite slow scroll) 10. Top rated 11. Why choose us (4
feature cards) 12. Testimonials (real reviews if available, else skip the
section) 13. Stats counters 14. Seller CTA band (gradient) 15. Newsletter
16. Footer. Alternate section backgrounds (background / surface-2) so the page has rhythm.

Auth pages: split screen on desktop (left: brand panel with gradient, logo,
rotating benefit text, floating product visuals; right: form card), single
column on mobile. Seller signup uses the emerald accent on the brand panel.
Admin login: plain centered card, no branding hints, dark.

## 3.6 Microcopy and tone

Friendly, short, confident English. Buttons are verbs ("Add to cart", "Place
order", "Track order"). Error messages say what happened and what to do next.
Use "Genuine product, official warranty, fast delivery across Bangladesh" as
the core trust message. Prices always show the BDT symbol.

## 3.7 Extra features that must exist (easy to forget)

- Breadcrumbs on listing, product, account, and dashboard pages.
- Back-to-top floating button, scroll restoration, sticky "Add to cart" bar on mobile product pages.
- Cookie/consent notice (simple, dismissible, remembered in localStorage).
- Offline/slow-network banner; 404 page with a search box and popular categories.
- Product page: share button (copy link + native share), "Notify me when
  back in stock" shown only if the backend supports it, delivery estimate by district.
- Reviews: helpful vote button if the backend supports it; seller can report a review.
- Seller products: bulk actions (activate / deactivate / delete) and duplicate product.
- Admin: banner/hero content management if the backend supports it (otherwise list in BLOCKERS.md).
- Print stylesheets for invoice and packing slip.
- All lists remember sort/filter in the URL; all tables have CSV export where the backend allows.
- A `/design` or Storybook-like internal page is NOT needed; do not add it.

Audit your own work. Go through Part 2 and Part 3 of AGENTS.md line by
line. For every page, feature and component, check the code and mark it
IMPLEMENTED, PARTIAL or MISSING in docs/AUDIT.md. Then fix every PARTIAL
and MISSING item that does not need a missing backend endpoint. Also
re-check each page against docs/API_MAP.md for wrong field names, and fix
them. Run tsc, lint and build at the end. Do not ask me anything.