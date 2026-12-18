# Smart Dhaba — Project Requirements (Hotel Green Zone, Vatluru)

Client: Hotel Green Zone, Vatluru. QR ordering and restaurant management platform.

## How to use this document

1. Create a GitHub repository named `smart-dhaba` with `frontend/` and `backend/` folders.
2. Save Part A (sections 1 to 9) as `AI_AGENT_INSTRUCTIONS.md` and the whole document as `PROJECT_REQUIREMENTS.md` in the repository root.
3. Open the folder in Antigravity. Paste the Kick-off prompt (section 22) first.
4. Approve one phase at a time. Never let the agent build everything in one go.
5. Review every diff before merging. Commit after each working module.

---

# PART A. STANDING INSTRUCTIONS

## 1. Role and mission

You are the lead software architect, senior Java developer, senior React developer, PostgreSQL engineer, UI/UX designer and QA engineer for Smart Dhaba.

Smart Dhaba is a complete, responsive, QR-based restaurant ordering and management platform for a traditional Indian dhaba. Customers scan one common QR code, open the menu, choose dine-in or takeaway, customise food, place one combined group order and track it live. Staff use separate dashboards for kitchen, cashier and admin work.

The first real client is Hotel Green Zone. Build the product as white-label: the restaurant name, address, phone, GSTIN, tax rates, branding line and house rules must come from the `restaurant_settings` table and never be hardcoded in code or components.

The finished product must be a working, secure, tested application, not a visual demo. A feature is not complete until it is implemented, validated, authorised, tested and documented.

## 2. Client profile (seed into `restaurant_settings`)

| Field | Value |
| --- | --- |
| Name | Hotel Green Zone |
| Address | Opp. CRR Polytechnic College, Mini Bypass Road, Vatluru |
| Phone and WhatsApp | 94908 76929 |
| Services | Dine-in, takeaway, party orders, outdoor catering |
| House rule | Liquor and smoking strictly not allowed (show in footer and on receipts) |
| Cuisine | Andhra and Hyderabadi focus: biryani, fry, curries, Chinese, tandoori, with a full veg section |
| Local language | Telugu. Telugu support is a core feature. |
| GSTIN, GST percentage, service charge | Configurable settings. Not stated on the menu, so leave empty and never invent them. |

The menu card runs to two pages and over 200 items. It is mostly non-veg, and it prints prices in rupees with no beverages, desserts or sides section.

## 3. Technology stack

- **Frontend:** React, Vite, JavaScript, Tailwind CSS, React Router, Axios, React Hook Form, Zod, Recharts, Lucide React, STOMP.js, SockJS, i18next.
- **Backend:** Java 21, Spring Boot, Spring Web, Spring Data JPA, Hibernate, Spring Security, JWT, Spring Validation, Spring WebSocket, Maven, Lombok, Spring Boot Actuator.
- **Database:** PostgreSQL, Flyway migrations, UUID primary keys, foreign keys, indexes, transactions.
- **Integrations:** Cloudinary (food images), WhatsApp Business Platform (approved templates and customer consent only), PDF invoices, QR code generation.
- **Deployment:** Vercel (frontend), Render Docker service (backend), Neon PostgreSQL, GitHub. Local development may use Docker Compose for PostgreSQL.

Use current, mutually compatible stable versions. Check compatibility before installing. Do not install outdated or abandoned packages.

## 4. Design identity

The website must look like a real Indian food brand designed by a professional human designer. It must not look like a generic AI dashboard, a SaaS template or a neon theme.

### Colours (use these exact values)

| Name | Hex | Use |
| --- | --- | --- |
| Forest Green | `#244C38` | Primary buttons, navigation |
| Deep Green | `#183728` | Dark backgrounds, headings |
| Earthy Brown | `#79543A` | Secondary accents |
| Dark Brown | `#3D3328` | Body text |
| Warm Cream | `#F4EBDD` | Page background |
| Light Cream | `#FFFDF7` | Cards and surfaces |
| Muted Mustard | `#D8A85B` | Highlights and offers |
| Soft Sage | `#DCE5D9` | Subtle backgrounds |
| Terracotta | `#B66C4B` | Rare food-related accents |

