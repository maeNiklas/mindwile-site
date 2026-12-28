import { createFileRoute } from '@tanstack/react-router';
import { createClient } from '@supabase/supabase-js';
import { SITEMAP_PATHS, buildSitemap } from '@/lib/seo';

export const Route = createFileRoute('/sitemap.xml')({
  server: { handlers: { GET: async () => {
    const entries: { path: string; lastmod?: string }[] = SITEMAP_PATHS.map((path) => ({ path }));
    try {
      const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
        auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      });
      const { data } = await supabase
        .from('posts')
        .select('slug, updated_at, external_url')
        .eq('published', true);
      for (const p of data ?? []) {
        if (!p.slug || p.external_url) continue;
        const lastmod = p.updated_at ? String(p.updated_at).slice(0, 10) : undefined;
        entries.push({ path: `/nyheter/${p.slug}`, lastmod }, { path: `/en/news/${p.slug}`, lastmod });
      }
    } catch {
      // Serve the static pages even if the posts cannot be read.
    }
    return new Response(buildSitemap(entries), {
      headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' },
    });
  } } },
});
