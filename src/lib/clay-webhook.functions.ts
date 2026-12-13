import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const WEBHOOK_URL =
  "https://api.clay.com/v3/sources/webhook/pull-in-data-from-a-webhook-179e6ee0-4cf8-412a-88dd-213549e16256";

const payloadSchema = z.object({
  type: z.enum(["live_registration", "replay_notify"]),
  email: z.string().email().max(254),
  first_name: z.string().max(100).optional().nullable(),
  last_name: z.string().max(100).optional().nullable(),
  company: z.string().max(150).optional().nullable(),
  all_sessions: z.boolean().optional(),
  sessions: z
    .array(z.object({ iso: z.string().max(32), title: z.string().max(200) }))
    .max(50),
});

export const sendToClayWebhook = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => payloadSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          session_isos: data.sessions.map((s) => s.iso).join(", "),
          session_titles: data.sessions.map((s) => s.title).join(", "),
          submitted_at: new Date().toISOString(),
        }),
      });
      return { ok: res.ok };
    } catch {
      return { ok: false };
    }
  });
