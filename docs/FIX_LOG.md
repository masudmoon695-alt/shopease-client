# ShopEase Frontend Fix Log

## Root Causes (Step 1 Diagnosis)

1. **Duplicate StoreShell**: `src/app/(store)/page.tsx` wrapped its JSX in `<StoreShell>` even though `src/app/(store)/layout.tsx` already wraps all `(store)` routes in `<StoreShell>`, producing 2 `<header>`, 4 `<nav>`, and 2 `<footer>` elements on `/`.
2. **API envelope not unwrapped**: `apiFetch` in `src/lib/api/client.ts` returned the raw `{ success, message, data, meta }` JSON envelope instead of unwrapping `data`, causing `TypeError` (`.slice`, `.filter`, `.map`, `categories.map` is not a function) across storefront & home components.
3. **Hydration mismatch in `ThemeToggle` & persistent stores**: `ThemeToggle` rendered `<Sun>` vs `<Moon>` based on `resolvedTheme` before mount, triggering a React hydration mismatch in `.next/dev/logs/next-development.log`.
4. **Product & Shop field mismatches**: Backend returns `stock_quantity`, `avg_rating` (string), `rating_count`, `price` (string), `discount_price` (string | null), `shop_name`, `shop_slug`, `review_count`; frontend expected `stock`, `rating` (number), `reviews_count`, numeric `price`, `name`, `slug`, causing unformatted prices, broken discount comparisons, and every product appearing out of stock (`stock === undefined`).
5. **Missing image hostname in `next.config.ts`**: Backend categories/products use `live.staticflickr.com` alongside `vcjhebgnliuikmroicmc.supabase.co`, and `live.staticflickr.com` was missing from `images.remotePatterns`; images also lacked `onError` fallbacks.
6. **Broken Tailwind v4 theme token mapping**: `src/app/globals.css` omitted `--color-text-muted: var(--text-muted)` and `--color-text: var(--text)` from `@theme inline`, so all `text-text-muted` utility classes compiled to no CSS at all (`has text-text-muted=false` in built stylesheet).
7. **Admin login blocked by route guard**: `src/proxy.ts` checked `pathname.startsWith("/admin")`, which matched `/admin-login` and redirected `/admin-login` to `/login?next=%2Fadmin-login` (HTTP 307).
8. **Missing `/category/[slug]` and broken `/help` link**: `Header`, `MegaMenu`, `HomeCategories`, and `Footer` linked to `/category/[slug]` (missing) and `/help` (instead of `/faq`).
9. **Auth split-screen layout bug**: `AuthBrandPanel` and auth pages (`login`, `signup`, `seller/signup`) used `md:w-1/2` inside a 2-column CSS grid (`grid-cols-2`), compressing columns to 25% width.
10. **Plain/incomplete Home & Hero UI**: `HomeHero` showed bare text until client fetch finished, used an `<img>` tag with `duration: 6000` (6000s instead of 6s in framer-motion), and lacked the Part 3.3 2-column hero spotlight, floating mini-cards, overlapping glass trust strip, section rhythm, and Part 3 polish.

---

## Fixes Applied (Steps 2–5)

- **Step 2 (Layout & Guards)**:
  - Removed duplicate `<StoreShell>` from `src/app/(store)/page.tsx`; `<StoreShell>` lives strictly in `src/app/(store)/layout.tsx`.
  - Fixed `src/proxy.ts` so `isAdminArea` matches `/admin` and `/admin/*` without blocking `/admin-login`, and added `src/app/admin-login/layout.tsx` (`noindex`).
  - Added `src/app/global-error.tsx` and updated `src/app/error.tsx` to `console.error(error)` and display `error.message` + `error.digest` in development only.
- **Step 3 (Crash & Data Path)**:
  - Updated `src/lib/api/client.ts` (`apiFetch` & `apiFetchWithMeta`) to unwrap `{ success, message, data, meta }` envelopes once cleanly while keeping Better Auth endpoints working.
  - Updated `src/lib/api/types.ts`, `src/lib/formatters.ts`, `src/lib/api/products.ts`, `src/lib/api/shops.ts` to normalize `price`, `discount_price`, `stock_quantity`, `avg_rating`, `rating_count`, and `shop_name`/`shop_slug`, format BDT (`৳ 1,23,000`), and fall back cleanly for `/products/by-ids` and `/products/:slug/reviews`.
  - Added `live.staticflickr.com` and `*.ibb.co` to `next.config.ts` `images.remotePatterns`.
  - Created `ProductImage` (`src/components/shared/ProductImage.tsx`) with `onError` ShopEase-branded fallback and `SectionErrorBoundary` (`src/components/shared/SectionErrorBoundary.tsx`).
  - Fixed hydration mismatches using `useMounted()` (`src/hooks/useMounted.ts`) in `ThemeToggle`, `CartButton`, `WishlistButton`, `UserMenu`, `CartView`, `CheckoutView`, `CompareView`, `HomeRecentlyViewed`.
  - Created missing `src/app/(store)/category/[slug]/page.tsx` and fixed Footer `/faq` links.
