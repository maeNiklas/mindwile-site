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

export type SharedFileOpen = {
  id: string;
  created_at: string;
  ip: string | null;
  user_agent: string | null;
  referrer: string | null;
  download: boolean;
  visitor_id: string;
  network: { org: string | null; isp: string | null; domain: string | null; city: string | null; country: string | null } | null;
};

export type SharedFileVisitor = {
  visitor_id: string;
  kind: 'admin' | 'bot' | 'human';
  identity: import('./visitor-identity').VisitorIdentity;
  emails: string[];
  first_seen: string;
  last_seen: string;
  /** The visitor's other activity on mindwile.com (newest first), file opens included. */
  activity: { created_at: string; event_type: string; path: string | null; label: string | null }[];
};

async function lookupIps(supabase: any, ips: string[]) {
  const unique = [...new Set(ips.filter((ip) => /^[0-9a-f.:]{3,64}$/i.test(ip)))];
  if (!unique.length) return [];
  const { data: cached } = await supabase.from('ip_lookups').select('ip,org,isp,domain,city,country').in('ip', unique);
  const lookups = [...(cached ?? [])];
  const known = new Set(lookups.map((l: { ip: string }) => l.ip));
  // Limit fresh lookups per load so the free lookup service is not overloaded.
  const fresh = (await Promise.all(unique.filter((ip) => !known.has(ip)).slice(0, 30).map(async (ip) => {
    try {
      const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=ip,success,city,country,connection`, { signal: AbortSignal.timeout(4000) });
      if (!res.ok) return null;
      const j = await res.json() as { success?: boolean; city?: string; country?: string; connection?: { org?: string; isp?: string; domain?: string } };
      if (!j.success) return { ip, org: null, isp: null, domain: null, city: null, country: null };
      return { ip, org: j.connection?.org || null, isp: j.connection?.isp || null, domain: j.connection?.domain || null, city: j.city || null, country: j.country || null };
    } catch { return null; }
  }))).filter((l): l is NonNullable<typeof l> => l !== null);
  if (fresh.length) await supabase.from('ip_lookups').upsert(fresh);
  return [...lookups, ...fresh];
}

export const getSharedFileOpens = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const { classifyVisitor } = await import('./visitor-statistics');
    const { identifyVisitor } = await import('./visitor-identity');
    const { data: file, error: fileErr } = await context.supabase.from('shared_files').select('token').eq('id', data.id).maybeSingle();
    if (fileErr || !file) throw new Error('Filen finns inte.');
    const { data: opens, error } = await context.supabase
      .from('visitor_events')
      .select('id,created_at,ip,user_agent,referrer,metadata,visitor_id')
      .eq('event_type', 'file_open')
      .eq('path', `/f/${file.token}`)
      .order('created_at', { ascending: false })
      .limit(500);
    if (error) throw new Error('Kunde inte läsa öppningarna.');

    const visitorIds = [...new Set((opens ?? []).map((o: { visitor_id: string }) => o.visitor_id))];
    const history: any[] = [];
    for (let i = 0; i < visitorIds.length; i += 50) {
      for (let offset = 0; ; offset += 1000) {
        const { data: rows, error: hErr } = await context.supabase
          .from('visitor_events')
          .select('visitor_id,event_type,path,label,email,ip,user_agent,referrer,created_at')
          .in('visitor_id', visitorIds.slice(i, i + 50))
          .order('created_at', { ascending: true })
          .range(offset, offset + 999);
        if (hErr) throw new Error('Kunde inte läsa besökshistoriken.');
        history.push(...(rows ?? []));
        if (!rows || rows.length < 1000) break;
      }
    }

    const lookups = await lookupIps(context.supabase, history.map((e) => e.ip).filter(Boolean));
    const byIp = new Map(lookups.map((l: any) => [l.ip, l]));

    const contacts: { email: string; first_name: string | null; last_name: string | null; company: string | null; job_title: string | null }[] = [];
    const emailsSeen = [...new Set(history.map((e) => e.email?.toLowerCase()).filter(Boolean))] as string[];
    if (emailsSeen.length) {
      for (const table of ['form_submissions', 'live_registrations', 'playbook_leads'] as const) {
        const { data: rows } = await context.supabase.from(table).select('*').in('email', emailsSeen);
        for (const r of (rows ?? []) as Record<string, string | null>[]) {
          if (r.email) contacts.push({ email: r.email, first_name: r.first_name ?? null, last_name: r.last_name ?? null, company: r.company ?? null, job_title: r.job_title ?? null });
        }
      }
    }

    const visitors: SharedFileVisitor[] = visitorIds.map((visitorId) => {
      const events = history.filter((e) => e.visitor_id === visitorId);
      const emails = [...new Set(events.map((e) => e.email?.toLowerCase()).filter(Boolean))] as string[];
      const ips = [...new Set(events.map((e) => e.ip).filter(Boolean))] as string[];
      return {
        visitor_id: visitorId,
        kind: classifyVisitor(events).kind,
        identity: identifyVisitor(emails, ips, contacts, lookups),
        emails,
        first_seen: events[0]?.created_at ?? '',
        last_seen: events.at(-1)?.created_at ?? '',
        activity: events.slice().reverse().slice(0, 100).map((e) => ({ created_at: e.created_at, event_type: e.event_type, path: e.path, label: e.label })),
      };
    });

    const result: SharedFileOpen[] = (opens ?? []).map((o: any) => {
      const l = o.ip ? byIp.get(o.ip) : null;
      return {
        id: o.id,
        created_at: o.created_at,
        ip: o.ip,
        user_agent: o.user_agent,
        referrer: o.referrer,
        download: !!o.metadata?.download,
        visitor_id: o.visitor_id,
        network: l ? { org: l.org, isp: l.isp, domain: l.domain, city: l.city ?? o.metadata?._server_city ?? null, country: l.country ?? o.metadata?._server_country ?? null } : null,
      };
    });
    return { opens: result, visitors };
  });
