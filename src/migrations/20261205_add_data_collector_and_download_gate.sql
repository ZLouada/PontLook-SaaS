-- ==============================================================================
-- PontLook SaaS - Migration: Gated Downloads + Data Collector
-- Adds the gated download fields to `downloads`, the `data_collector` table,
-- its enums, and supporting indexes/constraints. Idempotent by design.
-- ==============================================================================

-- 1. Enums for the Data Collector collection
DO $$ BEGIN
    CREATE TYPE enum_data_collector_locale AS ENUM (
        'en',
        'ar',
        'en-sa',
        'ar-sa',
        'en-ae',
        'ar-ae'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE enum_data_collector_status AS ENUM (
        'new',
        'qualified',
        'contacted',
        'archived'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Gated download fields on the existing downloads table
ALTER TABLE public.downloads
    ADD COLUMN IF NOT EXISTS is_downloadable boolean DEFAULT false,
    ADD COLUMN IF NOT EXISTS download_file_id integer,
    ADD COLUMN IF NOT EXISTS external_download_url varchar,
    ADD COLUMN IF NOT EXISTS require_pro_email boolean DEFAULT true,
    ADD COLUMN IF NOT EXISTS download_button_label_en varchar DEFAULT 'Download Free Resource',
    ADD COLUMN IF NOT EXISTS download_button_label_ar varchar DEFAULT 'تحميل الملف مجاناً';

-- 3. Data Collector table
CREATE TABLE IF NOT EXISTS public.data_collector (
    id serial PRIMARY KEY,
    work_email varchar NOT NULL,
    full_name varchar,
    company_name varchar,
    whatsapp_phone varchar,
    resource_id integer,
    resource_title varchar NOT NULL,
    resource_slug varchar,
    downloaded_file_url varchar,
    locale enum_data_collector_locale DEFAULT 'en',
    source_page varchar,
    status enum_data_collector_status DEFAULT 'new',
    notes varchar,
    updated_at timestamptz DEFAULT now() NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL
);

-- 4. Foreign keys (guarded so the migration can be re-run safely)
DO $$ BEGIN
    ALTER TABLE public.downloads
        ADD CONSTRAINT downloads_download_file_fk
        FOREIGN KEY (download_file_id) REFERENCES public.media(id) ON DELETE SET NULL;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE public.data_collector
        ADD CONSTRAINT data_collector_resource_fk
        FOREIGN KEY (resource_id) REFERENCES public.downloads(id) ON DELETE SET NULL;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 5. Indexes
CREATE INDEX IF NOT EXISTS downloads_download_file_idx ON public.downloads (download_file_id);
CREATE INDEX IF NOT EXISTS data_collector_work_email_idx ON public.data_collector (work_email);
CREATE INDEX IF NOT EXISTS data_collector_resource_idx ON public.data_collector (resource_id);
CREATE INDEX IF NOT EXISTS data_collector_resource_slug_idx ON public.data_collector (resource_slug);
CREATE INDEX IF NOT EXISTS data_collector_updated_at_idx ON public.data_collector (updated_at);
CREATE INDEX IF NOT EXISTS data_collector_created_at_idx ON public.data_collector (created_at);
