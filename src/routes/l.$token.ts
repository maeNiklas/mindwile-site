import { createFileRoute } from '@tanstack/react-router';
import { personalRedirectLocation, personalTokenSchema } from '@/lib/personal-link-schema';

export const Route = createFileRoute('/l/$token')({
  server: { handlers: { GET: async ({ params }) => {
    const headers = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow' };
    if (!personalTokenSchema.safeParse(params.token).success) return new Response('Länken finns inte.', { status: 404, headers });
    // The unguessable token authorizes only resolution and counting of this link, never reading person details.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: link } = await supabaseAdmin.from('personal_links').select('id,destination,enabled').eq('token', params.token).maybeSingle();
    if (!link?.enabled) return new Response('Länken är inte aktiv.', { status: 404, headers });
    let destination: string;
    try { destination = personalRedirectLocation(link.destination, params.token); } catch { return new Response('Länken är inte aktiv.', { status: 404, headers }); }
    await supabaseAdmin.rpc('record_personal_link_redirect', { link_id: link.id });
    return new Response(null, { status: 302, headers: { ...headers, Location: destination } });
  } } },
});