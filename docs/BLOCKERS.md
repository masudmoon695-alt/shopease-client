# BLOCKERS

## MISSING BACKEND ENDPOINTS

- Coupons: no coupon table/routes found in backend code; `/api/cart/coupon` and `/api/admin/coupons` appear in API_MAP "Additions" only. Frontend should hide/disable coupon input until backend ships it.

## UNRESOLVED / KNOWN GAPS

- Backend (http://localhost:5000) was not reachable during Phase 2 smoke tests (curl /api/health -> 000). Frontend relies on docs/API_MAP.md shapes; dev server smoke test deferred until backend is up.
