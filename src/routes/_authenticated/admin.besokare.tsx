import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { listVisitorEvents, getVisitorStatistics, getVisitorJourney, getVisitorIdentities, type VisitorEvent } from "@/lib/visitors.functions";
import { visitorFlowFilterSchema } from "@/lib/visitor-flow-filter";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { sv } from "date-fns/locale";
import { classifyVisitor as classify, onlyRealVisitors, visitorSource } from "@/lib/visitor-statistics";
import { identifyVisitor } from "@/lib/visitor-identity";
import { contactHistories } from "@/lib/visitor-history";
import { VisitorChart } from "@/components/visitor-chart";
import { VisitorFlowChart } from "@/components/visitor-flow-chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export const Route = createFileRoute("/_authenticated/admin/besokare")({
  validateSearch: (search: Record<string, unknown>): { flowFrom?: string; flowTo?: string } => {
    const parsed = visitorFlowFilterSchema.safeParse({ from: search.flowFrom, to: search.flowTo });
    return parsed.success ? { flowFrom: parsed.data.from, flowTo: parsed.data.to } : {};
  },
  head: () => ({
    meta: [
      { title: "Admin — Besökare | mindwile" },
      { name: "description", content: "Mindwiles besöksstatistik med dagliga riktiga besökare under de senaste 30 dagarna." },
      { property: "og:title", content: "Besöksstatistik — Mindwile Admin" },
      { property: "og:description", content: "Besöksstatistik och daglig utveckling för Mindwile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminVisitors,
});

type Visitor = {
  visitorId: string;
  visitorIds: string[];
  first: string;
  last: string;
  emails: string[];
  events: VisitorEvent[];
  sessions: { sessionId: string; events: VisitorEvent[] }[];
  pages: string[];
  clicks: number;
  forms: number;
  device: string;
  referrer: string | null;
  ips: string[];
  kind: "admin" | "bot" | "human";
  kindReason: string;
};

function deviceFrom(ua: string | null): string {
  if (!ua) return "Okänd enhet";
  if (/iphone|android.*mobile|mobile/i.test(ua)) return "Mobil";
  if (/ipad|tablet/i.test(ua)) return "Surfplatta";
  return "Dator";
}

function fmt(iso: string) {
  return new Date(iso).toLocaleString("sv-SE", { dateStyle: "short", timeStyle: "short" });
}

function group(events: VisitorEvent[]): Visitor[] {
  const visitors: Visitor[] = [];
  for (const { visitorIds, events: sorted } of contactHistories(events)) {
    const first = sorted[0];
    const last = sorted.at(-1);
    const visitorId = visitorIds[0];
    if (!first || !last || !visitorId) continue;
    // Browser session ids can persist for days; split visits after 30 minutes of inactivity.
    const bySession = new Map<string, VisitorEvent[]>();
    const lastAt = new Map<string, { key: string; at: number }>();
    for (const e of sorted) {
      const base = `${e.visitor_id}:${e.session_id}`;
      const at = new Date(e.created_at).getTime();
      const prev = lastAt.get(base);
      const sessionKey = prev && at - prev.at <= 30 * 60 * 1000 ? prev.key : `${base}:${e.created_at}`;
      lastAt.set(base, { key: sessionKey, at });
      const s = bySession.get(sessionKey) ?? [];
      s.push(e);
      bySession.set(sessionKey, s);
    }
    visitors.push({
      visitorId,
      visitorIds,
      first: first.created_at,
      last: last.created_at,
      emails: Array.from(new Set(sorted.map((e) => e.email?.trim().toLowerCase()).filter(Boolean) as string[])),
      events: sorted,
      sessions: Array.from(bySession, ([sessionId, evs]) => ({ sessionId, events: evs })).reverse(),
      pages: Array.from(new Set(sorted.filter((e) => e.event_type === "pageview").map((e) => e.path ?? "/"))),
      clicks: sorted.filter((e) => e.event_type === "click").length,
      forms: sorted.filter((e) => e.event_type === "form_submit" || e.event_type === "identify").length,
      device: deviceFrom(first.user_agent),
      referrer: sorted.find((e) => e.referrer)?.referrer ?? null,
      ips: Array.from(new Set(sorted.map((e) => e.ip).filter(Boolean) as string[])),
      ...(() => {
        const c = classify(sorted);
        return { kind: c.kind, kindReason: c.reason };
      })(),
    });
  }
  return visitors.sort((a, b) => b.last.localeCompare(a.last));
}

const typeLabel: Record<string, string> = {
  pageview: "Sidvisning",
  click: "Klick",
  form_submit: "Formulär",
  identify: "Identifierad",
};

function AdminVisitors() {
  const fetchEvents = useServerFn(listVisitorEvents);
  const q = useQuery({ queryKey: ["visitor-events"], queryFn: () => fetchEvents() });
  const fetchStatistics = useServerFn(getVisitorStatistics);
  const statistics = useQuery({ queryKey: ["visitor-statistics-30-days"], queryFn: () => fetchStatistics() });
  const [open, setOpen] = useState<string | null>(null);
  const [onlyIdentified, setOnlyIdentified] = useState(false);
  const [source, setSource] = useState("all");
  const { flowFrom, flowTo } = Route.useSearch();
  const navigate = Route.useNavigate();
  const fetchJourney = useServerFn(getVisitorJourney);
  const customDates = Boolean(flowFrom && flowTo);
  const journey = useQuery({
    queryKey: ["visitor-journey", flowFrom, flowTo, source],
    queryFn: () => fetchJourney({ data: { from: flowFrom, to: flowTo, source: source === "all" ? undefined : source } }),
    enabled: customDates,
  });
  const fromDate = flowFrom ?? statistics.data?.days[0]?.date;
  const toDate = flowTo ?? statistics.data?.days.at(-1)?.date;
  const selectDate = (field: "from" | "to", date: Date) => {
    const value = format(date, "yyyy-MM-dd");
    const from = field === "from" ? value : fromDate ?? value;
    const to = field === "to" ? value : toDate ?? value;
    void navigate({ search: { flowFrom: from > to ? value : from, flowTo: from > to ? value : to }, replace: true, resetScroll: false });
  };
  const selectedSource = statistics.data?.sources.find((s) => s.source === source);
  const chartData = statistics.data && source !== "all" ? {
    ...statistics.data,
    days: selectedSource?.days ?? statistics.data.days.map((day) => ({ ...day, visitors: 0 })),
    uniqueVisitors: selectedSource?.uniqueVisitors ?? 0,
  } : statistics.data;

  const visitors = useMemo(() => onlyRealVisitors(group(q.data?.events ?? [])), [q.data]);
  const fetchIdentities = useServerFn(getVisitorIdentities);
  const allIps = useMemo(() => Array.from(new Set(visitors.filter((v) => v.kind === "human").flatMap((v) => v.ips))), [visitors]);
  const identities = useQuery({
    queryKey: ["visitor-identities", allIps.length],
    queryFn: () => fetchIdentities({ data: { ips: allIps } }),
    enabled: visitors.length > 0,
  });
  let shown = onlyIdentified ? visitors.filter((v) => v.emails.length > 0) : visitors;
  if (source !== "all") shown = shown.filter((v) => v.visitorIds.some((id) => selectedSource?.visitorIds.includes(id)));

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader admin />
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <Eyebrow>Admin</Eyebrow>
            <h1 className="mt-4 text-4xl md:text-5xl">Besökare</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Varje besökare får ett eget id. Klicka på en rad för att se sidor, klick och formulär.
            </p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => { void q.refetch(); void statistics.refetch(); void identities.refetch(); if (customDates) void journey.refetch(); }} className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">
              Uppdatera
            </button>
            <Link to="/admin" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">
              Till admin
            </Link>
          </div>
        </div>

        <section className="mt-10 border-t border-border pt-6" aria-label="Trafikkällor">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl">Besökare per källa</h2>
              <p className="mt-2 text-sm text-muted-foreground">Senaste 30 dagarna · riktiga besökare · källa vid första registrerade besöket</p>
              <p className="mt-1 text-xs text-muted-foreground">Direkt / okänd: ingen extern källa registrerad.</p>
            </div>
            <div className="w-full sm:w-72">
              <label id="source-label" className="mb-2 block text-sm text-muted-foreground">Källa</label>
              <Select value={source} onValueChange={setSource} disabled={statistics.isLoading || Boolean(statistics.error)}>
                <SelectTrigger aria-labelledby="source-label"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alla källor ({statistics.data?.uniqueVisitors ?? 0})</SelectItem>
                  {statistics.data?.sources.map((s) => <SelectItem key={s.source} value={s.source}>{s.source} ({s.uniqueVisitors})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          {statistics.data && <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
            {statistics.data.sources.map((s) => <div key={s.source} className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
              <dt className="break-all text-sm text-muted-foreground">{s.source}</dt><dd className="font-semibold tabular-nums">{s.uniqueVisitors}</dd>
            </div>)}
          </dl>}
        </section>
        <VisitorChart data={chartData} loading={statistics.isLoading} error={Boolean(statistics.error)} />
        <VisitorFlowChart
          data={customDates ? journey.data : source === "all" ? statistics.data?.flow : statistics.data?.sourceFlows.find((item) => item.source === source)?.flow}
          loading={customDates ? journey.isFetching : statistics.isLoading}
          error={Boolean(customDates ? journey.error : statistics.error)}
          source={source}
          period={customDates ? `${flowFrom} – ${flowTo} (Stockholm)` : undefined}
          dateControls={<div className="mt-4 flex flex-wrap items-end gap-3">
            {([{ field: "from", label: "Från datum", value: fromDate }, { field: "to", label: "Till datum", value: toDate }] as const).map(({ field, label, value }) => <div key={field}>
              <span className="mb-1 block text-sm text-muted-foreground">{label}</span>
              <Popover>
                <PopoverTrigger asChild><Button variant="outline" aria-label={label} disabled={!value} className="w-44 justify-start"><CalendarIcon />{value ? format(new Date(`${value}T12:00:00`), "d MMM yyyy", { locale: sv }) : "Välj datum"}</Button></PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" locale={sv} selected={value ? new Date(`${value}T12:00:00`) : undefined} defaultMonth={value ? new Date(`${value}T12:00:00`) : undefined} onSelect={date => { if (date) selectDate(field, date); }} className="pointer-events-auto" />
                </PopoverContent>
              </Popover>
            </div>)}
            <Button variant="ghost" disabled={!customDates} onClick={() => { void navigate({ search: {}, replace: true, resetScroll: false }); }}>Senaste 30 dagarna</Button>
          </div>}
        />

        <section className="border-b border-border py-6" aria-label="Ifyllda formulär">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl">Ifyllda formulär</h2>
            <span className="text-3xl font-semibold tabular-nums">{statistics.isLoading ? "…" : statistics.data?.savedForms.total ?? "—"}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Sparade formulärsvar · senaste 30 dagarna · alla källor</p>
          <p className="mt-1 text-xs text-muted-foreground">Externa kalender- och webinarformulär ingår inte. Källan är inte kopplad till sparade formulärsvar.</p>
          {statistics.error ? <p role="alert" className="mt-3 text-sm text-destructive">Kunde inte hämta formulärstatistik.</p> : null}
          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {statistics.data?.savedForms.forms.map((f) => <div key={f.form} className="flex justify-between gap-3 border-b border-border pb-2">
              <dt className="text-sm text-muted-foreground">{({ clay_cources_intresse: "Clay — öppna fler kurser", mandagsleads_intresse: "Måndagsleads", lunch_and_learn: "Lunch & Learn" } as Record<string, string>)[f.form] ?? f.form.replace(/_/g, " ")}</dt>
              <dd className="font-semibold tabular-nums">{f.count}</dd>
            </div>)}
          </dl>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <label className="flex items-center gap-3 text-sm font-medium">
            <Checkbox checked={onlyIdentified} onCheckedChange={value => setOnlyIdentified(value === true)} />
            Endast besökare med e-postadress
          </label>
          <span className="text-sm text-muted-foreground">{shown.length} besökare</span>
        </div>
        {q.isLoading ? (
          <p className="mt-10 text-muted-foreground">Laddar besök…</p>
        ) : q.error ? (
          <p className="mt-10 text-red-600">Kunde inte hämta besöken.</p>
        ) : shown.length === 0 ? (
          <p className="mt-10 text-muted-foreground">
            Inga besökare matchar dina val.
          </p>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Stat label="Besökare" value={shown.length} />
              <Stat label="Sessioner" value={shown.reduce((n, v) => n + v.sessions.length, 0)} />
              <Stat label="Klick" value={shown.reduce((n, v) => n + v.clicks, 0)} />
              <Stat label="Med e-post" value={shown.filter((v) => v.emails.length > 0).length} />
            </div>

            <ul className="mt-8 divide-y divide-border rounded-2xl border border-border overflow-hidden bg-card">
              {shown.map((v) => (
                <li key={v.visitorId}>
                  <div className="w-full text-left p-5">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Button variant="link" onClick={() => setOpen(open === v.visitorId ? null : v.visitorId)} aria-expanded={open === v.visitorId}
                            className="mono text-[11px] tracking-[0.14em] uppercase text-ember h-auto p-0"
                          >
                            Besökare #{v.visitorId.slice(0, 8)}
                          </Button>
                          <span
                            title={v.kindReason}
                            className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] text-muted-foreground"
                          >
                            Riktigt besök
                          </span>
                        </div>
                        {(() => {
                          const id = identifyVisitor(v.emails, v.ips, identities.data?.contacts ?? [], identities.data?.lookups ?? []);
                          return (
                            <div className="mt-1">
                              <div className="text-lg truncate">
                                {id.company ?? (v.emails.length > 0 ? "Okänt företag" : "Okänt företag · anonym")}
                                {id.companyDomain && <span className="ml-2 text-xs text-muted-foreground">{id.companyDomain}</span>}
                              </div>
                              <div className="flex flex-wrap items-center gap-1 text-sm text-foreground/80">
                                <Button variant="link" className="h-auto whitespace-normal p-0 text-left font-normal text-foreground" aria-expanded={open === v.visitorId} onClick={() => setOpen(open === v.visitorId ? null : v.visitorId)}>{id.person ? <>{id.person}{id.title ? ` · ${id.title}` : ""}</> : "Personen är okänd"}</Button>

                                {v.emails.length > 0 && <span className="text-muted-foreground"> · {v.emails.join(", ")}</span>}
                              </div>
                              <div className="mt-0.5 text-xs text-muted-foreground">
                                {id.basis ? `Källa: ${id.basis} (${id.confidence})` : identities.isLoading ? "Söker företag…" : "Kunde inte kopplas till ett företag"}
                                {id.network && id.basis !== "ip-adress" ? ` · Nätverk: ${id.network}` : ""}
                                {id.location ? ` · ${id.location}` : ""}
                              </div>
                            </div>
                          );
                        })()}
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          {v.device} · {v.sessions.length} besök · {v.pages.length} sidor · {v.clicks} klick
                          {` · ${visitorSource(v.events)}`}
                          {v.forms > 0 ? ` · ${v.forms} formulär` : ""}
                        </div>
                        {v.ips.length > 0 && (
                          <div className="mt-0.5 mono text-[11px] text-muted-foreground">
                            IP: {v.ips.join(", ")}
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground text-right shrink-0">
                        <div>Senast: {fmt(v.last)}</div>
                        <div>Först: {fmt(v.first)}</div>
                      </div>
                    </div>
                  </div>

                  {open === v.visitorId && (
                    <div className="border-t border-border bg-muted/30 p-5 space-y-5">
                      {v.referrer && (
                        <p className="text-xs text-muted-foreground">Kom från: {v.referrer}</p>
                      )}
                      {v.sessions.map((s, i) => (
                        <div key={s.sessionId}>
                          <div className="mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                            Session {v.sessions.length - i} · {s.events[0] ? fmt(s.events[0].created_at) : ""}
                          </div>
                          <ol className="mt-2 space-y-1.5 border-l border-border pl-4">
                            {s.events.map((e) => (
                              <li key={e.id} className="text-sm">
                                <span className="mono text-[11px] text-muted-foreground mr-2">
                                  {fmt(e.created_at)}
                                </span>
                                <span className="rounded-full bg-background border border-border px-2 py-0.5 text-[11px] mr-2">
                                  {typeLabel[e.event_type] ?? e.event_type}
                                </span>
                                <span className="text-foreground">{e.label || e.path}</span>
                                {e.path && e.event_type !== "pageview" && (
                                  <span className="text-muted-foreground text-xs"> · {e.path}</span>
                                )}
                                {e.email && <span className="inline-flex items-center text-ember text-xs"> · {e.email}</span>}
                              </li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      <SiteFooter />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl">{value}</div>
    </div>
  );
}
