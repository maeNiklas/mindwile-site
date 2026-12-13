import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const CLAY_LEVELS = [
  { id: 'never', label: 'Aldrig använt', hint: 'Nyfiken, men inte testat än' },
  { id: 'beginner', label: 'Nybörjare', hint: 'Testat lite, byggt några tabeller' },
  { id: 'intermediate', label: 'Medel', hint: 'Har flöden igång, vill göra mer' },
  { id: 'expert', label: 'Expert', hint: 'Bygger avancerat, vill skala upp' },
] as const;

export const clayTalkSchema = z.object({
  email: z.string().trim().email().max(254),
  level: z.enum(['never', 'beginner', 'intermediate', 'expert']),
  message: z.string().trim().max(3000).optional().default(''),
});

export const submitClayTalk = createServerFn({ method: 'POST' })
  .inputValidator((input: { email: string; level: string; message?: string }) => clayTalkSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const label = CLAY_LEVELS.find((l) => l.id === data.level)?.label ?? data.level;
    const { error } = await supabaseAdmin.from('form_submissions').insert({
      form: 'clay_prata_med_oss',
      email: data.email,
      message: `Nivå i Clay: ${label}${data.message ? `\n\n${data.message}` : ''}`,
      page_path: '/clay',
      locale: 'sv',
    });
    if (error) throw new Error('Kunde inte skicka. Försök igen.');
    return { ok: true };
  });
