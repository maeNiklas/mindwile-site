import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const SHARED_FILES_BUCKET = 'shared-files';
export const SHARED_FILE_MAX_BYTES = 50 * 1024 * 1024;

type AuthContext = { supabase: any; userId: string };

async function requireAdmin(context: AuthContext) {
  const { data: admin } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!admin) throw new Error('Ingen admin-behörighet.');
}

/** Storage keys allow a limited character set, so keep a readable ASCII version of the original name. */
export function storageSafeName(name: string) {
  const base = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/-\./g, '.')
    .replace(/^[-.]+|-+$/g, '')
    .slice(0, 120);
  return base || 'fil';
}

const fileMeta = z.object({
  name: z.string().trim().min(1).max(200),
  contentType: z.string().max(200).optional().default(''),
  size: z.number().int().min(1).max(SHARED_FILE_MAX_BYTES),
});

export const listSharedFiles = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const { data, error } = await context.supabase
      .from('shared_files')
      .select('id,token,name,content_type,size_bytes,download_count,last_downloaded_at,created_at')
      .order('created_at', { ascending: false });
    if (error) throw new Error('Kunde inte hämta filerna.');
    return data ?? [];
  });

/** Returns a one-time upload token so the browser uploads straight to storage (no server body size limit). */
export const createSharedFileUpload = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => fileMeta.parse(data))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const path = `${crypto.randomUUID()}/${storageSafeName(data.name)}`;
    const { data: signed, error } = await supabaseAdmin.storage.from(SHARED_FILES_BUCKET).createSignedUploadUrl(path);
    if (error || !signed) throw new Error('Kunde inte förbereda uppladdningen.');
    return { path: signed.path, token: signed.token };
  });

export const finalizeSharedFile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => fileMeta.extend({ path: z.string().regex(/^[0-9a-f-]{36}\/[A-Za-z0-9._-]{1,120}$/) }).parse(data))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const [folder, file] = data.path.split('/');
    const { data: objects, error: listErr } = await supabaseAdmin.storage.from(SHARED_FILES_BUCKET).list(folder, { search: file });
    if (listErr || !objects?.some((o) => o.name === file)) throw new Error('Filen hittades inte i lagringen.');
    const { data: row, error } = await context.supabase
      .from('shared_files')
      .insert({
        name: data.name,
        storage_path: data.path,
        content_type: data.contentType || null,
        size_bytes: data.size,
        created_by: context.userId,
      })
      .select('id,token,name,content_type,size_bytes,download_count,last_downloaded_at,created_at')
      .single();
    if (error || !row) throw new Error('Kunde inte spara filen.');
    return row;
  });

export const deleteSharedFile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: row } = await supabaseAdmin.from('shared_files').select('storage_path').eq('id', data.id).maybeSingle();
    if (!row) return { ok: true };
    const { error: rmErr } = await supabaseAdmin.storage.from(SHARED_FILES_BUCKET).remove([row.storage_path]);
    if (rmErr) throw new Error('Kunde inte ta bort filen.');
    const { error } = await supabaseAdmin.from('shared_files').delete().eq('id', data.id);
    if (error) throw new Error('Kunde inte ta bort filen.');
    return { ok: true };
  });
