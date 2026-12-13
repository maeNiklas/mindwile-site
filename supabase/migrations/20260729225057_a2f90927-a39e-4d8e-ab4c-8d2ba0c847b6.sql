ALTER TABLE public.live_registrations
  ADD COLUMN IF NOT EXISTS first_name text,
  ADD COLUMN IF NOT EXISTS last_name text,
  ADD COLUMN IF NOT EXISTS company text;

DROP POLICY IF EXISTS "Anyone can register for live sessions" ON public.live_registrations;

CREATE POLICY "Anyone can register for live sessions"
ON public.live_registrations
FOR INSERT
TO anon, authenticated
WITH CHECK (
  email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'
  AND length(email) <= 254
  AND length(session_iso) <= 32
  AND length(session_title) <= 200
  AND (first_name IS NULL OR length(first_name) <= 100)
  AND (last_name IS NULL OR length(last_name) <= 100)
  AND (company IS NULL OR length(company) <= 150)
);