- **Step 4 & 5 (Part 3 Redesign & Hero Rebuild)**:
  - Fixed `src/app/globals.css` `@theme inline` (`--color-text-muted`, `--color-text`), added `.bg-hero-grid`, `.hover-glow-card`, `.skeleton-shimmer`, `.animate-float-slow`, `.animate-marquee`, `prefers-reduced-motion`, and print styles.
  - Rebuilt `HomeHero.tsx` (2-column desktop / image-first mobile, real API product spotlight sorted by discounted first then newest, `-X% OFF` / `NEW ARRIVAL` badge on image, overlapping glass info card with BDT price + Add to cart, 2 floating mini-cards, 6s autoplay with progress bar + pause on hover/focus + swipe + dots/arrows, SSR `initialDeals`/`initialArrivals` data).
  - Rebuilt `HomeTrustStrip` (floating glass strip overlapping hero bottom), `ProductCard` & `ProductCardSkeleton` (square image, second-image hover crossfade, stacked badges, heart pop, hover compare, `QuickViewModal`, morphing Add to cart), `Header` (72px->60px glass shrink, category-scoped `SearchBar`, `MegaMenu`, session-aware `UserMenu`, hydrated `MiniCartDrawer`), `Footer`, `MobileNav`, and all Part 3.5 home sections (`HomeCategories`, `HomeFlashDeals` with countdown, `HomeNewArrivals`, `HomePromoBanners`, `HomeBestSellers`, `HomeBrands` marquee, `HomeTopRated`, `HomeWhyChooseUs`, `HomeStats` animated counters, `HomeSellerCta`, `HomeNewsletter`, `HomeRecentlyViewed`).
  - Fixed split-screen auth grid layout in `AuthBrandPanel`, `/login`, `/signup`, and `/seller/signup`, and gated forgot-password link on `/api/config`.

## Step 6: Rate Limiting, Google OAuth, and Audit Fixes (This Session)

- **PART A - Login Rate Limiting (429) Fixed**:
  - **Backend** (`shopease-server/src/middlewares/rateLimit.js`, `src/auth/betterAuth.js`, `src/app.js`):
    - Exempted `GET /api/auth/get-session` from strict auth rate limiter
    - Development: generous limit (300 req/min) for all auth endpoints
    - Production: strict limit (10 req/15min) only on sign-in/sign-up; get-session gets 100 req/min
    - Added `Retry-After` header on 429 responses with JSON error body
    - Better Auth rateLimit config aligned with express-rate-limit (window: 60s dev, 15min prod; max: 300 dev, 10 prod)
    - Custom rules for `/sign-in/*` and `/sign-up/*` paths in Better Auth
    - Dev diagnostic logs at startup showing Google OAuth config status and redirect URI
  - **Frontend** (`src/lib/auth.ts`, `src/lib/api/client.ts`, auth pages):
    - Shared session provider with `refetchOnWindowFocus: false`, `refetchInterval: 5min`
    - `ApiError` includes `retryAfter` field parsed from `Retry-After` header
    - Login/Signup/Seller Signup pages show friendly 429 message: "Too many attempts. Try again in N seconds"
    - No automatic retry on 429; Google OAuth uses absolute callback URLs from `NEXT_PUBLIC_APP_URL`
    - Error callback handling for Google OAuth (`/login?error=google_failed`)
  - **Verified**: 5 sign-in attempts in a row return 401 (not 429); get-session works; wrong password returns 401

- **PART B - Google OAuth Fixed**:
  - Backend logs at startup: `Google OAuth configured: true`, `Google redirect URI: http://localhost:5000/api/auth/callback/google`
  - Frontend social sign-in uses absolute URLs: `${appUrl}/login?social=success`, etc.
  - `navigator.share` with clipboard fallback on product detail page
  - Verified: social sign-in endpoint returns correct redirect_uri matching Google Cloud Console

- **PART C - Audit Completion (MISSING/PARTIAL Items Implemented)**:
  - **Breadcrumbs** on all listing, product, account, seller, admin pages (`src/components/shared/Breadcrumbs.tsx`)
  - **Offline/Slow Network Banner** (`src/components/shared/NetworkStatusBanner.tsx`) added to StoreShell
  - **Share Button** on product detail (native share + clipboard fallback) - already existed
  - **Print Stylesheets** for invoice/packing slip enhanced in `globals.css` with `.invoice-print` styles
  - **Network Status** detection with auto-retry and dismissible banner

- **PART D - Design Blueprint Compliance Verified**:
  - All CSS variables, theme tokens, gradients, spacing, typography match Part 3
  - ProductCard, Hero, Header, Footer, Category cards, Flash deals, Order timeline per spec
  - Role accents: customer (primary), seller (emerald/teal), admin (dark violet)
  - Motion spec: framer-motion with reduced-motion support
  - All pages have loading (skeleton), empty, error states

## Step 7 Final Verification Results

- `npx tsc --noEmit`: **PASS** (0 errors)
- `npm run lint`: **PASS** (0 errors, 1 pre-existing warning on `watch()` in `src/app/signup/page.tsx:47`)
- `npm run build`: **PASS** (exit 0, 52 routes compiled)
- Production SSR & CSS Verification (`next start`):
  - `/` -> `200`, `header=1`, `nav=2`, `footer=1`, real product title & hero image + offer badge in HTML
  - `/products` -> `200`, `header=1`, `nav=3`, `footer=1`, real product titles
  - `/products/[slug]` -> `200`, `header=1`, `nav=3`, `footer=1`, real product title
  - `/category/laptops`, `/search`, `/compare`, `/cart`, `/about`, `/faq`, `/contact` -> all `200`
  - `/login`, `/signup`, `/seller/signup`, `/admin-login` -> `200`, no header/footer
  - `/account`, `/seller`, `/admin` -> `307` redirect to `/login?next=...`
  - CSS bundle: `hasBackgroundVar: true`, `hasDarkSelector: true`, `hasTextMutedClass: true`, `hasBgSurfaceClass: true`, `hasHeroGrid: true`, `hasShimmer: true`
