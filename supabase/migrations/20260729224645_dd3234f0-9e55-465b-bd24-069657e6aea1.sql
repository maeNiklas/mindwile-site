CREATE TABLE public.live_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  session_iso text NOT NULL,
  session_title text NOT NULL,
  all_sessions boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (email, session_iso)
);

GRANT INSERT ON public.live_registrations TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.live_registrations TO authenticated;
GRANT ALL ON public.live_registrations TO service_role;

ALTER TABLE public.live_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register for live sessions"
  ON public.live_registrations FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'
    AND length(email) <= 254
    AND length(session_iso) <= 32
    AND length(session_title) <= 200
  );

CREATE POLICY "Admins can view live registrations"
  ON public.live_registrations FOR SELECT
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update live registrations"
  ON public.live_registrations FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete live registrations"
  ON public.live_registrations FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));