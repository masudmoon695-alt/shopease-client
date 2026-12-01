# Frontend Notes — ShopEase

## Stack
- Next.js 16.4.6 (App Router, Turbopack), React 19, Tailwind 4, TypeScript strict.
- Packages: next-themes, framer-motion, lucide-react, recharts, react-hook-form, zod, @hookform/resolvers, @tanstack/react-query, zustand, sonner, clsx, tailwind-merge, class-variance-authority, better-auth (client), date-fns.

## Run
- `npm run dev` (dev server on http://localhost:3000). Backend must run at http://localhost:5000.
- Env: copy `.env.local.example` to `.env.local` (only localhost values).

## Routes
- Store: /, /products, /products/[slug], /search, /compare, /cart, /checkout, /payment/{success,fail,cancel}, /about, /contact, /faq, /shipping, /returns, /privacy, /terms, /shop/[slug]
- Auth: /login, /signup, /seller/signup, /admin-login (hidden)
- Account: /account, /account/profile, /account/addresses, /account/orders, /account/orders/[id], /account/wishlist, /account/reviews, /account/notifications, /account/track
- Seller: /seller, /seller/products, /seller/inventory, /seller/orders, /seller/reviews, /seller/earnings, /seller/shop, /seller/settings
- Admin: /admin, /admin/products, /admin/categories, /admin/inventory, /admin/orders, /admin/customers, /admin/sellers, /admin/reviews, /admin/coupons, /admin/contact, /admin/settings, /admin/profile

## Key components
- ProductCard, ProductListing, ProductDetail, CartView, CheckoutView, PaymentResult, CompareView, ShopDetail
- Account views under src/components/store/account/
- Seller/Admin views under src/components/store/seller and /admin
- Shared: Logo, RatingStars, QuantityStepper, OrderTimeline, StaticPage, BackToTop, CookieNotice

## Env
- NEXT_PUBLIC_API_URL, NEXT_PUBLIC_APP_URL (see .env.local.example)

## Blockers
- See docs/BLOCKERS.md (coupons missing backend; backend unreachable during build; server cart merge not integrated; review write/edit endpoints not available).
