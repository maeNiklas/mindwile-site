CREATE TABLE public.clay_courses (
  slot integer PRIMARY KEY CHECK (slot BETWEEN 1 AND 13),
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  link text NOT NULL DEFAULT '',
  image_path text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.clay_courses TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.clay_courses TO authenticated;
GRANT ALL ON public.clay_courses TO service_role;
ALTER TABLE public.clay_courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read course cards" ON public.clay_courses FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can insert course cards" ON public.clay_courses FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can update course cards" ON public.clay_courses FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can delete course cards" ON public.clay_courses FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Public can read course thumbnails" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'course-images');
CREATE POLICY "Admins can upload course thumbnails" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'course-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins can delete course thumbnails" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'course-images' AND public.has_role(auth.uid(), 'admin'::public.app_role));