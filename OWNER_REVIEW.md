# Owner Review Checklist

Items from the Hotel Green Zone source menu card and business profile requiring owner confirmation or pricing input. All items are exposed programmatically via `GET /api/v1/admin/menu/review-flags` and can be corrected in one click from the Admin Menu screen (Phase 8).

## 1. Business & Tax Settings (`restaurant_settings`)

- **GSTIN**: Left empty (`NULL`). Never invented.
- **GST Percentage & Service Charge**: Left empty (`NULL`). No tax or service charge is applied until configured by the owner.
- **Beverages / Desserts / Sides**: None printed on the source menu card. Created an empty **Drinks** category (`station=BEVERAGE`, `sort_order=13`) for the owner to populate.

## 2. Add-ons (`menu_item_addons`)

Seeded with `price_paise = NULL`, `is_available = false`, and `needs_owner_review = true`:
- Extra Gravy (`extra-gravy`)
- Extra Butter (`extra-butter`)
- Extra Cheese (`extra-cheese`)
- Extra Egg (`extra-egg`)
- Extra Raita (`extra-raita`)

## 3. Flagged Menu Items (`menu_items`)

| Item / Issue | Seeded State | Owner Action Needed |
| --- | --- | --- |
| **Pepper Fish** (`pepper-fish`) | Seeded at **₹450** (`45000` paise), `is_available=false`, `needs_owner_review=true` (other fish dishes are ₹240–₹250). | Confirm whether ₹450 is intentional or correct the misprint and enable availability. |
| **Chilli Mutton** (`chilli-mutton`) | Seeded with `base_price_paise = NULL`, `is_available=false`, `needs_owner_review=true`. Never shown as ₹0 or orderable. | Confirm price (check if ₹450 like Mutton 65) and enable availability. |
| **Thiphy Paneer** (`thiphy-paneer`) | Kept spelling as printed (`₹250`), `needs_owner_review=true`. | Confirm exact dish name. |
| **Family Pack & Jumbo Biryani** (4 combos) | Soft drinks ("250 ml Soft Drinks 2") stored as text description & `combo_items` (`250 ml Soft Drinks x 2`), `needs_owner_review=true`. | Confirm combo drink wording and stock linkage. |

## 4. Spelling Corrections Applied (Owner May Revert)

- `Curd Ruce` → `Curd Rice`
- `Drumstic` → `Drumstick`
- `Sezvan` → `Schezwan`
- `Capcicum` → `Capsicum`
- `Kaaju` / `Kaju` → kept consistent (`Cashew` / `Kaju` as listed per dish)
- `Chill Prawns` → `Chilli Prawns`
- `Peace` → `Piece`
- `Manchew` → `Manchow`
- `Moglai` → `Mughlai` (`mughlai-chicken-boneless` carries review note so owner may revert)
- Regional names kept as printed: `Kasturi Murga`, `Kodi Vepudu`, `Malaysian`.

## 5. Telugu Translations (`te_reviewed = false`)

All **178** seeded menu items carry spoken Telugu `name_te` (and `description_te` on combos) with `te_reviewed = false` so the owner or local staff can approve or refine them in Admin.
