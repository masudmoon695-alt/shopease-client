# BLOCKERS

## BACKEND ENDPOINT QUIRKS / PENDING MIGRATIONS

- **Product reviews endpoint (`GET /api/products/:slug/reviews`)**: Currently returns HTTP 500 (`column r.is_hidden does not exist` — migration `015_review_hidden` pending on backend). Frontend handles this gracefully in `getProductReviews()` and `ProductDetail.tsx` by showing the product's `avg_rating` and `rating_count` without crashing.
- **Batch product lookup (`GET /api/products/by-ids?ids=...`)**: Returns `{ success: true, data: [] }` for valid UUIDs and slugs. Frontend `getProductsByIds()` automatically falls back to parallel `/api/products/:idOrSlug` requests so Cart, MiniCartDrawer, Checkout, Compare, and Recently Viewed all resolve real products.
- **Coupons**: Backend coupon endpoints (`/api/cart/coupon`, `/api/admin/coupons`) and order placement require migration `014_coupons`. The `user_cart_coupons` relation does not exist, causing HTTP 500 on `/api/orders`. Cart coupon UI remains hidden until confirmed active. Order placement currently blocked until migration is run.
- **Server cart sync**: Backend expects `quantity` field (not `qty`). Frontend `syncGuestCart()` in `src/lib/api/cart.ts` now sends correct field.

## RESOLVED

- Backend at `http://localhost:5000` is reachable and CORS is configured for `http://localhost:3000` with `credentials: true`.
- Login rate limiting (429) fixed: dev 300/min, prod 10/15min; `Retry-After` header added.
- Google OAuth fixed: backend logs redirect URI at startup; frontend uses absolute callback URLs.
- Checkout flow fixed: address saved via `POST /me/addresses` first, then `addressId` sent in `POST /orders`.
