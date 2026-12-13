CREATE TABLE public.site_banner (
 id boolean PRIMARY KEY DEFAULT true CHECK (id = true),
 enabled boolean NOT NULL DEFAULT false,
 text text NOT NULL DEFAULT '' CHECK (length(text) <= 500),
 link text NOT NULL DEFAULT '' CHECK (length(link) <= 2000),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_banner TO anon;
GRANT SELECT, INSERT, UPDATE ON public.site_banner TO authenticated;
GRANT ALL ON public.site_banner TO service_role;
ALTER TABLE public.site_banner ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public banner settings" ON public.site_banner FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins create banner settings" ON public.site_banner FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update banner settings" ON public.site_banner FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));