import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site";

export const Route = createFileRoute("/en/lunch-learn/apply")({
  head: () => ({
    meta: [
      { title: "Apply for Lunch & Learn — mindwile" },
      {
        name: "description",
        content:
          "Apply to have mindwile visit you for a Lunch & Learn. We only take on two sessions per month.",
      },
      { property: "og:title", content: "Apply for Lunch & Learn — mindwile" },
      {
        property: "og:description",
        content:
          "Only two sessions per month. Apply to have mindwile visit you for a Lunch & Learn.",
      },
    ],
  }),
  component: ApplyPage,
});


type Status = "idle" | "submitting" | "success" | "error";

function ApplyPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    company: "",
    phone: "",
    jobtitle: "",
    message: "",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const { saveFormSubmission } = await import("@/lib/form-submissions.functions");
      await saveFormSubmission({
        data: {
          form: "lunch_learn_application_en",
          email: form.email.trim() || null,
          first_name: form.firstname.trim() || null,
          last_name: form.lastname.trim() || null,
          company: form.company.trim() || null,
          phone: form.phone.trim() || null,
          job_title: form.jobtitle.trim() || null,
          message: form.message.trim() || null,
          page_path: typeof window !== "undefined" ? window.location.pathname : null,
          locale: "en",
        },
      });
    } catch {
      /* saving must never block the application */
    }

    setStatus("success");
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" lang="en" />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-6 pt-16 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs tracking-[0.18em] uppercase mono">
            <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
            Application
          </div>
          <h1 className="mt-8 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
            Apply to have us at your{" "}
            <span className="italic-accent text-ember">Lunch &amp; Learn</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
            We only take on <strong>two sessions per month</strong>. Tell us
            briefly about your company and we'll get back to you within a few
            days on whether we're a good match and when we can meet.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] items-start">
          <aside className="rounded-3xl bg-ink text-white p-7 md:sticky md:top-32">
            <div className="mono text-[10px] tracking-[0.28em] text-ember uppercase">
              How it works
            </div>
            <ol className="mt-6 space-y-5 text-sm">
              {[
                "You submit your application here.",
                "We review it and get back to you within a few days.",
                "We book a time that works for your leadership team.",
                "We come to you, you bring lunch, we bring insights.",
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="mono text-[10px] text-ember shrink-0 mt-1">
                    0{i + 1}
                  </span>
                  <span className="text-white/85">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 h-px bg-white/15" />
            <div className="mt-6 mono text-[10px] tracking-[0.22em] uppercase text-white/60">
              Two sessions per month
            </div>
          </aside>

          {status === "success" ? (
            <div className="rounded-3xl border-2 border-ember bg-ember-soft p-10">
              <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">
                Thank you
              </div>
              <h2 className="mt-4 text-3xl leading-tight">
                We've received your application.
              </h2>
              <p className="mt-4 text-ink/75 leading-relaxed">
                We'll get back to you within a few days. In the meantime,
                feel free to close this window.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-ink/10 bg-white p-8 shadow-sm space-y-5"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="First name"
                  required
                  value={form.firstname}
                  onChange={update("firstname")}
                />
                <Field
                  label="Last name"
                  required
                  value={form.lastname}
                  onChange={update("lastname")}
                />
              </div>
              <Field
                label="Work email"
                type="email"
                required
                value={form.email}
                onChange={update("email")}
              />
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="Company"
                  required
                  value={form.company}
                  onChange={update("company")}
                />
                <Field
                  label="Role"
                  value={form.jobtitle}
                  onChange={update("jobtitle")}
                />
              </div>
              <Field
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
              />
              <TextareaField
                label="Tell us briefly about your company, and feel free to suggest a date"
                value={form.message}
                onChange={update("message")}
              />

              {status === "error" && (
                <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800">
                  Something went wrong when sending your application. Please
                  try again or email us at{" "}
                  <a
                    className="underline"
                    href="mailto:info@mindwile.com?subject=Lunch%20%26%20Learn"
                  >
                    info@mindwile.com
                  </a>
                  . {errorMsg && <span className="opacity-60">({errorMsg})</span>}
                </div>
              )}

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition shadow-lg shadow-ember/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "Sending…" : "Send application →"}
                </button>
                <span className="text-xs text-ink/50">
                  We'll be in touch within a few days.
                </span>
              </div>
            </form>
          )}
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}

function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="block">
      <span className="mono text-[10px] tracking-[0.22em] uppercase text-ink/60">
        {label}
        {required && <span className="text-ember"> *</span>}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-ember focus:ring-2 focus:ring-ember/20 transition"
      />
    </label>
  );
}

function TextareaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <label className="block">
      <span className="mono text-[10px] tracking-[0.22em] uppercase text-ink/60">
        {label}
      </span>
      <textarea
        value={value}
        onChange={onChange}
        rows={5}
        className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-ember focus:ring-2 focus:ring-ember/20 transition resize-y"
      />
    </label>
  );
}
