import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database } from '@/integrations/supabase/types';
import { courseSchema, courseSlots, featuredSlotSchema } from './courses-schema';

export const getCourses = createServerFn({ method: 'GET' }).handler(async () => {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Kunde inte läsa kurserna. Försök igen.');
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data, error } = await client.from('clay_courses').select('slot, title, description, link, image_path, text_left, text_right').order('slot');
  if (error) throw new Error('Kunde inte läsa kurserna. Försök igen.');
  const paths = (data ?? []).map(row => row.image_path).filter(Boolean);
  const { data: images, error: imageError } = paths.length
    ? await client.storage.from('course-images').createSignedUrls(paths, 3600)
    : { data: [], error: null };
  if (imageError) console.error('Course thumbnail signing failed');
  const browserUrl = import.meta.env.VITE_SUPABASE_URL;
  const { data: settings, error: settingsError } = await client.from('clay_course_settings').select('featured_slot').eq('id', true).maybeSingle();
  if (settingsError) throw new Error('Kunde inte läsa utvald kurs. Försök igen.');
  return { courses: courseSlots((data ?? []).map(row => ({ ...row, image_url: (images?.find(image => image.path === row.image_path)?.signedUrl ?? '').replace(url, browserUrl || url) }))), featuredSlot: settings?.featured_slot ?? 1 };
});

export const getAdminCourses = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: admin, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (error || !admin) throw new Error('Ingen admin-behörighet.');
    const { data, error: readError } = await context.supabase.from('clay_courses').select('slot, title, description, link, image_path, text_left, text_right').order('slot');
    if (readError) throw new Error('Kunde inte läsa kurserna.');
    const paths = (data ?? []).map(row => row.image_path).filter(Boolean);
    const { data: images } = paths.length
      ? await context.supabase.storage.from('course-images').createSignedUrls(paths, 3600)
      : { data: [] };
    const { data: settings, error: settingsError } = await context.supabase.from('clay_course_settings').select('featured_slot').eq('id', true).maybeSingle();
    if (settingsError) throw new Error('Kunde inte läsa utvald kurs.');
    return { courses: courseSlots((data ?? []).map(row => ({ ...row, image_url: images?.find(image => image.path === row.image_path)?.signedUrl ?? '' }))), featuredSlot: settings?.featured_slot ?? 1 };
  });

export const saveFeaturedCourse = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => featuredSlotSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (error || !admin) throw new Error('Ingen admin-behörighet.');
    const { error: saveError } = await context.supabase.from('clay_course_settings').upsert({ id: true, featured_slot: data });
    if (saveError) throw new Error('Kunde inte spara utvald kurs. Försök igen.');
    return data;
  });

export const saveCourse = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => courseSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (error || !admin) throw new Error('Ingen admin-behörighet.');
    const { data: saved, error: saveError } = await context.supabase.from('clay_courses').upsert({ ...data, updated_at: new Date().toISOString() }).select('slot, title, description, link, image_path, text_left, text_right').single();
    if (saveError) throw new Error('Kunde inte spara kursen. Försök igen.');
    return saved;
  });