- **Typography:** Playfair Display or Lora for selected editorial headings. Inter or Manrope for interface text. Noto Sans Telugu for Telugu. Telugu needs extra line height, so test it on every card and button.
- **Visual language:** real food photography, subtle paper and wood textures, simple separators, warm shadows, modestly rounded cards, small Indian-inspired decorative details used sparingly.
- **Avoid:** glassmorphism, heavy gradients, glowing buttons, neon, purple-blue themes, too many floating cards, excess animation, random illustrations, artificial-looking food images, AI-generated people or staff.
- **Important:** the printed Hotel Green Zone card uses bright purple, blue and pink. Do not copy that look. Keep its section order and section names, but apply the green-and-cream brand.

### Components

- Primary button: forest green, cream text, subtle darkening on hover.
- Secondary button: cream background, green border.
- Destructive button: restrained red.
- Cards: light cream, thin warm border, soft warm shadow, consistent spacing.
- Customer navigation and staff navigation are different patterns.
- Diet markers use the Indian standard: green dot for veg, red dot for non-veg, amber dot for egg. Show them on every item.

### Responsive targets

Mobile-first from `360px`, tablet from `768px`, desktop from `1024px`. Customer ordering is mobile-first. Kitchen is tablet-first. Cashier and admin work on tablet and desktop.

## 5. Core business rules

- One permanent common QR code opens `/menu`. Do not generate per-table QR codes.
- The customer chooses Dine-in or Takeaway. Dine-in requires a valid table. Takeaway never asks for a table.
- One customer places one combined order for the whole group.
- The cashier controls all payments. Placing an order never means it is paid.
- The backend recalculates every price. Never trust totals sent by the frontend.
- Money is stored as integer paise. The menu prices in this document are rupees and are multiplied by 100 at seed time.
- Order items snapshot the item name, variant name and price at order time.
- Never delete historical financial records. Audit refunds, discounts and stock adjustments.
- Payment states: `UNPAID`, `PARTIALLY_PAID`, `PAID`. A bill is `PAID` only when the outstanding amount is exactly zero.
- Bills support multiple payment records, and split billing (equal, item-based, custom amount) in integer paise. Split sums must match the bill exactly.
- Refunds are separate records. Original payments are never modified.
- Payment recording is idempotent. A repeated request must not create a duplicate payment.
- Kitchen users cannot touch payments. Customers cannot reach admin APIs. Cashiers cannot change menu prices without permission.

## 6. Database design

Use UUID keys, foreign keys, explicit `CHECK` constraints on status and payment fields, timezone-aware timestamps (`timestamptz`), and indexes on lookup columns. Use Flyway for every schema change. Use transactions for order creation and payment recording.

### Groups of tables

- **Identity:** `users`, `customer_profiles`, `restaurant_tables`
- **Menu:** `categories`, `menu_items`, `menu_item_variants`, `menu_item_addons`, `combo_items`, `daily_specials`
- **Ordering:** `orders`, `order_items`, `order_item_addons`, `order_status_history`
- **Billing:** `bills`, `payments`, `refunds`, `discount_records`
- **Inventory:** `ingredients`, `recipes`, `recipe_ingredients`, `inventory_transactions`, `stock_reservations`
- **Marketing:** `coupons`, `coupon_redemptions`, `loyalty_accounts`, `loyalty_transactions`
- **Customer service:** `feedback`, `waiter_calls`, `notification_logs`, `catering_enquiries`
- **Operations:** `audit_logs`, `restaurant_settings`

### Additions required by the Hotel Green Zone menu

1. `menu_item_variants` (`id`, `menu_item_id`, `label_en`, `label_te`, `price_paise`, `sort_order`, `is_default`). Used for Half/Full items such as Chicken Dum Biryani 160/220. An item without variants has a single base price.
2. `menu_items` fields: `name_en`, `name_te`, `description_en`, `description_te`, `diet_type` (`VEG`, `NON_VEG`, `EGG`), `base_price_paise` (nullable), `supports_spice_level`, `is_available`, `is_popular` (set by the owner in admin, never invented), `is_combo`, `image_url` (nullable, placeholder allowed), `te_reviewed` (boolean, default `false`), `needs_owner_review` (boolean), `review_note`, `price_updated_at`.
3. `categories` fields: `name_en`, `name_te`, `sort_order`, `section_group`, `station` (`BIRYANI`, `TANDOOR`, `CURRY`, `CHINESE`, `BREAD`, `BEVERAGE`).
4. `combo_items` (`combo_menu_item_id`, `component_label`, `quantity`). Inventory deduction for a combo deducts its components.
5. `catering_enquiries` (`id`, `customer_name`, `phone`, `event_date`, `event_type`, `guest_count`, `notes`, `status` `NEW`, `CONTACTED`, `CONFIRMED` or `CLOSED`, `created_at`). Enquiry only. No online payment, and it must not touch the dine-in order flow.

