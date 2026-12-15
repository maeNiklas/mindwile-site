import { useState } from "react";

type Lang = "sv" | "en";
type Status = "idle" | "submitting" | "success" | "error";

const copy = {
  sv: {
    firstname: "Förnamn",
    lastname: "Efternamn",
    email: "Jobbmail",
    company: "Företag",
    phone: "Telefon",
    message: "Vad vill du prata om?",
    submit: "Skicka",
    submitting: "Skickar…",
    thanksEyebrow: "Tack",
    thanksTitle: "Vi har fått ditt meddelande.",
    thanksBody: "Vi återkommer så snart vi kan, oftast inom en arbetsdag.",
    error: "Något gick fel när meddelandet skulle skickas. Försök igen eller mejla oss på",
  },
  en: {
    firstname: "First name",
    lastname: "Last name",
    email: "Work email",
    company: "Company",
    phone: "Phone",
    message: "What would you like to talk about?",
    submit: "Send",
    submitting: "Sending…",
    thanksEyebrow: "Thank you",
    thanksTitle: "We've received your message.",
    thanksBody: "We'll get back to you as soon as we can, usually within one business day.",
    error: "Something went wrong when sending your message. Please try again or email us at",
  },
} as const;

/**
 * Contact form that saves to the form_submissions table, shown in admin under "Formulär".
 */
export function ContactForm({ lang = "sv" }: { lang?: Lang }) {
  const t = copy[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const { saveFormSubmission } = await import("@/lib/form-submissions.functions");
      const res = await saveFormSubmission({
        data: {
          form: lang === "en" ? "contact_en" : "kontakt",
          email: form.email.trim() || null,
          first_name: form.firstname.trim() || null,
          last_name: form.lastname.trim() || null,
          company: form.company.trim() || null,
          phone: form.phone.trim() || null,
          message: form.message.trim() || null,
          page_path: typeof window !== "undefined" ? window.location.pathname : null,
          locale: lang,
        },
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="p-2">
        <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">{t.thanksEyebrow}</div>
        <h3 className="mt-3 text-2xl leading-tight">{t.thanksTitle}</h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">{t.thanksBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} data-no-collect="true" className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.firstname} required value={form.firstname} onChange={update("firstname")} autoComplete="given-name" />
        <Field label={t.lastname} required value={form.lastname} onChange={update("lastname")} autoComplete="family-name" />
      </div>
      <Field label={t.email} type="email" required value={form.email} onChange={update("email")} autoComplete="email" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.company} required value={form.company} onChange={update("company")} autoComplete="organization" />
        <Field label={t.phone} type="tel" value={form.phone} onChange={update("phone")} autoComplete="tel" />
      </div>
      <label className="block">
        <span className="mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground">{t.message}</span>
        <textarea
          rows={4}
          value={form.message}
          onChange={update("message")}
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-ember focus:ring-2 focus:ring-ember/20 transition"
        />
      </label>

      {status === "error" && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          {t.error}{" "}
          <a className="underline" href="mailto:info@mindwile.com">info@mindwile.com</a>.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-ember text-white px-7 py-3 text-sm font-medium hover:bg-ember/90 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
        {label}
        {required && <span className="text-ember"> *</span>}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-ember focus:ring-2 focus:ring-ember/20 transition"
      />
    </label>
  );
}
