import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const interestSchema = z.object({
  name: z.string().trim().min(1, "Fyll i ditt namn").max(120),
  email: z.string().trim().email("Ogiltig e-postadress").max(254),
});

export type InterestInput = z.input<typeof interestSchema>;

export const submitMandagsleadsInterest = createServerFn({ method: "POST" })
  .inputValidator((input: InterestInput) => interestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [first, ...rest] = data.name.split(/\s+/);
    const { error } = await supabaseAdmin.from("form_submissions").insert({
      form: "mandagsleads_intresse",
      first_name: first,
      last_name: rest.join(" ") || null,
      email: data.email,
      page_path: "/mandagsleads",
      locale: "sv",
    });
    if (error) throw new Error("Kunde inte spara");
    return { ok: true as const };
  });
