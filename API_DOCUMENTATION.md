# API Documentation

Base URL (local): `http://localhost:8080/api/v1`

## Error Response Format

All error responses from `GlobalExceptionHandler` and Spring Security handlers follow:

```json
{
  "timestamp": "2026-12-18T05:10:00Z",
  "status": 400,
  "code": "VALIDATION_ERROR",
  "message": "Request validation failed",
  "fieldErrors": [
    { "field": "name", "message": "must not be blank" }
  ]
}
```

## Phase 1 Endpoints

### `GET /api/v1/health` (Public)

Checks backend availability, database connectivity (`SELECT 1`), and current Flyway migration version.

**Response `200 OK`:**

```json
{
  "status": "UP",
  "service": "smart-dhaba-backend",
  "database": "UP",
  "flywayVersion": "1",
  "timestamp": "2026-12-18T05:10:00Z"
}
```

### `GET /api/v1/settings/public` (Public)

Returns active white-label restaurant metadata from `restaurant_settings` (never hardcoded in frontend).

## Phase 3 Endpoints — Menu & Review Flags

### `GET /api/v1/menu` (Public)
Query params: `?lang=en|te`, `?diet=VEG|NON_VEG|EGG`, `?q=<search>`, `?category=<slug>`
Returns `lastPriceUpdate`, ordered `categories`, `addons`, and filtered `items` (with `variants` and `comboComponents`).

### `GET /api/v1/menu/{id}` (Public)
Returns a single `MenuItemDto` by UUID (`404` if not found).

### `GET /api/v1/categories` (Public)
Returns active categories ordered by `sortOrder` (supports `?lang=en|te`).

### `GET /api/v1/specials` (Public)
Returns active `DailySpecialDto` entries for the current IST date.

### `GET /api/v1/addons` (Public)
Returns all `menu_item_addons` ordered by `sortOrder`.

### `GET /api/v1/admin/menu/review-flags` (Role: `ADMIN`)
Returns items needing owner review (`needsOwnerReview = true`), unreviewed Telugu translations (`teReviewed = false`), and flagged add-ons.

**Response `200 OK`:**

```json
{
  "restaurantName": "Hotel Green Zone",
  "tagline": "Authentic Andhra & Hyderabadi Flavours",
  "address": "Opp. CRR Polytechnic College, Mini Bypass Road, Vatluru",
  "phone": "94908 76929",
  "whatsappNumber": "94908 76929",
  "servicesSummary": "Dine-in, takeaway, party orders, outdoor catering",
  "houseRule": "Liquor and smoking strictly not allowed",
  "cuisineSummary": "Andhra and Hyderabadi focus: biryani, fry, curries, Chinese, tandoori, with a full veg section",
  "defaultLanguage": "en",
  "gstin": null,
  "gstPercentage": null,
  "serviceChargePercentage": null
}
```
