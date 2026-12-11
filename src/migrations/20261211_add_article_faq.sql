-- PontLook SaaS - Migration: Article End-of-Post FAQ
-- Creates the localized Payload array table for `faq` fields on articles.
-- Idempotent and safe to run repeatedly.

BEGIN;

CREATE TABLE IF NOT EXISTS public.articles_faq (
  _order integer NOT NULL,
  _parent_id integer NOT NULL,
  _locale _locales NOT NULL,
  id varchar PRIMARY KEY,
  question varchar NOT NULL,
  answer varchar NOT NULL,
  CONSTRAINT articles_faq_parent_id_fk
    FOREIGN KEY (_parent_id) REFERENCES public.articles(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS articles_faq_order_idx
  ON public.articles_faq (_order);
CREATE INDEX IF NOT EXISTS articles_faq_parent_id_idx
  ON public.articles_faq (_parent_id);
CREATE INDEX IF NOT EXISTS articles_faq_locale_idx
  ON public.articles_faq (_locale);

COMMIT;