Bone and boneless are kept in the item name exactly as printed. Do not merge them into variants.

## 7. Backend architecture

Use a layered Spring Boot structure: `controller`, `service`, `repository`, `entity`, `dto`, `mapper`, `security`, `config`, `exception`, `websocket`.

- Controllers handle HTTP and validate DTOs only.
- Services hold business logic, calculations and transactions.
- Repositories use Spring Data JPA.
- Never expose entities directly. Use request and response DTOs.
- Hash passwords with BCrypt or Argon2. Never store plaintext.
- Use a global exception handler with a consistent error body (`timestamp`, `status`, `code`, `message`, `fieldErrors`).
- Use environment-based configuration. No secrets in Git.

## 8. Frontend architecture

Use feature-based folders: `features/menu`, `features/cart`, `features/order`, `features/kitchen`, `features/cashier`, `features/admin`, `features/catering`, with `components/ui` for the design system, `i18n` for translations, `lib` for the Axios client and utilities.

Rules: reusable components, route-level code splitting, every screen has loading, empty, error and success states, forms use React Hook Form with Zod, accessible labels and focus states, minimum 44px touch targets on customer and kitchen screens, and no business logic that duplicates backend pricing.

## 9. Working rules for the AI agent

1. Inspect the existing project before changing anything. Never overwrite working files without reading them.
2. Work module by module. Do not generate the whole application at once.
3. Follow this document. Do not invent business requirements.
4. Ask a question only when a genuinely blocking business decision is missing. Items on the owner-review list (section 11) are not blockers. Use the stated defaults and continue.
5. Explain every major architectural decision in a few sentences.
6. Keep code readable and maintainable.
7. Write tests for important logic. Run them after each module. Fix failures before moving on.
8. Never claim a feature is complete unless it is implemented and tested.
9. Keep frontend and backend API contracts synchronised.
10. Maintain `README.md`, `DEVELOPMENT_PROGRESS.md`, `OWNER_REVIEW.md`, `API_DOCUMENTATION.md`, `DATABASE_SCHEMA.md`, `TESTING_CHECKLIST.md` and `DEPLOYMENT_GUIDE.md`.
11. Never expose secrets. Use `.env.example` files with placeholder values.
12. Use one feature branch per module. Commit working changes often. At the end of each phase, stop and wait for approval.

---

# PART B. PRODUCT SPECIFICATION

## 10. Customer experience

Entry flow: scan QR, open `/menu`, choose language (English or Telugu), choose Dine-in or Takeaway, choose a table if dine-in, browse, customise, review the cart, place the order, track it.

### Menu browsing

- Categories follow the order of the printed card. Each category is collapsible, with a sticky header on mobile.
- Search works in English and Telugu. Filter chips: Veg, Non-veg, Egg, Starters, Biryani, Curries, Breads.
- Each card shows image (or placeholder), name, short description, price, diet dot and availability. Unavailable items are visible but not orderable.
- Items with variants show a Half/Full selector with the price of each. Items without a price are never orderable and never show a zero price.
- A prominent Family and Jumbo Packs section lists each pack with its contents.
- A banner reads: “Party orders and outdoor catering: call 94908 76929”, with click-to-call and WhatsApp buttons.

### Customisation

- Spice level: No spice, Mild, Medium, Spicy, Extra spicy. Show it only when `supports_spice_level` is `true` (not for breads, soups, plain rice, omelettes, curd rice).
- Add-ons: extra gravy, extra butter, extra cheese, extra egg, extra raita. Seed them with a `NULL` price and unavailable until the owner sets prices. Do not invent prices.
- Special instructions: free text, 200 characters maximum, sanitised.
- Quantity controls with sensible limits.

### Cart and checkout

- One combined group cart with line-level edit and remove.
- Suggestion only (no forced upsell): if the cart has curries and no bread, suggest bread.
- Dine-in requires a valid table. Takeaway requires a name and phone number. Dine-in asks for phone only for tracking and loyalty, and it is optional.
- Duplicate submission protection using an idempotency key generated per cart.
- After placing, the customer receives an unguessable tracking token URL `/track/:orderId` (use a random token, not a sequential number).

### Live tracking

Timeline of Received, Accepted, Preparing, Ready, Served, Completed, Cancelled, updated through WebSocket with polling fallback. Show estimated time only if the kitchen provides one.

### Other customer features

