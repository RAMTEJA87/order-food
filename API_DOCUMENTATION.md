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
