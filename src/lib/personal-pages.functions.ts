import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { readVisitorHistory } from "./visitor-history";
import { isNetworkProvider, type IpLookup } from "./visitor-identity";
import { personalPageVisits, type PersonalPageEvent } from "./personal-pages";
import { personalPages } from "./personal-pages.server";

export const getPersonalPages = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { supabase, userId } = context;
  const { data: admin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (!admin) throw new Error("Ingen admin-behörighet.");

  const events: PersonalPageEvent[] = await readVisitorHistory((from, to) => supabase.from("visitor_events")
    .select("id,visitor_id,session_id,event_type,path,label,user_agent,created_at,ip,referrer")
    .like("path", "/s/%").order("created_at", { ascending: true }).order("id", { ascending: true }).range(from, to));

  // Browsers that have ever been in admin/login belong to the site owner, not the recipient.
  const ids = [...new Set(events.map((e) => e.visitor_id))];
  const own = new Set<string>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data: rows, error } = await supabase.from("visitor_events").select("visitor_id").in("visitor_id", ids.slice(i, i + 200)).or("path.like./admin%,path.like./auth%").limit(1000);
    if (error) throw new Error("Kunde inte läsa besöken.");
    for (const r of rows ?? []) own.add(r.visitor_id);
  }

  const pages = personalPages.map((page) => ({ ...page, visits: personalPageVisits(page.path, events, own) }));

  const ips = [...new Set(pages.flatMap((p) => p.visits.map((v) => v.ip)).filter((ip): ip is string => !!ip))].slice(0, 500);
  const lookups = new Map<string, IpLookup>();
  if (ips.length) {
    const { data: rows } = await supabase.from("ip_lookups").select("ip,org,isp,domain,city,country").in("ip", ips);
    for (const row of rows ?? []) lookups.set(row.ip, row);
    const fresh = (await Promise.all(ips.filter((ip) => !lookups.has(ip)).slice(0, 20).map(async (ip): Promise<IpLookup | null> => {
      try {
        const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=ip,success,city,country,connection`, { signal: AbortSignal.timeout(3000) });
        if (!res.ok) return null;
        const j = await res.json() as { success?: boolean; city?: string; country?: string; connection?: { org?: string; isp?: string; domain?: string } };
        if (!j.success) return { ip, org: null, isp: null, domain: null, city: null, country: null };
        return { ip, org: j.connection?.org || null, isp: j.connection?.isp || null, domain: j.connection?.domain || null, city: j.city || null, country: j.country || null };
      } catch { return null; }
    }))).filter((l): l is IpLookup => l !== null);
    if (fresh.length) await supabase.from("ip_lookups").upsert(fresh);
    for (const l of fresh) lookups.set(l.ip, l);
  }

  return pages.map((page) => ({
    ...page,
    visits: page.visits.map(({ ip, ...visit }) => {
      const lookup = ip ? lookups.get(ip) : undefined;
      const network = lookup?.org ?? lookup?.isp ?? null;
      return { ...visit, city: lookup?.city ?? null, network, isOperator: lookup ? isNetworkProvider(lookup) : false };
    }),
  }));
});
