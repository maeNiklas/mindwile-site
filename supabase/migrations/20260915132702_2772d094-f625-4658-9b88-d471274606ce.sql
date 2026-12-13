CREATE TABLE public.visitor_events (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  visitor_id text NOT NULL,
  session_id text NOT NULL,
  event_type text NOT NULL,
  path text,
  label text,
  referrer text,
  user_agent text,
  screen text,
  language text,
  email text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX visitor_events_visitor_idx ON public.visitor_events (visitor_id, created_at DESC);
CREATE INDEX visitor_events_created_idx ON public.visitor_events (created_at DESC);

GRANT INSERT ON public.visitor_events TO anon, authenticated;
GRANT SELECT, DELETE ON public.visitor_events TO authenticated;
GRANT ALL ON public.visitor_events TO service_role;

ALTER TABLE public.visitor_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can log visitor events"
  ON public.visitor_events FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(visitor_id) <= 64
    AND length(session_id) <= 64
    AND event_type IN ('pageview','click','form_submit','identify')
    AND (path IS NULL OR length(path) <= 300)
    AND (label IS NULL OR length(label) <= 200)
    AND (referrer IS NULL OR length(referrer) <= 500)
    AND (user_agent IS NULL OR length(user_agent) <= 400)
    AND (screen IS NULL OR length(screen) <= 32)
    AND (language IS NULL OR length(language) <= 32)
    AND (email IS NULL OR length(email) <= 254)
  );

CREATE POLICY "Admins can view visitor events"
  ON public.visitor_events FOR SELECT TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete visitor events"
  ON public.visitor_events FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));