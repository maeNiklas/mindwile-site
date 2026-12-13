CREATE TABLE public.personal_links (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 token text NOT NULL UNIQUE DEFAULT replace(gen_random_uuid()::text, '-', '') CHECK (token ~ '^[a-f0-9]{32}$'),
 person_name text NOT NULL,
 email text,
 company text,
 destination text NOT NULL,
 enabled boolean NOT NULL DEFAULT true,
 redirect_count integer NOT NULL DEFAULT 0,
 last_redirect_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.personal_links TO authenticated;
GRANT ALL ON public.personal_links TO service_role;
ALTER TABLE public.personal_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage personal links" ON public.personal_links FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
ALTER TABLE public.visitor_events ADD COLUMN personal_link_id uuid REFERENCES public.personal_links(id) ON DELETE SET NULL;
CREATE INDEX visitor_events_personal_link_idx ON public.visitor_events(personal_link_id, created_at);
CREATE OR REPLACE FUNCTION public.record_personal_link_redirect(link_id uuid) RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
 UPDATE public.personal_links SET redirect_count = redirect_count + 1, last_redirect_at = now() WHERE id = link_id AND enabled = true;
$$;
REVOKE ALL ON FUNCTION public.record_personal_link_redirect(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_personal_link_redirect(uuid) TO service_role;
CREATE OR REPLACE FUNCTION public.protect_personal_link_attribution() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF NEW.personal_link_id IS NOT NULL AND current_user IN ('anon', 'authenticated') THEN
  RAISE EXCEPTION 'Personal attribution must be verified server-side';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER verify_personal_link_attribution BEFORE INSERT OR UPDATE OF personal_link_id ON public.visitor_events FOR EACH ROW EXECUTE FUNCTION public.protect_personal_link_attribution();