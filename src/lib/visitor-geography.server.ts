import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import type { ClassificationEvent } from './visitor-statistics';
import { isUnknownCountry, swedishVisitorEvents } from './visitor-geography';
import type { IpLookup } from './visitor-identity';

// Bound external lookups per request and remember failures briefly, so unresolvable IPs
// cannot make every admin load slower; remaining IPs resolve on later loads.
export const MAX_LOOKUPS_PER_CALL = 40;
const FAILURE_TTL_MS = 6 * 60 * 60 * 1000;
const recentFailures = new Map<string, number>();
const inFlight = new Map<string, Promise<IpLookup | null>>();

async function lookupIp(ip: string): Promise<IpLookup | null> {
  try {
    const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=ip,success,city,country,connection`, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) return null;
    const result = await response.json() as { success?: boolean; country?: string; city?: string; connection?: { org?: string; isp?: string; domain?: string } };
    if (!result.success || isUnknownCountry(result.country)) return null;
    return { ip, country: result.country ?? null, city: result.city ?? null, org: result.connection?.org ?? null, isp: result.connection?.isp ?? null, domain: result.connection?.domain ?? null };
  } catch { return null; }
}

export function resetGeographyLookupCache() { recentFailures.clear(); inFlight.clear(); }

export async function geographicVisitorHistory<T extends ClassificationEvent & { ip: string | null; metadata?: unknown }>(supabase: SupabaseClient<Database>, events: T[]) {
  const countries = new Map<string, string | null>();
  const networks = new Map<string, string | null>();
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.from('ip_lookups').select('ip,country,org,isp').order('ip').range(offset, offset + 999);
    if (error) throw new Error('Kunde inte läsa besökarnas land.');
    for (const row of data ?? []) {
      countries.set(row.ip, row.country);
      networks.set(row.ip, [row.org, row.isp].filter(Boolean).join(' '));
    }
    if (!data || data.length < 1000) break;
  }
  // Resolve the complete history before filtering: hidden visitors cannot trigger UI lookups.
  // Process every missing IP with bounded concurrency, rather than starving those beyond a cap.
  const missing = [...new Set(events.map(event => event.ip).filter((ip): ip is string =>
    typeof ip === 'string' && /^[0-9a-f.:]{3,64}$/i.test(ip) && isUnknownCountry(countries.get(ip))))];
  const now = Date.now();
  const due = missing.filter(ip => (recentFailures.get(ip) ?? 0) <= now).slice(0, MAX_LOOKUPS_PER_CALL);
  for (let offset = 0; offset < due.length; offset += 8) {
    const fresh = (await Promise.all(due.slice(offset, offset + 8).map(async ip => {
      let pending = inFlight.get(ip);
      if (!pending) { pending = lookupIp(ip).finally(() => inFlight.delete(ip)); inFlight.set(ip, pending); }
      const row = await pending;
      if (!row) recentFailures.set(ip, Date.now() + FAILURE_TTL_MS); else recentFailures.delete(ip);
      return row;
    }))).filter((row): row is IpLookup => row !== null);
    if (fresh.length) {
      const { error } = await supabase.from('ip_lookups').upsert(fresh);
      if (error) console.error('Could not cache visitor countries', error.message);
      for (const row of fresh) {
        countries.set(row.ip, row.country);
        networks.set(row.ip, [row.org, row.isp].filter(Boolean).join(' '));
      }
    }
  }
  return swedishVisitorEvents(events.map(event => {
    const metadata = event.metadata && typeof event.metadata === 'object' ? event.metadata as Record<string, unknown> : {};
    const country = !isUnknownCountry(metadata['_server_country']) && typeof metadata['_server_country'] === 'string' ? metadata['_server_country'] : countries.get(event.ip ?? '') ?? null;
    return { ...event, country, network: networks.get(event.ip ?? '') ?? null };
  }));
}