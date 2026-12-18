# Smart Dhaba — AI Agent Standing Instructions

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
