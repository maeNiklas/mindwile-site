import { createFileRoute } from '@tanstack/react-router';
import { isAutomatedUserAgent } from '@/lib/visitor-statistics';

const SHARED_FILES_BUCKET = 'shared-files';
const ID_RE = /^[A-Za-z0-9]{1,64}$/;

function clientIp(headers: Headers): string | null {
  const ip = headers.get('x-real-ip') || headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
  return ip ? ip.slice(0, 64) : null;
}

/**
 * Tiny same-origin page that reads the visitor id the rest of mindwile.com uses (localStorage), then
 * reloads this URL with it, so the file open joins that visitor's history. Link previewers that do
 * not run scripts never reach the recording step.
 */
function bridgePage(token: string) {
  const script = `(function(){function r(){try{return crypto.randomUUID().replace(/-/g,'').slice(0,24)}catch(e){return Math.random().toString(36).slice(2)+Date.now().toString(36)}}
var v,s,a='0';
try{v=localStorage.getItem('mw_visitor_id');if(!v){v=r();localStorage.setItem('mw_visitor_id',v)}
if(localStorage.getItem('mw_admin_browser')==='1'||Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k)&&localStorage.getItem(k)}))a='1'}catch(e){v=v||r()}
try{s=sessionStorage.getItem('mw_session_id');if(!s){s=r();sessionStorage.setItem('mw_session_id',s)}}catch(e){s=r()}
var q=new URLSearchParams(location.search);q.set('v',v);q.set('s',s);q.set('a',a);if(document.referrer)q.set('r',document.referrer.slice(0,500));
location.replace('/f/${token}?'+q.toString())})();`;
  return `<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Öppnar fil… | Mindwile</title>
<style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;color:#444}</style></head>
<body><p>Öppnar filen…</p><noscript><p><a href="/f/${token}?v=noscript">Klicka här för att öppna filen</a></p></noscript><script>${script}</script></body></html>`;
}

export const Route = createFileRoute('/f/$token')({
  server: { handlers: { GET: async ({ params, request }) => {
    const headers = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow' };
    if (!/^[a-f0-9]{18}$/.test(params.token)) return new Response('Filen finns inte.', { status: 404, headers });
    // The unguessable token is the permission to download this one file; the bucket itself is private.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: file } = await supabaseAdmin
      .from('shared_files')
      .select('id,name,storage_path,download_count')
      .eq('token', params.token)
      .maybeSingle();
    if (!file) return new Response('Filen finns inte längre.', { status: 404, headers });

    const url = new URL(request.url);
    const visitorParam = url.searchParams.get('v');
    if (!visitorParam) {
      return new Response(bridgePage(params.token), { status: 200, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
    }

    const userAgent = request.headers.get('user-agent') ?? '';
    const adminBrowser = url.searchParams.get('a') === '1';
    if (!isAutomatedUserAgent(userAgent)) {
      const visitorId = ID_RE.test(visitorParam) && visitorParam !== 'noscript' ? visitorParam : `noscript${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
      const sessionParam = url.searchParams.get('s') ?? '';
      const city = request.headers.get('x-vercel-ip-city');
      await supabaseAdmin.from('visitor_events').insert({
        visitor_id: visitorId,
        session_id: ID_RE.test(sessionParam) ? sessionParam : visitorId,
        event_type: 'file_open',
        path: `/f/${params.token}`,
        label: `Öppnade fil: ${file.name}`.slice(0, 200),
        referrer: url.searchParams.get('r')?.slice(0, 500) || null,
        user_agent: userAgent.slice(0, 400),
        language: request.headers.get('accept-language')?.split(',')[0]?.slice(0, 32) ?? null,
        ip: clientIp(request.headers),
        metadata: {
          file_id: file.id,
          file_name: file.name,
          admin_browser: adminBrowser,
          download: url.searchParams.has('download'),
          _server_country: request.headers.get('x-vercel-ip-country'),
          _server_city: city ? decodeURIComponent(city) : null,
        },
      });
      if (!adminBrowser) {
        await supabaseAdmin
          .from('shared_files')
          .update({ download_count: file.download_count + 1, last_downloaded_at: new Date().toISOString() })
          .eq('id', file.id);
      }
    }

    // `download: true` saves under the stored ASCII name; Supabase double-encodes non-ASCII names passed here.
    const { data: signed, error } = await supabaseAdmin.storage
      .from(SHARED_FILES_BUCKET)
      .createSignedUrl(file.storage_path, 60 * 10, url.searchParams.has('download') ? { download: true } : undefined);
    if (error || !signed) return new Response('Filen kunde inte hämtas just nu.', { status: 502, headers });
    return new Response(null, { status: 302, headers: { ...headers, Location: signed.signedUrl } });
  } } },
});