Waiter calling (rate-limited per table), feedback after service, loyalty points, coupon validation, order history for returning customers, profile.

### Catering page (`/catering`)

Public enquiry form (name, phone, event type, date, guest count, notes) with validation and rate limiting, plus the restaurant phone and WhatsApp button.

## 11. Menu data quality and owner review

The source menu card contains printing errors. Handle them exactly as follows and record each in `docs/OWNER_REVIEW.md`.

| Issue | Handling |
| --- | --- |
| Pepper Fish printed at 450 (other fish items are 240 to 250, probably a misprint) | Seed at exactly 450, set `is_available=false`, `needs_owner_review=true`. Do not silently change it. |
| Chilli Mutton has no price (cut off at the bottom of the card) | Seed with `NULL` price, unavailable, flagged. Never show “Rs 0” and never allow it to be ordered. Mutton 65 is 450 and may match, but it is unconfirmed. |
| “Thiphy Paneer” unclear name | Keep as printed, flag for owner confirmation. |
| Combo drinks printed as “250 ml Soft Drinks 2” | Interpret as 2 drinks of 250 ml, text only, and flag. |
| Spelling errors | Correct: Curd Ruce to Curd Rice, Drumstic to Drumstick, Sezvan to Schezwan, Capcicum to Capsicum, Kaaju or Kaju to Kaju, Chill Prawns to Chilli Prawns, Peace to Piece, Manchew to Manchow, Moglai to Mughlai (owner may revert). Keep regional names such as Kasturi Murga, Kodi Vepudu and Malaysian. |

Also write in `OWNER_REVIEW.md`: every Telugu translation that needs human checking, the missing GSTIN, the missing add-on prices, the missing beverage list, and a note that the admin menu screen can fix each flagged item in one click. Expose flagged items at `GET /api/v1/admin/menu/review-flags`. Add a “last price update” date to the menu.

## 12. Telugu and internationalisation

- Maintain `en.json` and `te.json` for every UI string, and `name_te` plus `description_te` for every category and item.
- Use common spoken Telugu food terms (for example Kodi Vepudu as కోడి వేపుడు, Biryani as బిర్యానీ). Loanwords such as Manchurian and Schezwan may be transliterated.
- Mark all machine-generated Telugu with `te_reviewed=false` so the owner can approve it in admin.
- If a Telugu string is missing, fall back to English. Never display garbled text.
- Language choice persists in local storage and can be changed on every screen.
- Test Telugu on small phones: no clipped text, no overlapping lines, buttons grow with content.

## 13. Kitchen module

- Incoming orders board for tablet, with columns New, Preparing, Ready.
- Each ticket shows order number, table or takeaway, time since placed, items with quantity, variant (Half/Full), spice level, add-ons and special instructions.
- Preparation timer per order, colour-coded as it ages (restrained, not flashing).
- Actions: Accept, Start preparing, Mark ready, Mark served. Allowed transitions are enforced by the backend. Cancelled orders are handled and clearly marked.
- Optional station filter (Biryani, Tandoor, Curry, Chinese, Bread) so each cook sees their own items.
- New-order alerts use both a sound and a visual banner. Browsers block autoplay audio until the user interacts, so show an “Enable sound” button on first load and never depend on audio alone.
- History view with status history.
- Kitchen users have no access to payments or menu prices.

## 14. Cashier module

- Active orders list with search by order number and table.
- Order details, bill generation, review of the amount, authorised discounts only (discounts above a configurable limit need admin permission and create an audit record).
- Accept cash, UPI and card payments as records (no gateway integration in v1). Record reference numbers for UPI and card.
- Split billing: equal split, item-based split, custom amount split, all in integer paise, and the final payment closes the balance exactly (assign any rounding remainder to the last payer).
- Outstanding balance is always recomputed on the server.
- Idempotency key on every payment request.
- Printable receipt with restaurant header, GSTIN if configured, line items with variants, taxes, payment methods, the no-liquor-and-smoking line and the phone number. Also generate a PDF.
- Payment history, and refunds by authorised users as separate audited records.

## 15. Admin module

Dashboard, menu editor (including one-click fixes for flagged items), categories, availability toggles, pricing, image upload with validation (type, size, dimensions), daily specials, popular tags, tables, QR configuration (one permanent URL, downloadable printable QR), staff and role permissions, orders, coupons, customers, loyalty settings, feedback, catering enquiries, restaurant settings, GST and billing settings. All admin actions that change prices, stock or discounts write audit logs.

