# Testing Checklist

## Automated Tests

### Phase 1 — Foundation
- [x] `FoundationIntegrationTest`: `GET /api/v1/health` returns `200`, `database=UP`, `flywayVersion=1` (verified via Embedded PostgreSQL)
- [x] `FoundationIntegrationTest`: `GET /api/v1/settings/public` returns Hotel Green Zone profile with `NULL` tax fields
- [x] `FoundationIntegrationTest`: CORS preflight (`OPTIONS`) allows `http://localhost:5173`
- [x] `FoundationIntegrationTest`: Unauthenticated protected route returns `401` with standard `ApiErrorResponse`
- [x] `GlobalExceptionHandlerTest`: 404 (`RESOURCE_NOT_FOUND`), 409 (`BUSINESS_CONFLICT`), 400 (`VALIDATION_ERROR` with `fieldErrors`), and 500 (`INTERNAL_ERROR`) verified (4/4 passing)
- [x] Frontend production build (`npm run build`) succeeded (`vite build`, 0 errors)
- [x] Live server HTTP check: `GET http://localhost:8080/api/v1/health` with `Origin: http://localhost:5173` returned `200` and `Access-Control-Allow-Origin: http://localhost:5173`; `GET http://localhost:8080/api/v1/settings/public` returned `200`; `GET http://localhost:5173/` returned `200`

## Manual Browser & Responsive Verification

- [ ] Phase 1: Browser opens `http://localhost:5173` and receives `200 OK` from `GET /api/v1/health` (not verified via browser automation because Chrome remote debugging was unavailable)
- [ ] Phase 1: Landing page visually inspected at `360px`, `768px`, and `1024px` in the green-and-cream palette (needs manual browser check)
