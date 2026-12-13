CREATE TABLE public.replay_subscribers (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL,
  session_iso date NOT NULL,
  session_title text NOT NULL,
  notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (email, session_iso)
);

GRANT INSERT ON public.replay_subscribers TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.replay_subscribers TO authenticated;
GRANT ALL ON public.replay_subscribers TO service_role;

ALTER TABLE public.replay_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe to replay notifications"
  ON public.replay_subscribers FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view replay subscribers"
  ON public.replay_subscribers FOR SELECT
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update replay subscribers"
  ON public.replay_subscribers FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete replay subscribers"
  ON public.replay_subscribers FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));