import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { listFormSubmissions } from "@/lib/form-submissions-admin.functions";
import { Button } from '@/components/ui/button';

export const Route = createFileRoute("/_authenticated/admin/formular")({
  head: () => ({
    meta: [
      { title: "Admin — Formulärsvar | mindwile" },
      { name: "description", content: "Hantera inkomna intresseanmälningar och formulärsvar hos Mindwile." },
      { property: "og:title", content: "Formulärsvar — Mindwile Admin" },
      { property: "og:description", content: "Inkomna intresseanmälningar och formulärsvar hos Mindwile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminForms,
});

const FORM_LABELS: Record<string, string> = {
  kontakt: "Kontakt / Boka (sv)",
  contact_en: "Contact / Book (en)",
  lunch_learn_ansokan: "Lunch & Learn (sv)",
  lunch_learn_application_en: "Lunch & Learn (en)",
  mandagsleads_intresse: "Måndagsleads – intresse",
  clay_cources_intresse: "Clay-Cources – fler kurser",
  sample_intresse: "Sample – 10 företagsexempel",
  gtm_engineer_hyra: "GTM Engineers – hyra",
  gtm_engineer_konsult: "GTM Engineers – bli konsult",
};

function AdminForms() {
  const list = useServerFn(listFormSubmissions);
  const q = useQuery({ queryKey: ["admin-form-submissions"], queryFn: () => list() });
  const [openId, setOpenId] = useState<string | null>(null);

  const rows = q.data?.submissions ?? [];

  function exportCsv() {
    const header = [
      "datum",
      "formular",
      "fornamn",
      "efternamn",
      "epost",
      "foretag",
      "telefon",
      "roll",
      "meddelande",
    ];
    const lines = rows.map((r) =>
      [
        r.created_at,
        r.form,
        r.first_name ?? "",
        r.last_name ?? "",
        r.email ?? "",
        r.company ?? "",
        r.phone ?? "",
        r.job_title ?? "",
        (r.message ?? "").replace(/\s+/g, " "),
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formularsvar.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader admin />
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <Eyebrow>Admin</Eyebrow>
            <h1 className="mt-4 text-4xl md:text-5xl">Formulärsvar</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Alla inskickade formulär.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">
              Till nyheter
            </Link>
            <button
              onClick={exportCsv}
              className="rounded-full bg-ember text-white px-5 py-2 text-sm font-medium hover:brightness-95"
            >
              Exportera CSV
            </button>
          </div>
        </div>

        {q.isLoading ? (
          <p className="mt-8 text-muted-foreground">Laddar…</p>
        ) : q.error ? (
          <p className="mt-8 text-red-600">Kunde inte hämta svaren.</p>
        ) : rows.length === 0 ? (
          <p className="mt-8 text-muted-foreground">Inga formulärsvar sparade än.</p>
        ) : (
          <ul className="mt-10 divide-y divide-border rounded-2xl border border-border overflow-hidden bg-card">
            {rows.map((r) => (
              <li key={r.id} className="p-5">
                <div className="w-full text-left">
                  <div className="flex items-center gap-3 mono text-[11px] tracking-[0.14em] uppercase">
                    <span className="text-ember">{FORM_LABELS[r.form] ?? r.form}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">
                      {new Date(r.created_at).toLocaleString("sv-SE")}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1 text-lg">
                    <Button variant="link" className="h-auto whitespace-normal p-0 text-left text-lg font-normal text-foreground" aria-expanded={openId === r.id} onClick={() => setOpenId(openId === r.id ? null : r.id)}>{[r.first_name, r.last_name].filter(Boolean).join(" ") || r.email || "Okänd"}</Button>

                    {r.company && <span className="text-muted-foreground"> · {r.company}</span>}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{r.email ?? "—"}</div>
                </div>

                {openId === r.id && (
                  <dl className="mt-4 grid gap-2 rounded-xl bg-muted/50 p-4 text-sm sm:grid-cols-2">
                    <Row label="Telefon" value={r.phone} />
                    <Row label="Roll" value={r.job_title} />
                    <Row label="Sida" value={r.page_path} />
                    <Row label="Språk" value={r.locale} />
                    <Row label="Felmeddelande" value={r.error} />
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-muted-foreground">Meddelande</dt>
                      <dd className="mt-1 whitespace-pre-wrap">{r.message || "—"}</dd>
                    </div>
                  </dl>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5">{value || "—"}</dd>
    </div>
  );
}
