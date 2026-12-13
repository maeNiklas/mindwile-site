import { z } from 'zod';

export const sampleCompanyCount = 10;
export const sampleSchema = z.object({
  email: z.string().trim().email('Ange en giltig e-postadress.').max(254),
  website: z.string().max(0),
  locale: z.enum(['sv', 'en']),
});

export function sampleSubmission(data: z.infer<typeof sampleSchema>) {
  return {
    form: 'sample_intresse',
    email: data.email,
    message: `Önskar ${sampleCompanyCount} exempel på bolag med intents och signaler.`,
    locale: data.locale,
    page_path: data.locale === 'en' ? '/en/sample' : '/sample',
  };
}