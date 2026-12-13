import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import { personalLinkSchema } from './personal-link-schema';

export const listPersonalLinks = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!admin) throw new Error('Ingen admin-behörighet.');
  const { data, error } = await context.supabase.from('personal_links').select('*').order('created_at', { ascending: false });
  if (error) throw new Error('Kunde inte hämta länkarna.');
  return data ?? [];
});

export const createPersonalLink = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((data: unknown) => personalLinkSchema.parse(data)).handler(async ({ data, context }) => {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!admin) throw new Error('Ingen admin-behörighet.');
  const { data: row, error } = await context.supabase.from('personal_links').insert({ ...data, email: data.email || null, company: data.company || null }).select('*').single();
  if (error) throw new Error('Kunde inte skapa länken.');
  return row;
});

export const setPersonalLinkEnabled = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((data: unknown) => z.object({ id: z.string().uuid(), enabled: z.boolean() }).parse(data)).handler(async ({ data, context }) => {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!admin) throw new Error('Ingen admin-behörighet.');
  const { error } = await context.supabase.from('personal_links').update({ enabled: data.enabled }).eq('id', data.id);
  if (error) throw new Error('Kunde inte ändra länken.');
  return { ok: true };
});

export const getPersonalLinkVisits = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data)).handler(async ({ data, context }) => {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!admin) throw new Error('Ingen admin-behörighet.');
  const events = [];
  for (let offset = 0; ; offset += 1000) {
    const { data: rows, error } = await context.supabase.from('visitor_events').select('id,visitor_id,session_id,event_type,path,label,user_agent,created_at').eq('personal_link_id', data.id).order('created_at', { ascending: true }).order('id', { ascending: true }).range(offset, offset + 999);
    if (error) throw new Error('Kunde inte läsa besöken.');
    events.push(...(rows ?? []));
    if (!rows || rows.length < 1000) break;
  }
  // Exclude browsers that have ever been in admin/login: that is the site owner, not the recipient.
  const ids = [...new Set(events.map((e) => e.visitor_id))];
  const ownBrowsers = new Set<string>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data: own, error } = await context.supabase.from('visitor_events').select('visitor_id').in('visitor_id', ids.slice(i, i + 200)).or('path.like./admin%,path.like./auth%').limit(1000);
    if (error) throw new Error('Kunde inte läsa besöken.');
    for (const r of own ?? []) ownBrowsers.add(r.visitor_id);
  }
  return events.filter((e) => !ownBrowsers.has(e.visitor_id));
});