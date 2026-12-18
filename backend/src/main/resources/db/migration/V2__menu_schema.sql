-- Phase 3: Menu schema (categories, items, variants, add-ons, combos, daily specials)

CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(100) NOT NULL UNIQUE,
    name_en VARCHAR(150) NOT NULL,
    name_te VARCHAR(150) NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    section_group VARCHAR(60) NOT NULL,
    station VARCHAR(30) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_categories_station CHECK (station IN ('BIRYANI', 'TANDOOR', 'CURRY', 'CHINESE', 'BREAD', 'BEVERAGE'))
);

CREATE INDEX IF NOT EXISTS idx_categories_sort_order ON categories (sort_order);
CREATE INDEX IF NOT EXISTS idx_categories_active ON categories (is_active);

CREATE TABLE IF NOT EXISTS menu_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    slug VARCHAR(150) NOT NULL UNIQUE,
    name_en VARCHAR(200) NOT NULL,
    name_te VARCHAR(200) NOT NULL,
    description_en TEXT,
    description_te TEXT,
    diet_type VARCHAR(20) NOT NULL,
    base_price_paise INTEGER,
    supports_spice_level BOOLEAN NOT NULL DEFAULT TRUE,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    is_popular BOOLEAN NOT NULL DEFAULT FALSE,
    is_combo BOOLEAN NOT NULL DEFAULT FALSE,
    image_url TEXT,
    te_reviewed BOOLEAN NOT NULL DEFAULT FALSE,
    needs_owner_review BOOLEAN NOT NULL DEFAULT FALSE,
    review_note TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    price_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_menu_items_diet_type CHECK (diet_type IN ('VEG', 'NON_VEG', 'EGG')),
    CONSTRAINT chk_menu_items_base_price CHECK (base_price_paise IS NULL OR base_price_paise > 0)
);

CREATE INDEX IF NOT EXISTS idx_menu_items_category ON menu_items (category_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_menu_items_diet_available ON menu_items (diet_type, is_available);
CREATE INDEX IF NOT EXISTS idx_menu_items_review ON menu_items (needs_owner_review);

CREATE TABLE IF NOT EXISTS menu_item_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
    label_en VARCHAR(80) NOT NULL,
    label_te VARCHAR(80) NOT NULL,
    price_paise INTEGER NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT chk_variants_price CHECK (price_paise > 0),
    CONSTRAINT uq_menu_item_variants_label UNIQUE (menu_item_id, label_en)
);

CREATE INDEX IF NOT EXISTS idx_variants_item ON menu_item_variants (menu_item_id, sort_order);

CREATE TABLE IF NOT EXISTS menu_item_addons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(100) NOT NULL UNIQUE,
    name_en VARCHAR(150) NOT NULL,
    name_te VARCHAR(150) NOT NULL,
    price_paise INTEGER,
    is_available BOOLEAN NOT NULL DEFAULT FALSE,
    needs_owner_review BOOLEAN NOT NULL DEFAULT TRUE,
    review_note TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_addons_price CHECK (price_paise IS NULL OR price_paise > 0)
);

CREATE TABLE IF NOT EXISTS combo_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    combo_menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
    component_label VARCHAR(150) NOT NULL,
    quantity INT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    CONSTRAINT chk_combo_items_qty CHECK (quantity > 0),
    CONSTRAINT uq_combo_items_component UNIQUE (combo_menu_item_id, component_label)
);

CREATE INDEX IF NOT EXISTS idx_combo_items_combo ON combo_items (combo_menu_item_id, sort_order);

CREATE TABLE IF NOT EXISTS daily_specials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
    special_date DATE NOT NULL,
    note_en VARCHAR(255),
    note_te VARCHAR(255),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_daily_specials_item_date UNIQUE (menu_item_id, special_date)
);

CREATE INDEX IF NOT EXISTS idx_daily_specials_date ON daily_specials (special_date, is_active);
