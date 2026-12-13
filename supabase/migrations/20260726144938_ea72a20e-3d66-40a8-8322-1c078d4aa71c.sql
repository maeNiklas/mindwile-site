ALTER TABLE public.posts
  ADD COLUMN IF NOT EXISTS title_en text,
  ADD COLUMN IF NOT EXISTS excerpt_en text,
  ADD COLUMN IF NOT EXISTS tag_en text,
  ADD COLUMN IF NOT EXISTS date_en text,
  ADD COLUMN IF NOT EXISTS body_en text[] NOT NULL DEFAULT '{}'::text[];