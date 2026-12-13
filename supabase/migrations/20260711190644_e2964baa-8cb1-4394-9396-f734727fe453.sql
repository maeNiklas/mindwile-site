DROP POLICY IF EXISTS "Published posts are viewable by everyone" ON public.posts;

CREATE POLICY "Anyone can view published posts"
ON public.posts FOR SELECT
TO anon, authenticated
USING (published = true);

CREATE POLICY "Admins can view all posts"
ON public.posts FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));