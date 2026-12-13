CREATE OR REPLACE FUNCTION public.short_link_token() RETURNS text LANGUAGE sql VOLATILE SET search_path = public AS $$
  SELECT string_agg(substr('abcdefghjkmnpqrstuvwxyz23456789', 1 + floor(random()*31)::int, 1), '') FROM generate_series(1,5)
$$;
ALTER TABLE public.personal_links DROP CONSTRAINT IF EXISTS personal_links_token_check;
ALTER TABLE public.personal_links ALTER COLUMN token SET DEFAULT public.short_link_token();
ALTER TABLE public.personal_links ADD CONSTRAINT personal_links_token_format CHECK (token ~ '^([a-z0-9]{5}|[a-f0-9]{32})$');