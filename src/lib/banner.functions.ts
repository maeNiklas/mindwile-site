import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database } from '@/integrations/supabase/types';
import { bannerSchema, defaultBanner } from './banner-schema';

export const getPublicBanner = createServerFn({ method: 'GET' }).handler(async () => {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) return defaultBanner;
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data, error } = await client.from('site_banner').select('enabled, text, link').eq('id', true).maybeSingle();
  if (error) return defaultBanner;
  return data ?? defaultBanner;
});

export const getAdminBanner = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (roleError || !admin) throw new Error('Ingen admin-behörighet.');
    const { data, error } = await context.supabase.from('site_banner').select('enabled, text, link').eq('id', true).maybeSingle();
    if (error) throw new Error('Kunde inte läsa bannerinställningarna.');
    return data ?? defaultBanner;
  });

export const saveBanner = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => bannerSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (roleError || !admin) throw new Error('Ingen admin-behörighet.');
    const { data: saved, error } = await context.supabase.from('site_banner')
      .upsert({ id: true, ...data, updated_at: new Date().toISOString() })
      .select('enabled, text, link').single();
    if (error) throw new Error('Kunde inte spara bannern. Försök igen.');
    return saved;
  });