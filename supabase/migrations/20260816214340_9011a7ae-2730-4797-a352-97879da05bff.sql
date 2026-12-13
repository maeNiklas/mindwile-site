CREATE TABLE public.playbook_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.playbook_leads TO authenticated;
GRANT INSERT ON public.playbook_leads TO anon;
GRANT ALL ON public.playbook_leads TO service_role;
ALTER TABLE public.playbook_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can request the playbook" ON public.playbook_leads FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can read playbook leads" ON public.playbook_leads FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));