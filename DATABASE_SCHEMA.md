# Database Schema

Engine: **PostgreSQL 16** (UUID primary keys, `timestamptz` timestamps, explicit `CHECK` constraints, Flyway versioned migrations).

## Applied Migrations

| Version | File | Description |
| --- | --- | --- |
| `V1` | `backend/src/main/resources/db/migration/V1__baseline.sql` | Enables `pgcrypto`, creates `restaurant_settings`, and seeds Hotel Green Zone profile (`gstin`, `gst_percentage`, `service_charge_percentage` `NULL`). |
| `V2` | `backend/src/main/resources/db/migration/V2__menu_schema.sql` | Creates `categories`, `menu_items`, `menu_item_variants`, `menu_item_addons`, `combo_items`, and `daily_specials` with FKs, indexes, and `CHECK` constraints. |
| `V3` | `backend/src/main/resources/db/migration/V3__seed_green_zone_menu.sql` | Idempotent seed of 13 categories (including empty `Drinks`), 178 menu items, 3 variant items (6 variants), 4 combo item recipes (16 components), and 5 `NULL`-priced add-ons. |

## Menu Tables Summary

- `categories`: `id`, `slug`, `name_en`, `name_te`, `sort_order`, `section_group`, `station` (`BIRYANI | TANDOOR | CURRY | CHINESE | BREAD | BEVERAGE`), `is_active`.
- `menu_items`: `id`, `category_id`, `slug`, `name_en`, `name_te`, `description_en`, `description_te`, `diet_type` (`VEG | NON_VEG | EGG`), `base_price_paise` (nullable, `> 0`), `supports_spice_level`, `is_available`, `is_popular`, `is_combo`, `image_url`, `te_reviewed`, `needs_owner_review`, `review_note`, `sort_order`, `price_updated_at`.
- `menu_item_variants`: `id`, `menu_item_id`, `label_en`, `label_te`, `price_paise` (`> 0`), `sort_order`, `is_default`.
- `menu_item_addons`: `id`, `slug`, `name_en`, `name_te`, `price_paise` (nullable), `is_available`, `needs_owner_review`, `review_note`.
- `combo_items`: `id`, `combo_menu_item_id`, `component_label`, `quantity`, `sort_order`.
- `daily_specials`: `id`, `menu_item_id`, `special_date`, `note_en`, `note_te`, `is_active`.
