import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import { personalTokenSchema } from '@/lib/personal-link-schema';
import type { Json } from '@/integrations/supabase/types';
import { z } from 'zod';
import { shouldRecordVisitor } from './visitor-geography';


export type TrackPayload = {
  visitor_id: string;
  session_id: string;
  event_type: "pageview" | "click" | "form_submit" | "identify";
  path?: string | null;
  label?: string | null;
  referrer?: string | null;
  user_agent?: string | null;
  screen?: string | null;
  language?: string | null;
  email?: string | null;
  metadata?: Record<string, unknown>;
  personal_token?: string;
};

function clientIp(headers: Headers): string | null {
  const candidates = [
    headers.get("cf-connecting-ip"),
    headers.get("x-real-ip"),
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
  ];
  const ip = candidates.find((v) => v && v.length > 0) ?? null;
  return ip ? ip.slice(0, 64) : null;
}

export const logVisitorEvent = createServerFn({ method: "POST" })
  .inputValidator((data: TrackPayload) => z.object({
    visitor_id: z.string().min(1).max(64), session_id: z.string().min(1).max(64),
    event_type: z.enum(['pageview', 'click', 'form_submit', 'identify']),
    path: z.string().max(300).nullish(), label: z.string().max(200).nullish(),
    referrer: z.string().max(500).nullish(), user_agent: z.string().max(400).nullish(),
    screen: z.string().max(32).nullish(), language: z.string().max(32).nullish(),
    email: z.string().max(254).nullish(), metadata: z.record(z.unknown()).optional(),
    personal_token: personalTokenSchema.optional(),
  }).parse(data))
  .handler(async ({ data }) => {
    const request = getRequest();
    const ip = request ? clientIp(request.headers) : null;
    const cf = request as (Request & { cf?: { country?: string } }) | undefined;
    let country = cf?.cf?.country ?? request?.headers.get('cf-ipcountry') ?? null;
    // Do not infer geography from language, nor accept country supplied by the browser.
    if (!country && ip) {
      try {
        const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country_code`, { signal: AbortSignal.timeout(3000) });
        const result = response.ok ? await response.json() as { success?: boolean; country_code?: string } : null;
        if (result?.success) country = result.country_code ?? null;
      } catch { /* Keep unresolved visits for subsequent human-activity classification. */ }
    }
    const userAgent = request?.headers.get('user-agent') ?? '';
    if (!shouldRecordVisitor(country, userAgent)) return { ok: true, skipped: true };

    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabase = createClient(
      process.env["SUPABASE_URL"]!,
      key,
      { auth: { storage: undefined, persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } } },
    );

    const event = {
      visitor_id: data.visitor_id,
      session_id: data.session_id,
      event_type: data.event_type,
      path: data.path ?? null,
      label: data.label ?? null,
      referrer: data.referrer ?? null,
      user_agent: userAgent,
      screen: data.screen ?? null,
      language: data.language ?? null,
      email: /^\/(admin|auth)(\/|$)/.test(data.path ?? '') ? null : data.email ?? null,
      metadata: JSON.parse(JSON.stringify({ ...data.metadata, _server_country: country })) as Json,
      ip,
    };
    // A valid bearer link grants attribution only; client-supplied person IDs are never trusted.
    if (personalTokenSchema.safeParse(data.personal_token).success) {
      const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
      const { data: link } = await supabaseAdmin.from('personal_links').select('id,email').eq('token', data.personal_token ?? '').eq('enabled', true).maybeSingle();
      if (link) {
        const { error } = await supabaseAdmin.from('visitor_events').insert({ ...event, email: event.email ?? link.email ?? null, personal_link_id: link.id });
        return { ok: !error };
      }
    }
    const { error } = await supabase.from("visitor_events").insert(event);
    if (error) return { ok: false };

    return { ok: true };
  });
