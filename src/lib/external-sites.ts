/** Other sites allowed to send visits to mindwile.com with the /mw.js tracking script. */
export const TRACKED_SITES = ['gtmengineer.se'] as const;

/** The tracked site an Origin header belongs to (www. ignored), or null. */
export function trackedSiteForOrigin(origin: string | null): string | null {
  if (!origin) return null;
  try {
    const url = new URL(origin);
    if (url.protocol !== 'https:') return null;
    const host = url.hostname.replace(/^www\./, '');
    return (TRACKED_SITES as readonly string[]).includes(host) ? host : null;
  } catch {
    return null;
  }
}
