import { createServerFn } from '@tanstack/react-start';
import { courseInterestSchema } from './course-interest-schema';

export const submitCourseInterest = createServerFn({ method: 'POST' })
  .inputValidator((input: { email: string }) => courseInterestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('form_submissions').insert({
      form: 'clay_cources_intresse',
      email: data.email,
      page_path: '/clay-cources',
      locale: 'sv',
    });
    if (error) throw new Error('Kunde inte spara ditt intresse. Försök igen.');
    return { ok: true };
  });