# Testing Checklist

## Automated Tests

### Phase 1 — Foundation
- [x] `FoundationIntegrationTest`: `GET /api/v1/health` returns `200`, `database=UP`, `flywayVersion=1` (verified via Embedded PostgreSQL)
- [x] `FoundationIntegrationTest`: `GET /api/v1/settings/public` returns Hotel Green Zone profile with `NULL` tax fields
- [x] `FoundationIntegrationTest`: CORS preflight (`OPTIONS`) allows `http://localhost:5173`
- [x] `FoundationIntegrationTest`: Unauthenticated protected route returns `401` with standard `ApiErrorResponse`
- [x] `GlobalExceptionHandlerTest`: 404 (`RESOURCE_NOT_FOUND`), 409 (`BUSINESS_CONFLICT`), 400 (`VALIDATION_ERROR` with `fieldErrors`), and 500 (`INTERNAL_ERROR`) verified (4/4 passing)
- [x] Live server HTTP check: `GET http://localhost:8080/api/v1/health` with `Origin: http://localhost:5173` returned `200` and `Access-Control-Allow-Origin: http://localhost:5173`

### Phase 2 — Design System & i18n
- [x] `i18n.test.js` (4/4 passing): full key parity and non-empty values between `en.json` and `te.json`, `localStorage` persistence (`smart_dhaba_lang`) + `<html lang>` sync, English fallback for missing Telugu strings, and paise-to-rupees formatting (`null`/`0` never rendered as `₹0`)
- [x] `DesignSystem.test.jsx` (7/7 passing): `FoodCard` Half/Full variant switching, null-price unavailable safety, Telugu item/variant rendering, `DietDot` (`VEG`/`NON_VEG`/`EGG`) accessible labels, `Input` validation error wiring, `Modal`/`Drawer` Escape handling, and `StyleGuidePage` English/Telugu toggle
- [x] Frontend production build (`npm run build`) succeeded (`vite build` with route-level code splitting, 0 errors)

### Phase 3 — Menu Backend & Seed Integrity
- [x] `MenuSeedAndApiTest`: 13 categories (including empty `Drinks`), 178 items, exact per-category counts verified
- [x] `MenuSeedAndApiTest`: zero orderable items have price `0` or `NULL`
- [x] `MenuSeedAndApiTest`: `pepper-fish` (`₹450`, unavailable, flagged), `chilli-mutton` (`NULL`, unavailable, flagged), and `thiphy-paneer` (flagged) verified
- [x] `MenuSeedAndApiTest`: re-running `V3__seed_green_zone_menu.sql` creates zero duplicate categories, items, variants, or add-ons
- [x] `MenuSeedAndApiTest`: `GET /api/v1/menu` variants + Telugu/diet filtering and `GET /api/v1/admin/menu/review-flags` RBAC verified

## Manual Browser & Responsive Verification

- [ ] Phase 1: Browser opens `http://localhost:5173` and receives `200 OK` from `GET /api/v1/health` (Chrome remote debugging unavailable during automation)
- [ ] Phase 2: Visual check of `/style-guide` and `/` in English and Telugu at `360px`, `768px`, and `1024px` for zero text clipping (open `http://localhost:5173/style-guide` in browser)
