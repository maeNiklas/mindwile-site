import { createServerFn } from "@tanstack/react-start";

export type FormSubmissionPayload = {
  form: string;
  email?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  company?: string | null;
  phone?: string | null;
  job_title?: string | null;
  message?: string | null;
  page_path?: string | null;
  locale?: string | null;
  delivered_to_hubspot?: boolean;
  error?: string | null;
};

export const saveFormSubmission = createServerFn({ method: "POST" })
  .inputValidator((data: FormSubmissionPayload) => data)
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: row, error } = await supabaseAdmin
        .from("form_submissions")
        .insert({
          form: data.form.slice(0, 64),
          email: data.email?.slice(0, 254) ?? null,
          first_name: data.first_name?.slice(0, 120) ?? null,
          last_name: data.last_name?.slice(0, 120) ?? null,
          company: data.company?.slice(0, 200) ?? null,
          phone: data.phone?.slice(0, 64) ?? null,
          job_title: data.job_title?.slice(0, 200) ?? null,
          message: data.message?.slice(0, 5000) ?? null,
          page_path: data.page_path?.slice(0, 300) ?? null,
          locale: data.locale?.slice(0, 8) ?? null,
          delivered_to_hubspot: data.delivered_to_hubspot ?? false,
          error: data.error?.slice(0, 500) ?? null,
        })
        .select("id")
        .single();
      if (error) return { ok: false as const, id: null };
      return { ok: true as const, id: row.id as string };
    } catch {
      return { ok: false as const, id: null };
    }
  });

export const markFormSubmissionDelivered = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string; delivered: boolean; error?: string | null }) => data)
  .handler(async ({ data }) => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      await supabaseAdmin
        .from("form_submissions")
        .update({
          delivered_to_hubspot: data.delivered,
          error: data.error?.slice(0, 500) ?? null,
        })
        .eq("id", data.id);
      return { ok: true as const };
    } catch {
      return { ok: false as const };
    }
  });
