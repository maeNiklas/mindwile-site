import { createServerFn } from '@tanstack/react-start';
import { sampleSchema, sampleSubmission } from './sample-schema';

export const submitSample = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => sampleSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const recent = await supabaseAdmin.from('form_submissions').select('id').eq('form', 'sample_intresse')
      .ilike('email', data.email.replaceAll('%', '').replaceAll('_', '\\_'))
      .gte('created_at', new Date(Date.now() - 15 * 60 * 1000).toISOString()).limit(1);
    if (recent.error) throw new Error('Kunde inte spara din anmälan.');
    if (recent.data?.length) return { ok: true };
    const { data: row, error } = await supabaseAdmin.from('form_submissions')
      .insert(sampleSubmission(data)).select('id').single();
    if (error || !row) throw new Error('Kunde inte spara din anmälan.');
    try {
      const { sendTemplateEmail } = await import('@/lib/email-templates/send-email');
      await sendTemplateEmail('sample-notification', 'niklas@mindwile.com', {
        templateData: { name: '', email: data.email, company: '' },
        idempotencyKey: `sample-notification-${row.id}`,
        replyTo: data.email,
      });
    } catch {
      // The saved request remains available even when email delivery fails.
      console.error('Sample owner notification failed; request is saved.');
    }
    return { ok: true };
  });