CREATE TABLE public.ip_lookups (
  ip text PRIMARY KEY,
  org text,
  isp text,
  domain text,
  city text,
  country text,
  looked_up_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.ip_lookups TO authenticated;
GRANT ALL ON public.ip_lookups TO service_role;
ALTER TABLE public.ip_lookups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read ip lookups" ON public.ip_lookups FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert ip lookups" ON public.ip_lookups FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update ip lookups" ON public.ip_lookups FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));