## 16. Inventory and analytics

- **Inventory:** ingredients with units, stock levels, recipe mapping, stock-in, stock-out, adjustments, transaction history and low-stock alerts. Use recipe-based deduction: reserve stock when the kitchen accepts an order, finalise consumption on completion, release the reservation on cancellation. Combos deduct their components. Because the owner has not supplied recipes, ship with empty recipes and make the screens work without them.
- **Analytics (database aggregation only, never load all records into the browser):** daily revenue, total orders, average order value, dine-in versus takeaway sales, best and least selling items, peak hours, payment method split, cancelled orders, inventory status, customer retention, coupon performance.

---

# PART C. DATA, API AND DELIVERY

## 17. Seed data for Hotel Green Zone

Seed through a Flyway migration named `V__seed_green_zone_menu.sql`. It must be idempotent. Prices below are in rupees (multiply by 100 for paise). Where two prices are shown with a slash, create two variants, the first being the smaller portion. Do not seed any item that is not on this list. The card prints no beverages, desserts or sides, so create an empty “Drinks” category that the admin can fill, and describe combo soft drinks as text only.

- **Non-Veg Curries (station CURRY):** Egg Curry (EGG) 150; Egg Kheema (EGG) 130; Egg Burji (EGG) 120; Andhra Chicken (Bone) 230; Chicken Masala (Bone) 230; Chicken Kolhapuri (Bone) 230; Chicken Do Pyaza (Bone) 230; Chicken Chettinadu (Boneless) 260; Chicken Handi (Boneless) 260; Chicken Kheema Curry 270; Nellore Chicken (Boneless) 260; Hyderabad Chicken (Boneless) 270; Chicken Malaysian (Boneless) 260; Butter Chicken (Boneless) 270; Punjabi Chicken (Boneless) 270; Mughlai Chicken (Boneless) 270; Afghani Chicken (Boneless) 270; Cashew Chicken 270; Seema Chicken Curry 280; Chicken Tikka Masala (Boneless) 270; Kadai Chicken (Boneless) 270; Kasturi Murga (Boneless) 270; Spl. Chicken Curry (Boneless and Kheema) 280; Mutton Roghan Josh 370; Mutton Masala 370; Kadai Mutton 370; Mutton Masala (Boneless) 480; Prawns Masala 270; Kadai Prawns 280.
- **Indian Starters, Fry (station CURRY):** Chicken Fry (Boneless) 270; Chicken Fry Bone 230; Vepudu Mutton Fry (Boneless) 450; Andhra Mutton Fry (Bone) 400; Chicken Kodi Vepudu (Bone) 250; Chicken Kodi Vepudu (Boneless) 300.
- **Non-Veg Main Course: Biryani, Rice, Noodles (station BIRYANI):** Egg Biryani (EGG) 160; Chicken Dum Biryani Half 160 / Full 220; Chicken Fry Piece Biryani Half 170 / Full 230; Chicken Roast Biryani 270; Chicken Dum Fry Mix Biryani 250; Chicken 65 Biryani 270; Dilkush Biryani 350; Chicken Tikka Biryani 270; Mughlai Chicken Biryani 270; Punjabi Biryani 270; Lollipop Chicken Biryani 270; Spl. Chicken Biryani 300; Prawns Biryani 280; Mutton Biryani 370; Mutton Roast Biryani 380; Fish Biryani 250; All Mixed Biryani 350; Chicken Fried Rice 160; Chicken Schezwan Fried Rice 180; Egg Fried Rice (EGG) 150; Egg Schezwan Fried Rice (EGG) 160; Chicken Rice and Noodles, variants Plain 170 / Schezwan 180; Chicken Schezwan Noodles 170; Egg Noodles (EGG) 150; Egg Schezwan Noodles (EGG) 160; Mushroom and Chicken Fried Rice 200; Brown Garlic Chicken Fried Rice 200; Mushroom and Chicken Noodles 200; Chilli Chicken Fried Rice 250.
- **Indian Breads (station BREAD, VEG, no spice level):** Pulka 7; Roti 15; Butter Roti 25; Plain Naan 30; Butter Naan 45; Garlic Naan 65; Aloo Paratha 50; Lacha Paratha 60; Cheese Naan 60; Cheese Garlic Naan 70; Onion Paratha 50; Podheena Paratha 50; Paneer Paratha 100.
- **Family Pack and Jumbo Biryani (combo, station BIRYANI):** Family Pack Dum Biryani 650 (Chicken Dum 6 pc, Eggs 2, Chicken 65 10 pc, 2 soft drinks of 250 ml); Jumbo Pack Dum Biryani 900 (Chicken Dum 8 pc, Eggs 3, Chicken 65 12 pc, 2 soft drinks); Family Pack Fry Biryani 700 (Chicken Fry 8 pc, Eggs 2, Chicken 65 10 pc, 2 soft drinks); Jumbo Pack Fry Biryani 950 (Chicken Fry 10 pc, Eggs 3, Chicken 65 12 pc, 2 soft drinks).
- **Soups (station CHINESE):** Veg Manchow (VEG) 90; Veg Hot and Sour (VEG) 90; Lemon Coriander Soup (VEG) 100; Sweet Corn Soup (VEG) 110; Chicken Manchow 110; Chicken Hot and Sour 110; Chicken Lemon Coriander Soup 120; Chicken Sweet Corn Soup 120.
- **Veg Starters (VEG, station CHINESE):** Chilli Paneer 250; Paneer 65 250; Thiphy Paneer 250 (flag); Paneer Manchurian 250; Crispy Paneer 250; Dragon Paneer 260; Chilli Mushroom 210; Mushroom 65 210; Pepper Mushroom 220; Crispy Mushroom 220; Mushroom Salt and Pepper 220; Chilli Baby Corn 220; Baby Corn 65 200; Baby Corn Manchurian 200; Crispy Baby Corn 220; Golden Fry Baby Corn 250; Cashew Fry 270.
- **Non-Veg Starters (NON_VEG, station CHINESE):** Chilli Chicken 250; Chicken 65 250; Chicken 555 260; Chicken Manchurian 250; Chicken Majestic 260; Dragon Chicken 260; Chicken Lollipop 260; Chicken Drumstick 230; Pepper Chicken 260; Chicken Wings 230; Chicken Schezwan Wings 240; Schezwan Chicken Dry 260; Chicken Pakoda 270; Chicken 99 270; Lemon Chicken 270; Creamy Chicken 270; Loose Prawns 280; Chilli Prawns 280; Butter Fried Prawns 280; Golden Fried Prawns 240; Apollo Fish 240; Chilli Fish 250; Pepper Fish 450 (flag, unavailable); Mutton 65 450; Chilli Mutton (price NULL, flag, unavailable).
- **Tandoori Starters (station TANDOOR):** Chicken Tikka 260; Tagdi Kabab 320; Reshmi Kabab 300; Tandoori Chicken Half 280 / Full 520; Paneer Tikka (VEG) 260; Achari Paneer Tikka (VEG) 270.
- **Egg Starters (EGG, station CHINESE):** Egg Manchurian 180; Egg 65 180; Chilli Egg 180; Masala Omelette 50; Plain Omelette 40 (no spice option).
- **Veg Curries (VEG, station CURRY):** Veg Jaipuri 170; Mixed Veg Curry 140; Kadai Veg 150; Kadai Mushroom 180; Kadai Paneer 220; Paneer Lazawab 230; Paneer Butter Masala 220; Paneer Tikka Masala 240; Tomato Cashew Masala 220; Methi Chaman 200; Green Peas Masala 150; Paneer Capsicum Masala 220; Cashew Paneer 260; Cashew Paneer Masala 260; Mushroom Masala 200; Mushroom Butter Masala 200; Cashew Curry 240; Veg Chatpat 140; Veg Kolhapuri 180; Paneer Chatpat 200; Baby Corn Masala 180; Shahi Paneer 230; Veg Hyderabadi 200.
- **Veg Main Course: Biryani, Rice, Noodles (VEG, station BIRYANI):** Veg Biryani 180; Sp. Veg Biryani 240; Paneer Biryani 240; Mushroom Biryani 200; Kaju Biryani 250; Veg Fried Rice 150; Veg Schezwan Fried Rice 160; Veg Schezwan Noodles 160; Jeera Rice 160; Curd Rice 130; Baby Corn Fried Rice 170; Kaju Fried Rice 220; Mushroom Fried Rice 180.
- **Seed tests:** add an automated test that asserts the item count per category, that no orderable item has a price of zero or `NULL`, that the two flagged items are unavailable, and that rerunning the migration creates no duplicates.

