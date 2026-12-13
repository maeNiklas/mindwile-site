import { createServerFn } from "@tanstack/react-start";
import { generateText, Output } from "ai";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const Input = z.object({
  title: z.string().default(""),
  excerpt: z.string().default(""),
  tag: z.string().default(""),
  date: z.string().default(""),
  body: z.string().default(""),
});

const Result = z.object({
  title: z.string(),
  excerpt: z.string(),
  tag: z.string(),
  date: z.string(),
  body: z.string(),
});

export const translatePost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => Input.parse(data))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("AI är inte konfigurerad.");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key);

    try {
      const { output } = await generateText({
        model: gateway("openai/gpt-5.5"),
        output: Output.object({ schema: Result }),
        system:
          "Du är en professionell översättare för B2B-marknadsföringstext. Översätt från svenska till naturlig, idiomatisk brittisk engelska. " +
          "Behåll exakt samma markdown-formatering, radbrytningar, tomma rader mellan stycken, rubriker (##, ###), fet/kursiv och listor. " +
          "Behåll produktnamn och varumärken (mindwile, Clay, SHAPE™, CRM) oöversatta. " +
          "Datumfältet ska översättas till engelskt format, t.ex. '1 juli 2026' -> '1 July 2026'. " +
          "Om ett fält är tomt, returnera tom sträng. Lägg inte till egen text.",
        prompt: JSON.stringify(data),
      });
      return output;
    } catch (e: any) {
      const status = e?.statusCode ?? e?.status;
      if (status === 429) throw new Error("För många förfrågningar, försök igen om en stund.");
      if (status === 402) throw new Error("AI-krediterna är slut. Fyll på i Settings → Plans & credits.");
      throw new Error(e?.message ?? "Översättningen misslyckades.");
    }
  });
