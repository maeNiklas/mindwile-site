import { createFileRoute } from '@tanstack/react-router';

const SHARED_FILES_BUCKET = 'shared-files';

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
    // `download: true` saves under the stored ASCII name; Supabase double-encodes non-ASCII names passed here.
    const download = new URL(request.url).searchParams.has('download');
    const { data: signed, error } = await supabaseAdmin.storage
      .from(SHARED_FILES_BUCKET)
      .createSignedUrl(file.storage_path, 60 * 10, download ? { download: true } : undefined);
    if (error || !signed) return new Response('Filen kunde inte hämtas just nu.', { status: 502, headers });
    await supabaseAdmin
      .from('shared_files')
      .update({ download_count: file.download_count + 1, last_downloaded_at: new Date().toISOString() })
      .eq('id', file.id);
    return new Response(null, { status: 302, headers: { ...headers, Location: signed.signedUrl } });
  } } },
});
