import { z } from 'zod';

export function isSafeBannerLink(value: string) {
  if (value.startsWith('/')) return !value.startsWith('//') && !/[\\\s]/.test(value);
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
  } catch { return false; }
}

export const bannerSchema = z.object({
  enabled: z.boolean(),
  text: z.string().trim().max(500),
  link: z.string().trim().max(2000).refine(value => value === '' || isSafeBannerLink(value), 'Ange en sidlänk som /clay eller en fullständig https-adress.'),
}).refine(value => !value.enabled || (value.text.length > 0 && value.link.length > 0), 'Fyll i text och länk innan du aktiverar bannern.');

export type BannerSettings = z.infer<typeof bannerSchema>;
export const defaultBanner: BannerSettings = { enabled: false, text: '', link: '' };