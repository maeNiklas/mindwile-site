import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { checkIsAdmin } from "@/lib/posts.functions";
import { listReplaySubscribers, listLiveRegistrations } from "@/lib/replay.functions";
import { Button } from '@/components/ui/button';

export const Route = createFileRoute("/_authenticated/admin/replays")({
  head: () => ({
    meta: [
      { title: "Admin — Anmälningar & replays | mindwile" },
      { name: 'description', content: 'Hantera Mindwiles Live-anmälningar och replay-prenumeranter.' },
      { property: 'og:title', content: 'Anmälningar och replays — Mindwile Admin' },
      { property: 'og:description', content: 'Mindwiles deltagare och replay-prenumeranter.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminReplays,
});

type Person = {
  email: string;
  name: string;
  company: string;
  first: string;
  last: string;
  lastActivity: string;
  regs: any[];
  subs: any[];
};

function AdminReplays() {
  const checkAdmin = useServerFn(checkIsAdmin);
  const listSubs = useServerFn(listReplaySubscribers);
  const listRegs = useServerFn(listLiveRegistrations);

  const adminQ = useQuery({ queryKey: ["is-admin"], queryFn: () => checkAdmin() });
  const subsQ = useQuery({
    queryKey: ["replay-subscribers"],
    queryFn: () => listSubs(),
    enabled: !!adminQ.data?.isAdmin,
  });
  const regsQ = useQuery({
    queryKey: ["live-registrations"],
    queryFn: () => listRegs(),
    enabled: !!adminQ.data?.isAdmin,
  });

  const subs = subsQ.data?.subscribers ?? [];
  const regs = regsQ.data?.registrations ?? [];
  const [open, setOpen] = useState<string | null>(null);

  const people = useMemo<Person[]>(() => {
    const map = new Map<string, Person>();
    const get = (email: string) => {
      const key = (email ?? "").trim().toLowerCase();
      let p = map.get(key);
      if (!p) {
        p = { email: key, name: "", company: "", first: "", last: "", lastActivity: "", regs: [], subs: [] };
        map.set(key, p);
      }
      return p;
    };
    for (const r of regs as any[]) {
      const p = get(r.email);
      p.regs.push(r);
      if (!p.first && r.first_name) p.first = r.first_name;
      if (!p.last && r.last_name) p.last = r.last_name;
      if (!p.company && r.company) p.company = r.company;
      if (!p.lastActivity || r.created_at > p.lastActivity) p.lastActivity = r.created_at;
    }
    for (const s of subs as any[]) {
      const p = get(s.email);
      p.subs.push(s);
      if (!p.lastActivity || s.created_at > p.lastActivity) p.lastActivity = s.created_at;
    }
    return [...map.values()]
      .map((p) => ({ ...p, name: [p.first, p.last].filter(Boolean).join(" ") }))
      .sort((a, b) => (a.lastActivity < b.lastActivity ? 1 : -1));
  }, [regs, subs]);

  function download(rows: (string | number | boolean | null)[][], name: string) {
    const csv = rows
      .map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportPeopleCsv() {
    download(
      [
        ["email", "first_name", "last_name", "company", "antal_anmalningar", "antal_replay_onskemal", "sessioner", "replays", "senaste_aktivitet"],
        ...people.map((p) => [
          p.email,
          p.first,
          p.last,
          p.company,
          p.regs.length,
          p.subs.length,
          p.regs.map((r) => `${r.session_title} (${r.session_iso})`).join(" | "),
          p.subs.map((s) => `${s.session_title} (${s.session_iso})`).join(" | "),
          p.lastActivity,
        ]),
      ],
      "personer.csv",
    );
  }

  const loading = subsQ.isLoading || regsQ.isLoading;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader admin />
      <section className="mx-auto max-w-5xl px-6 py-16">
        {adminQ.isLoading ? (
          <p className="text-muted-foreground">Laddar…</p>
        ) : !adminQ.data?.isAdmin ? (
          <p className="text-muted-foreground">Ditt konto saknar admin-behörighet.</p>
        ) : (
          <>
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <Eyebrow>Admin</Eyebrow>
                <h1 className="mt-4 text-4xl md:text-5xl">Personer</h1>
                <p className="mt-3 text-muted-foreground text-sm">
                  En rad per unik e-postadress. Klicka på en person för att se anmälningar och replay-önskemål.
                </p>
              </div>
              <div className="flex gap-3">
                <Link to="/admin" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">
                  Till nyheter
                </Link>
                <button
                  onClick={exportPeopleCsv}
                  disabled={people.length === 0}
                  className="rounded-full bg-ember text-white px-5 py-2 text-sm font-medium hover:brightness-95 disabled:opacity-40"
                >
                  Exportera CSV
                </button>
              </div>
            </div>

            {loading ? (
              <p className="mt-8 text-muted-foreground">Laddar…</p>
            ) : people.length === 0 ? (
              <p className="mt-8 text-muted-foreground">Inga personer än.</p>
            ) : (
              <ul className="mt-10 divide-y divide-border rounded-2xl border border-border overflow-hidden bg-card">
                {people.map((p) => {
                  const isOpen = open === p.email;
                  return (
                    <li key={p.email}>
                      <div className="w-full text-left flex flex-wrap items-center gap-4 p-5">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1"><Button variant="link" className="h-auto whitespace-normal p-0 text-left text-base font-normal text-foreground" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.email)}>{p.name || p.email}</Button></div>
                          <div className="text-sm text-muted-foreground truncate">
                            {p.email}
                            {p.company ? ` · ${p.company}` : ""}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-2 text-[11px] mono uppercase tracking-[0.14em]">
                            {p.regs.length > 0 && (
                              <span className="rounded-full bg-ember/10 text-ember px-2 py-0.5">
                                {p.regs.length} anmälningar
                              </span>
                            )}
                            {p.subs.length > 0 && (
                              <span className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
                                {p.subs.length} replays
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground shrink-0">
                          {p.lastActivity ? new Date(p.lastActivity).toLocaleDateString("sv-SE") : ""}
                        </div>
                        <Button variant="ghost" size="icon" aria-label={isOpen ? 'Dölj anmälningar' : 'Visa anmälningar'} aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.email)}>{isOpen ? "−" : "+"}</Button>
                      </div>

                      {isOpen && (
                        <div className="px-5 pb-6 -mt-1 grid gap-6 md:grid-cols-2">
                          <div>
                            <div className="mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                              Live-anmälningar
                            </div>
                            {p.regs.length === 0 ? (
                              <p className="mt-2 text-sm text-muted-foreground">Inga anmälningar.</p>
                            ) : (
                              <ul className="mt-3 space-y-2 text-sm">
                                {p.regs.map((r) => (
                                  <li key={r.id} className="rounded-xl border border-border p-3">
                                    <div>{r.session_title}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {r.session_iso}
                                      {r.all_sessions ? " · alla sessioner" : ""} ·{" "}
                                      {new Date(r.created_at).toLocaleDateString("sv-SE")}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                          <div>
                            <div className="mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                              Replay-önskemål
                            </div>
                            {p.subs.length === 0 ? (
                              <p className="mt-2 text-sm text-muted-foreground">Inga replay-önskemål.</p>
                            ) : (
                              <ul className="mt-3 space-y-2 text-sm">
                                {p.subs.map((s) => (
                                  <li key={s.id} className="rounded-xl border border-border p-3">
                                    <div>{s.session_title}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {s.session_iso} · {new Date(s.created_at).toLocaleDateString("sv-SE")}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}