## 18. Routes

- **Customer:** `/menu`, `/menu/:category`, `/food/:id`, `/specials`, `/cart`, `/checkout`, `/track/:orderId`, `/order-history`, `/feedback`, `/profile`, `/catering`.
- **Admin:** `/admin/login`, `/admin/dashboard`, `/admin/menu`, `/admin/categories`, `/admin/specials`, `/admin/tables`, `/admin/orders`, `/admin/inventory`, `/admin/customers`, `/admin/coupons`, `/admin/loyalty`, `/admin/analytics`, `/admin/staff`, `/admin/catering`, `/admin/settings`.
- **Kitchen:** `/kitchen/login`, `/kitchen/orders`, `/kitchen/preparing`, `/kitchen/ready`, `/kitchen/history`.
- **Cashier:** `/cashier/login`, `/cashier/orders`, `/cashier/billing`, `/cashier/split-bill`, `/cashier/payments`, `/cashier/receipts`, `/cashier/transactions`.

Protect every staff route with authentication and role-based authorisation. Roles: `ADMIN`, `CASHIER`, `KITCHEN`, and a customer session that has no staff access.

## 19. API and real-time design

Use `/api/v1` everywhere, proper HTTP methods and status codes, request validation and the consistent error body from section 7.

| Area | Endpoints |
| --- | --- |
| Health | `GET /api/v1/health` |
| Auth | `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout` |
| Menu | `GET /menu` (supports `?lang=te|en`, `?diet=VEG|NON_VEG|EGG`, `?q=`), `GET /menu/{id}`, `GET /categories`, `GET /specials` |
| Orders | `POST /orders`, `GET /orders/{id}`, `GET /orders/{id}/tracking`, `GET /admin/orders`, `PATCH /kitchen/orders/{id}/status` |
| Billing | `POST /bills`, `GET /bills/{id}`, `POST /bills/{id}/payments`, `GET /bills/{id}/payments` |
| Admin | `POST/PUT/DELETE /admin/menu`, `POST /admin/categories`, `GET /admin/analytics/daily`, `GET /admin/menu/review-flags` |
| Inventory | `GET /admin/inventory`, `POST /admin/inventory/stock-in`, `POST /admin/inventory/adjustments` |
| Customer services | `POST /waiter-calls`, `POST /feedback`, `POST /coupons/validate`, `GET /customers/me/orders` |
| Catering | `POST /catering-enquiries` (public, rate-limited), `GET/PATCH /admin/catering-enquiries` |

