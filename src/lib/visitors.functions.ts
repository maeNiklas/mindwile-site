import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { dailyRealVisitors, type ClassificationEvent } from "@/lib/visitor-statistics";
import { summarizeSavedForms, type SavedForm } from "@/lib/form-statistics";
import { visitorFlow } from "@/lib/visitor-flow";
import { visitorFlowFilterSchema } from "@/lib/visitor-flow-filter";
import type { FormContact, IpLookup } from "@/lib/visitor-identity";
import { readVisitorHistory } from "@/lib/visitor-history";

export type VisitorEvent = {
  id: string;
  visitor_id: string;
  session_id: string;
  event_type: string;
  path: string | null;
  label: string | null;
  referrer: string | null;
  user_agent: string | null;
  screen: string | null;
  language: string | null;
  email: string | null;
  ip: string | null;
  country?: string | null;
  created_at: string;
};

export const listVisitorEvents = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const events = await readVisitorHistory((from, to) => context.supabase
      .from("visitor_events")
      .select("*")
      .order("created_at", { ascending: true })
      .order("id", { ascending: true })
      .range(from, to));
    const { geographicVisitorHistory } = await import('./visitor-geography.server');
    return { events: await geographicVisitorHistory(context.supabase, events) as VisitorEvent[] };
  });

export const getVisitorIdentities = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { ips: string[] }) => ({
    ips: Array.from(new Set((input.ips ?? []).filter((ip) => typeof ip === "string" && /^[0-9a-f.:]{3,64}$/i.test(ip)))).slice(0, 3000),
  }))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");
    const lookups: IpLookup[] = [];
    for (let offset = 0; ; offset += 1000) {
      const { data: rows, error } = await supabase.from("ip_lookups").select("ip,org,isp,domain,city,country").range(offset, offset + 999);
      if (error) throw new Error(error.message);
      lookups.push(...(rows ?? []));
      if (!rows || rows.length < 1000) break;
    }
    const known = new Set(lookups.map((l) => l.ip));
    // Look up a limited number of new IPs per load so the free lookup service is not overloaded.
    const missing = data.ips.filter((ip) => !known.has(ip)).slice(0, 60);
    const fresh = (await Promise.all(missing.map(async (ip) => {
      try {
        const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=ip,success,city,country,connection`);
        if (!res.ok) return null;
        const j = await res.json() as { success?: boolean; city?: string; country?: string; connection?: { org?: string; isp?: string; domain?: string } };
        if (!j.success) return { ip, org: null, isp: null, domain: null, city: null, country: null };
        return { ip, org: j.connection?.org || null, isp: j.connection?.isp || null, domain: j.connection?.domain || null, city: j.city || null, country: j.country || null };
      } catch { return null; }
    }))).filter((l): l is IpLookup => l !== null);
    if (fresh.length) await supabase.from("ip_lookups").upsert(fresh);
    lookups.push(...fresh);

    const contacts: FormContact[] = [];
    for (const table of ["form_submissions", "live_registrations", "playbook_leads"] as const) {
      const { data: rows } = await supabase.from(table).select("*").order("created_at", { ascending: false }).limit(2000);
      for (const r of (rows ?? []) as Record<string, string | null>[]) {
        if (r.email) contacts.push({ email: r.email, first_name: r.first_name, last_name: r.last_name ?? null, company: r.company ?? null, job_title: r.job_title ?? null });
      }
    }
    return { lookups, contacts, pending: data.ips.filter((ip) => !known.has(ip)).length - fresh.length };
  });


export const getVisitorStatistics = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const events: (ClassificationEvent & { session_id: string; ip: string | null; metadata?: unknown })[] = [];
    // Include history so an earlier admin visit cannot appear as human today.
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await context.supabase
        .from("visitor_events")
        .select("visitor_id,session_id,event_type,path,user_agent,created_at,referrer,ip,metadata")
        .order("created_at", { ascending: true })
        .order("id", { ascending: true })
        .range(offset, offset + 999);
      if (error) throw new Error(error.message);
      events.push(...(data ?? []));
      if (!data || data.length < 1000) break;
    }
    const now = new Date();
    const since = new Date(now);
    since.setUTCDate(since.getUTCDate() - 31);
    const tables = ["form_submissions", "live_registrations", "playbook_leads", "replay_subscribers"] as const;
    const labels = { live_registrations: "Mindwile Live", playbook_leads: "Sales Brain / Playbook", replay_subscribers: "Replay-prenumeration" };
    const rows = await Promise.all(tables.map(async (table) => {
      const saved: SavedForm[] = [];
      for (let offset = 0; ; offset += 1000) {
        const { data, error } = await context.supabase.from(table)
          .select("*").gte("created_at", since.toISOString())
          .order("created_at", { ascending: true }).order("id", { ascending: true }).range(offset, offset + 999);
        if (error) throw new Error("Kunde inte hämta formulärstatistik.");
        for (const row of data ?? []) saved.push({
          id: `${table}:${row.id}`, created_at: row.created_at,
          form: "form" in row ? String(row.form) : labels[table as keyof typeof labels],
        });
        if (!data || data.length < 1000) break;
      }
      return saved;
    }));
    const { geographicVisitorHistory } = await import('./visitor-geography.server');
    const swedishEvents = await geographicVisitorHistory(context.supabase, events);
    const statistics = dailyRealVisitors(swedishEvents, now);
    return {
      ...statistics,
      flow: visitorFlow(swedishEvents, now),
      sourceFlows: statistics.sources.map(({ source }) => ({ source, flow: visitorFlow(swedishEvents, now, source) })),
      savedForms: summarizeSavedForms(rows.flat(), now),
    };
  });

export const getVisitorJourney = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => visitorFlowFilterSchema.parse(input))
  .handler(async ({ data, context }) => {
    // Keep all history for classification and first-source attribution before selecting dates.
    const events = await readVisitorHistory((from, to) => context.supabase
      .from("visitor_events")
      .select("visitor_id,session_id,event_type,path,user_agent,created_at,referrer,ip,metadata")
      .order("created_at", { ascending: true })
      .order("id", { ascending: true })
      .range(from, to));
    const { geographicVisitorHistory } = await import('./visitor-geography.server');
    return visitorFlow(await geographicVisitorHistory(context.supabase, events), new Date(), data.source, data);
  });
