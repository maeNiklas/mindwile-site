import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { interestSchema, submitMandagsleadsInterest } from "@/lib/interest.functions";

const EMPTY = { name: "", email: "" };

export function InterestForm({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const en = lang === 'en';
  const submit = useServerFn(submitMandagsleadsInterest);
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = interestSchema.safeParse(v);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= en ? (i.path[0] === 'name' ? 'Enter your name.' : 'Enter a valid email address.') : i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("sending");
    try {
      await submit({ data: v });
      setState("done");
      setV(EMPTY);
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center">
        <div className="font-serif italic text-4xl text-ember">{en ? 'Thank you!' : 'Tack!'}</div>
        <p className="mt-4 text-muted-foreground">{en ? 'We will get in touch shortly with a sample of your Monday lead brief.' : 'Vi hör av oss inom kort med ett exempel på ert måndagsunderlag.'}</p>
      </div>
    );
  }

  const field = (k: keyof typeof EMPTY, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <Label htmlFor={`if-${k}`}>{label}</Label>
      <Input id={`if-${k}`} value={v[k]} onChange={set(k)} className="mt-2 h-11 bg-background" {...props} />
      {errors[k] && <p className="mt-1 text-xs text-hot">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card p-8 md:p-10 shadow-sm space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", en ? 'Name *' : "Namn *", { autoComplete: "name" })}
        {field("email", en ? 'Email address *' : "E-postadress *", { type: "email", autoComplete: "email" })}
      </div>
      {state === "error" && <p className="text-sm text-hot">{en ? 'Something went wrong. Please try again shortly.' : 'Något gick fel. Försök igen om en stund.'}</p>}
      <Button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-primary-foreground hover:brightness-95 transition disabled:opacity-60"
      >
        {state === "sending" ? (en ? 'Sending…' : "Skickar…") : (en ? 'I am interested →' : "Jag är intresserad →")}
      </Button>
    </form>
  );
}