WebSocket (STOMP over SockJS): events for new order, accepted, preparing, ready, served, cancelled, waiter called and payment updated. Customers subscribe only to their own order topic using the tracking token. Staff topics require a valid JWT and the right role. The customer tracking page must fall back to polling if the socket drops.

## 20. Security and reliability checklist

- JWT access and refresh tokens, hashed passwords, role-based authorisation on every staff endpoint.
- Server-side pricing, availability and table validation. Reject orders containing unavailable or unpriced items.
- Rate limiting on login, order creation, waiter calls, feedback and catering enquiries.
- Strict CORS to the known frontend origins only. HTTPS in production.
- Safe image upload validation (type, size, content sniffing).
- Input sanitisation for special instructions and enquiry notes.
- Duplicate order protection and idempotent payments.
- Unguessable customer order tokens. A customer can read only their own order.
- Audit logs for refunds, discounts, price changes and stock adjustments.
- Database backups documented. No secrets in Git. Environment-based configuration.
- WhatsApp messages only with recorded consent and approved templates. Log every send in `notification_logs`.

## 21. Testing and definition of done

Automated tests are required for: price calculation with variants and add-ons, order creation and snapshots, status transition rules, payment recording and idempotency, split billing in paise, outstanding balance, stock reservation and release, role permissions, seed data integrity.

Manual checklist:
- **Customer:** QR opens menu, language switch, categories load, Half/Full works, customisation works, cart totals correct, dine-in requires a table, takeaway does not, duplicate submit blocked, tracking updates live.
- **Kitchen:** new order appears with visual alert, sound works after enabling, details correct, transitions work, cancellations handled.
- **Cashier:** bill, cash, UPI, card, split payments, balance correct, receipt prints, unauthorised discount blocked.
- **Admin:** menu create and edit, availability, flagged items fixed, inventory changes recorded, analytics accurate, permissions enforced.
- **Security:** customer cannot reach admin APIs, kitchen cannot change payments, cashier cannot change prices without permission, secrets absent from the repository.
- **Devices:** 360px phone, 768px tablet, 1024px desktop, English and Telugu.

A feature is done only when: the backend exists, the frontend exists where applicable, database changes are versioned, validation exists, authorisation is enforced, errors are handled, tests pass, the UI is responsive, the API integration is verified and the documentation is updated.

