CREATE TABLE public.apollo_companies (
  domain text PRIMARY KEY,
  name text,
  industry text,
  employees integer,
  city text,
  country text,
  linkedin_url text,
  found boolean NOT NULL DEFAULT false,
  looked_up_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.apollo_companies TO authenticated;
GRANT ALL ON public.apollo_companies TO service_role;
ALTER TABLE public.apollo_companies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read apollo companies" ON public.apollo_companies FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert apollo companies" ON public.apollo_companies FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update apollo companies" ON public.apollo_companies FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));