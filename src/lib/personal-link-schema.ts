import { z } from 'zod';

export function personalDestination(value: string): string {
  const base = new URL('https://mindwile.com');
  const url = new URL(value.trim(), base);
  const presentation = url.hostname === 'presentation.mindwile.app';
  if (!['https:', 'http:'].includes(url.protocol) || !['mindwile.com', 'www.mindwile.com', 'presentation.mindwile.app'].includes(url.hostname) || (presentation && url.protocol !== 'https:') || url.username || url.password || url.port || !url.pathname.startsWith('/') || /^\/(admin|auth|l|api)(\/|$)/.test(url.pathname)) throw new Error('Välj en publik sida på mindwile.com eller https://presentation.mindwile.app.');
  url.searchParams.delete('mw_link');
  return presentation ? url.href : url.pathname + url.search + url.hash;
}

export function personalRedirectLocation(destination: string, token: string): string {
  const safeDestination = personalDestination(destination);
  const url = new URL(safeDestination, 'https://mindwile.com');
  url.searchParams.set('mw_link', personalTokenSchema.parse(token));
  return safeDestination.startsWith('https://') ? url.href : url.pathname + url.search + url.hash;
}

export const personalLinkSchema = z.object({
  person_name: z.string().trim().min(1, 'Ange personens namn.').max(150),
  email: z.union([z.string().trim().email().max(254), z.literal('')]).optional(),
  company: z.string().trim().max(150).optional(),
  destination: z.string().trim().min(1).max(1000).transform((v, ctx) => {
    try { return personalDestination(v); } catch { ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Välj en publik sida på mindwile.com eller https://presentation.mindwile.app.' }); return z.NEVER; }
  }),
});
export const personalTokenSchema = z.string().regex(/^([a-z0-9]{5}|[a-f0-9]{32})$/);

export function allowsPersonalAttribution(raw: string | null): boolean {
  if (raw === null) return true; // Defaults to accepted until the visitor opts out in the cookie dialog.
  try { return raw === 'all' || JSON.parse(raw || '{}').pers !== false; } catch { return true; }
}
export const personalLinkPages: { value: string; label: string }[] = [
  ['/', 'Startsida'], ['/for-vem/vd-grundare', 'För vem – VD och grundare'], ['/for-vem/saljchef', 'För vem – Säljchef och CCO'], ['/for-vem/specialist', 'För vem – Specialister och konsulter'], ['/for-vem/marknad-revops', 'För vem – Marknad och RevOps'],
  ['/erbjudande/saas', 'Erbjudande – SaaS-bolag'], ['/erbjudande/tjanster', 'Erbjudande – Tjänste- & konsultbolag'], ['/erbjudande/medtech', 'Erbjudande – MedTech'],
  ['/clay', 'Clay'], ['/clay-cources', 'Clay-kurser'], ['/konsultbolag', 'Konsultbolag (kampanj)'], ['/saas-saljchef', 'SaaS-säljchef (kampanj)'],
  ['/mandagsleads', 'Måndagsleads'], ['/sales-brain', 'Sales Brain'], ['/revgen7', 'Revgen7'], ['/teknologi', 'Teknologi'], ['/om-mindwile', 'Om Mindwile'], ['/historien', 'Historien'],
  ['/nyheter', 'Nyheter'], ['/live', 'Mindwile Live'], ['/webinar-outreach', 'Webinar outreach'], ['/lunch-learn', 'Lunch & Learn'], ['/boka', 'Boka'], ['/boka-mote', 'Boka möte'],
  ['/en', 'English – Home'], ['/en/clay', 'English – Clay'], ['/en/about', 'English – About'], ['/en/contact', 'English – Contact'],
  ['https://presentation.mindwile.app', 'Presentation (presentation.mindwile.app)'],
].map(([value, label]) => ({ value, label }));
