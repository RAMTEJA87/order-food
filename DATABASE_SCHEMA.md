# Database Schema

Engine: **PostgreSQL 16** (UUID primary keys, `timestamptz` timestamps, explicit `CHECK` constraints, Flyway versioned migrations).

## Applied Migrations

| Version | File | Description |
| --- | --- | --- |
| `V1` | `backend/src/main/resources/db/migration/V1__baseline.sql` | Enables `pgcrypto`, creates `restaurant_settings` table with `CHECK` constraints and indexes, and seeds the Hotel Green Zone profile (`gstin`, `gst_percentage`, `service_charge_percentage` set to `NULL`). |

## Tables

### `restaurant_settings`

Stores white-label restaurant configuration (`id`, `restaurant_name`, `tagline`, `address`, `phone`, `whatsapp_number`, `services_summary`, `house_rule`, `cuisine_summary`, `default_language`, `gstin`, `gst_percentage`, `service_charge_percentage`, `is_active`, `created_at`, `updated_at`).