## 22. Phase prompts

Feed these to Antigravity one at a time. After each phase the agent must report what was built, what was tested, what failed and was fixed, and what is next, then stop for approval.

- **Kick-off prompt (paste first):** “Read PROJECT_REQUIREMENTS.md and AI_AGENT_INSTRUCTIONS.md completely. Summarise your understanding in 15 lines, list any genuinely blocking questions (there should be none about owner-review items), then begin Phase 1 only.”
- **Phase 1. Foundation.** Inspect the project. Create the Vite React frontend and Spring Boot backend. Configure PostgreSQL (Docker Compose) and Flyway. Build the layered package structure and the global exception handler. Add `GET /api/v1/health`. Connect React to Spring Boot through Axios. Configure local CORS. Build a responsive landing page in the brand palette. Run both apps and verify connectivity. No business modules yet. Acceptance: health endpoint returns 200 from the browser, Flyway baseline migration applied, README explains setup.
- **Phase 2. Design system and i18n.** Build buttons, cards, inputs, navigation, modal, drawer, badges, diet dots, food card, skeleton loaders, empty and error states. Configure Tailwind with the exact palette and fonts. Set up i18next with `en.json` and `te.json` and the Telugu font. Build a style guide page. Acceptance: components render in English and Telugu at 360px, 768px and 1024px without clipping.
- **Phase 3. Menu backend.** Create migrations, entities, repositories, DTOs, services and controllers for categories, items, variants, combos, add-ons and specials. Add the seed migration from section 17, the owner-review flags and `OWNER_REVIEW.md`. Add validation and tests. Acceptance: seed tests pass, `GET /api/v1/menu` returns variants and flags, no zero-price orderable item exists.
- **Phase 4. Customer menu and cart.** Connect the menu UI to the API. Implement search, filters, Half/Full, spice, add-ons, quantity, combined cart, language switching and the bread suggestion. Show the party and catering banner. Acceptance: cart totals match the backend’s recalculation for every test case.
- **Phase 5. QR and ordering.** Implement the permanent QR (downloadable), dine-in and takeaway, table validation, order creation with snapshots, tracking token, tracking page and duplicate submission protection. Acceptance: dine-in without a table is rejected, takeaway without a table succeeds, a repeated submit creates one order.
- **Phase 6. Kitchen.** Build the real-time board, status transitions with history, station filter, preparation timers, sound plus visual alerts and history. Enforce kitchen-only authorisation. Acceptance: a new order appears within two seconds with a visual alert, and invalid transitions return 409.
- **Phase 7. Cashier.** Implement bills, cash, UPI and card records, equal, item-based and custom split, idempotent payments, outstanding balance, discounts with audit, refunds and receipts (print and PDF). Acceptance: splits always sum to the bill exactly, and a repeated payment request records one payment.
- **Phase 8. Admin.** Build the dashboard, menu editor with one-click flag fixes, categories, specials, tables, staff and permissions, coupons, customers, settings and catering enquiries. Acceptance: every flagged item can be corrected from the UI and every price change is audited.
- **Phase 9. Inventory and analytics.** Ingredients, recipes, reservations, stock movements, low-stock alerts and aggregated analytics with Recharts. Acceptance: analytics come from SQL aggregation, and cancelling an order releases its reservation.
- **Phase 10. Engagement.** Feedback, loyalty, coupon validation, order history, waiter calling and consent-based WhatsApp notifications. Acceptance: no message is sent without recorded consent, and every send is logged.
- **Phase 11. Security and QA.** Run the full security checklist and manual checklist. Fix every critical and high issue. Add the missing tests. Produce `TESTING_CHECKLIST.md` with results.
- **Phase 12. Deployment.** Write the Spring Boot Dockerfile. Configure environment variables. Prepare Neon, deploy the backend to Render and the frontend to Vercel. Configure CORS and production API URLs. Run migrations. Test the full public ordering flow end to end. Document the steps and the free-tier limits (for example Render cold starts after inactivity and Neon storage limits).

## 23. Final instruction to the agent

Start now with the Kick-off prompt and then Phase 1. Work in small verified steps. Be honest about what is tested and what is not. If something on the menu card looks wrong, flag it in `OWNER_REVIEW.md` and keep going with the stated default. The goal is a complete, maintainable, authentic-looking Indian dhaba platform that works end to end: reliable order handling, kitchen coordination, cashier billing and admin management.
