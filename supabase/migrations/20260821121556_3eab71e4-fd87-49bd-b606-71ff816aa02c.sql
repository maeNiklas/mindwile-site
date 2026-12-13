GRANT INSERT ON public.live_registrations TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.live_registrations TO authenticated;
GRANT ALL ON public.live_registrations TO service_role;
GRANT INSERT ON public.replay_subscribers TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.replay_subscribers TO authenticated;
GRANT ALL ON public.replay_subscribers TO service_role;