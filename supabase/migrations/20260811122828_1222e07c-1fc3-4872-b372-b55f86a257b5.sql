GRANT SELECT, INSERT, UPDATE, DELETE ON public.live_registrations TO authenticated;
GRANT INSERT ON public.live_registrations TO anon;
GRANT ALL ON public.live_registrations TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.replay_subscribers TO authenticated;
GRANT INSERT ON public.replay_subscribers TO anon;
GRANT ALL ON public.replay_subscribers TO service_role;