CREATE TABLE public.clay_course_settings (
 id boolean PRIMARY KEY DEFAULT true CHECK (id),
 featured_slot integer NOT NULL DEFAULT 1 CHECK (featured_slot BETWEEN 1 AND 13)
);
GRANT SELECT ON public.clay_course_settings TO anon;
GRANT SELECT, INSERT, UPDATE ON public.clay_course_settings TO authenticated;
GRANT ALL ON public.clay_course_settings TO service_role;
ALTER TABLE public.clay_course_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read featured selection" ON public.clay_course_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can insert featured selection" ON public.clay_course_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can update featured selection" ON public.clay_course_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));