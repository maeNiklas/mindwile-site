import { createFileRoute } from '@tanstack/react-router';
import { trackedSiteForOrigin } from '@/lib/external-sites';
import { recordVisitorEvent, visitorEventSchema } from '@/lib/visitor-record';

function cors(origin: string | null): Record<string, string> {
  return origin && trackedSiteForOrigin(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
    : { Vary: 'Origin' };
}

/** Collects visits from other sites that load https://mindwile.com/mw.js. */
export const Route = createFileRoute('/api/e')({
  server: { handlers: {
    OPTIONS: async ({ request }) => new Response(null, { status: 204, headers: cors(request.headers.get('origin')) }),
    POST: async ({ request }) => {
      const origin = request.headers.get('origin');
      const site = trackedSiteForOrigin(origin);
      const headers = { ...cors(origin), 'Cache-Control': 'no-store' };
      if (!site) return new Response(null, { status: 403, headers });
      let body: unknown;
      try {
        body = JSON.parse((await request.text()).slice(0, 8000));
      } catch {
        return new Response(null, { status: 400, headers });
      }
      const parsed = visitorEventSchema.omit({ personal_token: true }).safeParse(body);
      if (!parsed.success) return new Response(null, { status: 400, headers });
      const data = parsed.data;
      // Store the site in the path so its pages are told apart from mindwile.com pages in admin.
      const path = `${site}${(data.path ?? '/').startsWith('/') ? '' : '/'}${data.path ?? '/'}`.slice(0, 300);
      const email = data.event_type === 'form_submit' || data.event_type === 'identify' ? data.email : null;
      await recordVisitorEvent({ ...data, path, email, metadata: { ...data.metadata, site } }, request);
      return new Response(null, { status: 204, headers });
    },
  } },
});
