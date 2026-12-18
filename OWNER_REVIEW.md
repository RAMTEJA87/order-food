# Owner Review Checklist

Items from the Hotel Green Zone source menu card and business profile that require owner confirmation or pricing input. None of these block development — stated defaults are applied until updated in Admin.

## Configuration & Settings (Section 2 & 11)

- **GSTIN**: Left empty (`NULL`) in `restaurant_settings`. Owner to enter once confirmed.
- **GST Percentage & Service Charge**: Left empty (`NULL`) in `restaurant_settings`. No taxes are invented or charged until configured.
- **Beverage / Drinks List**: No beverages, desserts, or sides are printed on the source menu card. An empty **Drinks** category will be created in Phase 3 for Admin population.
- **Add-on Prices**: Extra gravy, extra butter, extra cheese, extra egg, and extra raita will be seeded in Phase 3 with `NULL` price and `is_available=false` until the owner sets prices.

## Menu Card Items Requiring Review (to be seeded & flagged in Phase 3)

| Item / Issue | Current Handling | Owner Action Needed |
| --- | --- | --- |
| **Pepper Fish (₹450)** | Seeded at ₹450, `is_available=false`, `needs_owner_review=true` (other fish dishes are ₹240–₹250). | Confirm price or update in Admin Menu Editor. |
| **Chilli Mutton (price cut off)** | Seeded with `NULL` price, `is_available=false`, `needs_owner_review=true`. Never shown as ₹0 or orderable. | Set actual price (check if ₹450 like Mutton 65) and enable availability. |
| **Thiphy Paneer (₹250)** | Kept spelling as printed, `needs_owner_review=true`. | Confirm exact dish name. |
| **Combo Soft Drinks ("250 ml Soft Drinks 2")** | Interpreted as 2 drinks of 250 ml in combo description text, `needs_owner_review=true`. | Confirm combo drink inclusion wording. |
| **Spelling Corrections** | Curd Ruce → Curd Rice, Drumstic → Drumstick, Sezvan → Schezwan, Capcicum → Capsicum, Kaaju/Kaju → Kaju, Chill Prawns → Chilli Prawns, Peace → Piece, Manchew → Manchow, Moglai → Mughlai. | Review in Admin; may revert if preferred. |
| **Telugu Translations (`te_reviewed=false`)** | Machine-generated spoken Telugu (`name_te`, `description_te`) will be marked `te_reviewed=false`. | Approve or refine Telugu names in Admin. |
