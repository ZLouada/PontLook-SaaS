-- ==============================================================================
-- PontLook SaaS - Migration: Resources Hub Hero Global
-- Creates the Payload global used by the /[lang]/resources stacked card deck.
-- Additive only: no existing tables or columns are modified.
-- ==============================================================================

BEGIN;

-- 1. Global root ---------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resources_hub_hero (
    id serial PRIMARY KEY,
    updated_at timestamptz(3),
    created_at timestamptz(3)
);

-- 2. Localized hero copy -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resources_hub_hero_locales (
    eyebrow varchar DEFAULT 'PONTLOOK INTELLIGENCE',
    headline varchar DEFAULT 'L&D Resource Hub.',
    subtitle varchar,
    primary_cta_label varchar DEFAULT 'Browse the library',
    secondary_cta_label varchar DEFAULT 'Download the guide',
    id serial PRIMARY KEY,
    _locale _locales NOT NULL,
    _parent_id integer NOT NULL,
    CONSTRAINT resources_hub_hero_locales_parent_id_fk
        FOREIGN KEY (_parent_id) REFERENCES public.resources_hub_hero(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS resources_hub_hero_locales_locale_parent_id_unique
    ON public.resources_hub_hero_locales (_locale, _parent_id);

-- 3. KPI stats array -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resources_hub_hero_stats (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id varchar PRIMARY KEY,
    CONSTRAINT resources_hub_hero_stats_parent_id_fk
        FOREIGN KEY (_parent_id) REFERENCES public.resources_hub_hero(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS resources_hub_hero_stats_order_idx
    ON public.resources_hub_hero_stats (_order);
CREATE INDEX IF NOT EXISTS resources_hub_hero_stats_parent_id_idx
    ON public.resources_hub_hero_stats (_parent_id);

CREATE TABLE IF NOT EXISTS public.resources_hub_hero_stats_locales (
    value varchar NOT NULL,
    label varchar NOT NULL,
    id serial PRIMARY KEY,
    _locale _locales NOT NULL,
    _parent_id varchar NOT NULL,
    CONSTRAINT resources_hub_hero_stats_locales_parent_id_fk
        FOREIGN KEY (_parent_id) REFERENCES public.resources_hub_hero_stats(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS resources_hub_hero_stats_locales_locale_parent_id_unique
    ON public.resources_hub_hero_stats_locales (_locale, _parent_id);

-- 4. Featured deck cards array -------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resources_hub_hero_featured_deck_cards (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id varchar PRIMARY KEY,
    doc_code_override varchar,
    CONSTRAINT resources_hub_hero_featured_deck_cards_parent_id_fk
        FOREIGN KEY (_parent_id) REFERENCES public.resources_hub_hero(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS resources_hub_hero_featured_deck_cards_order_idx
    ON public.resources_hub_hero_featured_deck_cards (_order);
CREATE INDEX IF NOT EXISTS resources_hub_hero_featured_deck_cards_parent_id_idx
    ON public.resources_hub_hero_featured_deck_cards (_parent_id);

CREATE TABLE IF NOT EXISTS public.resources_hub_hero_featured_deck_cards_locales (
    status_badge varchar DEFAULT 'FEATURED',
    title_override varchar,
    excerpt_override varchar,
    cta_label varchar DEFAULT 'Read Brief',
    footer_tag varchar,
    id serial PRIMARY KEY,
    _locale _locales NOT NULL,
    _parent_id varchar NOT NULL,
    CONSTRAINT resources_hub_hero_featured_deck_cards_locales_parent_id_fk
        FOREIGN KEY (_parent_id) REFERENCES public.resources_hub_hero_featured_deck_cards(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS resources_hub_hero_featured_deck_cards_locales_locale_parent
    ON public.resources_hub_hero_featured_deck_cards_locales (_locale, _parent_id);

-- 5. Polymorphic relationships (contentItem) -----------------------------------
CREATE TABLE IF NOT EXISTS public.resources_hub_hero_rels (
    id serial PRIMARY KEY,
    "order" integer,
    parent_id integer NOT NULL,
    path varchar NOT NULL,
    articles_id integer,
    downloads_id integer,
    podcasts_id integer,
    events_id integer,
    CONSTRAINT resources_hub_hero_rels_parent_fk
        FOREIGN KEY (parent_id) REFERENCES public.resources_hub_hero(id) ON DELETE CASCADE,
    CONSTRAINT resources_hub_hero_rels_articles_fk
        FOREIGN KEY (articles_id) REFERENCES public.articles(id) ON DELETE CASCADE,
    CONSTRAINT resources_hub_hero_rels_downloads_fk
        FOREIGN KEY (downloads_id) REFERENCES public.downloads(id) ON DELETE CASCADE,
    CONSTRAINT resources_hub_hero_rels_podcasts_fk
        FOREIGN KEY (podcasts_id) REFERENCES public.podcasts(id) ON DELETE CASCADE,
    CONSTRAINT resources_hub_hero_rels_events_fk
        FOREIGN KEY (events_id) REFERENCES public.events(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_order_idx
    ON public.resources_hub_hero_rels ("order");
CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_parent_idx
    ON public.resources_hub_hero_rels (parent_id);
CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_path_idx
    ON public.resources_hub_hero_rels (path);
CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_articles_id_idx
    ON public.resources_hub_hero_rels (articles_id);
CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_downloads_id_idx
    ON public.resources_hub_hero_rels (downloads_id);
CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_podcasts_id_idx
    ON public.resources_hub_hero_rels (podcasts_id);
CREATE INDEX IF NOT EXISTS resources_hub_hero_rels_events_id_idx
    ON public.resources_hub_hero_rels (events_id);

COMMIT;

-- ==============================================================================
-- Rollback (manual, destructive). Safe because every object is new and additive.
-- Drop children before parents to satisfy foreign keys. Commented out by default.
-- ==============================================================================
-- BEGIN;
-- DROP TABLE IF EXISTS public.resources_hub_hero_rels;
-- DROP TABLE IF EXISTS public.resources_hub_hero_featured_deck_cards_locales;
-- DROP TABLE IF EXISTS public.resources_hub_hero_featured_deck_cards;
-- DROP TABLE IF EXISTS public.resources_hub_hero_stats_locales;
-- DROP TABLE IF EXISTS public.resources_hub_hero_stats;
-- DROP TABLE IF EXISTS public.resources_hub_hero_locales;
-- DROP TABLE IF EXISTS public.resources_hub_hero;
-- COMMIT;
