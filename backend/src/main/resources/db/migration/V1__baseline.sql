-- Phase 1: Baseline schema & white-label restaurant_settings
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS restaurant_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_name VARCHAR(150) NOT NULL,
    tagline VARCHAR(255),
    address TEXT NOT NULL,
    phone VARCHAR(30) NOT NULL,
    whatsapp_number VARCHAR(30),
    services_summary TEXT,
    house_rule TEXT,
    cuisine_summary TEXT,
    default_language VARCHAR(10) NOT NULL DEFAULT 'en',
    gstin VARCHAR(30),
    gst_percentage NUMERIC(5, 2),
    service_charge_percentage NUMERIC(5, 2),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_restaurant_settings_default_lang CHECK (default_language IN ('en', 'te')),
    CONSTRAINT chk_restaurant_settings_gst_pct CHECK (gst_percentage IS NULL OR (gst_percentage >= 0 AND gst_percentage <= 100)),
    CONSTRAINT chk_restaurant_settings_service_pct CHECK (service_charge_percentage IS NULL OR (service_charge_percentage >= 0 AND service_charge_percentage <= 100))
);

CREATE INDEX IF NOT EXISTS idx_restaurant_settings_active ON restaurant_settings (is_active);

-- Seed client profile (Hotel Green Zone, Vatluru). GSTIN/tax rates intentionally NULL until owner configures.
INSERT INTO restaurant_settings (
    id,
    restaurant_name,
    tagline,
    address,
    phone,
    whatsapp_number,
    services_summary,
    house_rule,
    cuisine_summary,
    default_language,
    gstin,
    gst_percentage,
    service_charge_percentage,
    is_active
)
SELECT
    '00000000-0000-4000-8000-000000000001'::UUID,
    'Hotel Green Zone',
    'Authentic Andhra & Hyderabadi Flavours',
    'Opp. CRR Polytechnic College, Mini Bypass Road, Vatluru',
    '94908 76929',
    '94908 76929',
    'Dine-in, takeaway, party orders, outdoor catering',
    'Liquor and smoking strictly not allowed',
    'Andhra and Hyderabadi focus: biryani, fry, curries, Chinese, tandoori, with a full veg section',
    'en',
    NULL,
    NULL,
    NULL,
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM restaurant_settings);
