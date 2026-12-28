import { siteLanguagePairs } from '@/lib/site-language';

export const SITE_URL = 'https://mindwile.com';

/** Paths that should never get a canonical or language links (private or utility pages). */
const PRIVATE_RE = /^\/(admin|auth|f|l|s)(\/|$)/;

export function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

export function pageLanguage(path: string): 'sv' | 'en' {
  const p = normalizePath(path);
  // /clayback-2026 is written in English only.
  return p === '/en' || p.startsWith('/en/') || p === '/clayback-2026' ? 'en' : 'sv';
}

export function isPrivatePath(path: string): boolean {
  return PRIVATE_RE.test(normalizePath(path));
}

/** The Swedish and English versions of a page, if it has both. */
export function languageAlternates(path: string): { sv: string; en: string } | null {
  const p = normalizePath(path);
  const pair = siteLanguagePairs.find(([sv, en]) => p === sv || p === en);
  if (pair) return { sv: pair[0], en: pair[1] };
  const sv = p.match(/^\/nyheter\/([^/]+)$/);
  if (sv) return { sv: p, en: `/en/news/${sv[1]}` };
  const en = p.match(/^\/en\/news\/([^/]+)$/);
  if (en) return { sv: `/nyheter/${en[1]}`, en: p };
  return null;
}

/** Public pages listed in the sitemap, besides news posts. */
export const SITEMAP_PATHS = [
  '/', '/en',
  '/for-vem/vd-grundare', '/for-vem/saljchef', '/for-vem/specialist', '/for-vem/marknad-revops',
  '/en/for/ceo-founder', '/en/for/sales-leader', '/en/for/specialist', '/en/for/marketing-revops',
  '/erbjudande/saas', '/erbjudande/tjanster', '/erbjudande/medtech',
  '/en/offering/saas', '/en/offering/services', '/en/offering/medtech',
  '/clay', '/en/clay', '/varfor-clay', '/clayback-2026',
  '/gtm-engineers', '/en/gtm-engineers', '/jobba-som-gtm-engineer', '/en/work-as-gtm-engineer',
  '/sample', '/en/sample',
  '/om-mindwile', '/en/about', '/historien', '/en/history',
  '/boka', '/en/contact',
  '/teknologi', '/en/technology', '/revgen7', '/en/revgen7',
  '/live', '/en/live',
  '/lunch-learn', '/en/lunch-learn', '/lunch-learn/ansok', '/en/lunch-learn/apply',
  '/nyheter', '/en/news',
] as const;

function escapeXml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function buildSitemap(entries: { path: string; lastmod?: string }[]): string {
  const urls = entries.map(({ path, lastmod }) => {
    const alt = languageAlternates(path);
    const links = alt
      ? [
          `    <xhtml:link rel="alternate" hreflang="sv" href="${escapeXml(SITE_URL + (alt.sv === '/' ? '/' : alt.sv))}"/>`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(SITE_URL + alt.en)}"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE_URL + (alt.sv === '/' ? '/' : alt.sv))}"/>`,
        ].join('\n') + '\n'
      : '';
    const loc = SITE_URL + (path === '/' ? '/' : path);
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${links}  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
