import { createServerFn } from '@tanstack/react-start';
import { gtmEngineerSchema, gtmEngineerSubmission } from './gtm-engineer-schema';

export const submitGtmEngineer = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => gtmEngineerSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const row = gtmEngineerSubmission(data);
    const recent = await supabaseAdmin.from('form_submissions').select('id').eq('form', row.form)
      .ilike('email', data.email.replaceAll('%', '').replaceAll('_', '\\_'))
      .gte('created_at', new Date(Date.now() - 5 * 60 * 1000).toISOString()).limit(1);
    if (recent.error) throw new Error('Kunde inte spara formuläret.');
    if (recent.data?.length) return { ok: true };
    const { data: saved, error } = await supabaseAdmin.from('form_submissions').insert(row).select('id').single();
    if (error || !saved) throw new Error('Kunde inte spara formuläret.');
    try {
      const { sendTemplateEmail } = await import('@/lib/email-templates/send-email');
      await sendTemplateEmail('gtm-engineer-notification', 'niklas@mindwile.com', {
        templateData: {
          kind: data.kind, name: `${data.firstName} ${data.lastName}`, email: data.email, phone: data.phone,
          company: data.company, jobTitle: data.jobTitle, message: row.message,
        },
        idempotencyKey: `gtm-engineer-notification-${saved.id}`,
        replyTo: data.email,
      });
    } catch {
      console.error('GTM Engineer owner notification failed; request is saved.');
    }
    return { ok: true };
  });
