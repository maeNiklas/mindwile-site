import { z } from 'zod';

export type GtmEngineerKind = 'company' | 'consultant';
export const gtmEngineerForms = { company: 'gtm_engineer_hyra', consultant: 'gtm_engineer_konsult' } as const;
export const gtmEngineerPaths = {
  company: { sv: '/gtm-engineers/hyra', en: '/en/gtm-engineers/hire' },
  consultant: { sv: '/gtm-engineers/konsult', en: '/en/gtm-engineers/consultant' },
} as const;

const text = (max: number) => z.string().trim().max(max);
export const gtmEngineerSchema = z.object({
  kind: z.enum(['company', 'consultant']),
  locale: z.enum(['sv', 'en']),
  firstName: text(80).min(1, 'Ange ditt förnamn.'),
  lastName: text(80).min(1, 'Ange ditt efternamn.'),
  email: z.string().trim().email('Ange en giltig e-postadress.').max(254),
  phone: text(40),
  company: text(120),
  jobTitle: text(120),
  linkedinUrl: text(500).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' || url.protocol === 'http:';
    } catch { return false; }
  }, 'Ange en giltig LinkedIn-URL med https://.').default(''),
  message: text(2000).min(1, 'Skriv några rader.'),
  website: z.string().max(0),
}).superRefine((d, ctx) => {
  if (d.kind === 'company' && !d.company) ctx.addIssue({ code: 'custom', path: ['company'], message: 'Ange bolagets namn.' });
});
export type GtmEngineerInput = z.infer<typeof gtmEngineerSchema>;

export function gtmEngineerSubmission(d: GtmEngineerInput) {
  return {
    form: gtmEngineerForms[d.kind],
    first_name: d.firstName,
    last_name: d.lastName,
    email: d.email,
    phone: d.phone || null,
    company: d.company || null,
    job_title: d.jobTitle || null,
    message: d.linkedinUrl ? `${d.message}\n\nLinkedIn: ${d.linkedinUrl}` : d.message,
    locale: d.locale,
    page_path: gtmEngineerPaths[d.kind][d.locale],
  };
}
