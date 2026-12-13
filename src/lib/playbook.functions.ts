import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const CLAY_WEBHOOK_URL =
  "https://api.clay.com/v3/sources/webhook/pull-in-data-from-a-webhook-179e6ee0-4cf8-412a-88dd-213549e16256";

const leadSchema = z.object({
  first_name: z.string().min(1).max(100),
  email: z.string().email().max(254),
  company: z.string().max(150).optional().nullable(),
});

export const submitPlaybookLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("playbook_leads").insert({
      first_name: data.first_name,
      email: data.email,
      company: data.company ?? null,
    });

    try {
      await fetch(CLAY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "playbook_download",
          ...data,
          submitted_at: new Date().toISOString(),
        }),
      });
    } catch {
      /* webhook failures must not block the download */
    }

    return { ok: !error };
  });
