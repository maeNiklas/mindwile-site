import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ReplayNotify({
  sessionIso,
  sessionTitle,
  allSessions,
  lang = 'sv',
}: {
  sessionIso: string;
  sessionTitle: string;
  allSessions?: { iso: string; title: string }[];
  lang?: 'sv' | 'en';
}) {
  const en = lang === 'en';
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [wantsAll, setWantsAll] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value) || value.length > 254) {
      setState("error");
      setMessage(en ? 'Enter a valid email address.' : "Ange en giltig e-postadress.");
      return;
    }
    setState("saving");
    const targets =
      wantsAll && allSessions?.length
        ? allSessions
        : [{ iso: sessionIso, title: sessionTitle }];
    const { error } = await supabase.from("replay_subscribers").insert(
      targets.map((t) => ({
        email: value,
        session_iso: t.iso,
        session_title: t.title.slice(0, 200),
      })),
    );
    if (error && error.code !== "23505") {
      setState("error");
      setMessage(en ? 'Something went wrong. Please try again.' : "Något gick fel. Försök igen.");
      return;
    }
    try {
      const { sendToClayWebhook } = await import("@/lib/clay-webhook.functions");
      await sendToClayWebhook({
        data: {
          type: "replay_notify",
          email: value,
          sessions: targets.map((t) => ({
            iso: t.iso,
            title: t.title.slice(0, 200),
          })),
        },
      });
    } catch {
      /* webhook får inte blockera prenumerationen */
    }
    setState("done");
    setMessage(
      en ? (wantsAll ? 'We will email you when replays are published.' : 'We will email you when this replay is available.') : wantsAll
        ? "Klart – du får mejl när replays publiceras."
        : "Klart – du får ett mejl när replayen finns här.",
    );
  }

  if (state === "done") {
    return (
      <p className="mt-3 text-xs text-ink/60">{message}</p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 ml-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink/60 underline underline-offset-4 hover:text-ember transition"
      >
        {en ? 'Notify me when the replay is available' : 'Notifiera mig när replayen finns'}
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="mt-3 flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor={`replay-email-${sessionIso}`}>
        {en ? 'Email address for replay notifications' : 'E-postadress för replay-notis'}
      </label>
      <input
        id={`replay-email-${sessionIso}`}
        type="email"
        required
        maxLength={254}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={en ? 'you@example.com' : 'din@epost.se'}
        className="rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs outline-none focus:border-ember"
      />
      <button
        type="submit"
        disabled={state === "saving"}
        className="rounded-full bg-ink text-white px-4 py-1.5 text-xs font-medium hover:bg-ink/90 transition disabled:opacity-50"
      >
        {state === "saving" ? (en ? 'Saving…' : "Sparar…") : (en ? 'Notify me' : "Notifiera mig")}
      </button>
      {allSessions && allSessions.length > 0 && (
        <label className="flex w-full items-center gap-2 text-xs text-ink/70 cursor-pointer">
          <input
            type="checkbox"
            checked={wantsAll}
            onChange={(e) => setWantsAll(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#e2542c]"
          />
          {en ? 'Send me replays for all sessions' : 'Skicka replay för alla sessioner'}
        </label>
      )}
      {state === "error" && (
        <span className="text-xs text-ember">{message}</span>
      )}
    </form>
  );
}
