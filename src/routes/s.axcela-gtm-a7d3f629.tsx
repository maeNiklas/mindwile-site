import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Bot,
  CalendarClock,
  Database,
  Download,
  FlaskConical,
  Globe,
  Inbox,
  LayoutDashboard,
  Mail,
  Megaphone,
  Newspaper,
  Radar,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import logoCream from "@/assets/mindwile-logo-cream.png.asset.json";

const TITLE = "Pitch till Felix · Axcela × Mindwile | Mindwile";
const DESC =
  "En personlig pitch till Felix Jansson om hur Axcela kan bygga en upprepningsbar motor för nya affärer under Q1 2027 — med Clay, en egen signalapp och sex veckor SOS Enablement.";

export const Route = createFileRoute("/s/axcela-gtm-a7d3f629")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
  component: AxcelaGtmPage,
});

const wrap = "mx-auto w-full max-w-6xl px-6";
const kicker = "mono text-[11px] tracking-[0.2em] uppercase";
const h2 = "mt-5 text-3xl md:text-5xl leading-[1.05] tracking-tight !font-normal";

const whyCards: {
  icon: LucideIcon;
  title: string;
  text: string;
}[] = [
  {
    icon: FlaskConical,
    title: "Life science-SaaS i tillväxt",
    text: "Axcela OS är ett specialiserat erbjudande där rätt dialog med rätt läkemedelsbolag vid rätt tillfälle betyder mer än volym i kontakter.",
  },
  {
    icon: Users,
    title: "Säljandet hänger på få personer",
    text: "Nya affärer skapas av ledning och nyckelpersoner — deras tid är den knappaste resursen.",
  },
  {
    icon: Target,
    title: "Q1 2027 som avstamp",
    text: "Sex veckor för att gå från att jaga bredvid den operativa rollen till ett gemensamt arbetssätt.",
  },
  {
    icon: TrendingUp,
    title: "Upprepningsbar motor",
    text: "Ni behöver något som fungerar varje vecka — inte en kampanj som dör när första personen byter fokus.",
  },
];

const clayKpis = [
  { value: "328", unit: "dagar", label: "aktiv i Clay 2026" },
  { value: "97", unit: "%", label: "av Clay-användarna globalt — topp 3 %" },
  { value: "350k", unit: "", label: "bolag- och kontaktrader bearbetade" },
  { value: "2024", unit: "", label: "aktiv i Clay sedan oktober — tredje säsongen" },
];

const inflows: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Database, title: "Clay", text: "Enrichat, scoring och listor" },
  { icon: Users, title: "CRM", text: "Aktivitet, deals och kundhistorik" },
  { icon: Globe, title: "Webb & formulär", text: "Besök, demobokningar, inbound" },
  { icon: Newspaper, title: "Nyheter & marknad", text: "Rollbyten, PR, finansiering" },
  { icon: Webhook, title: "Era egna källor", text: "Webhooks, API, egna uppladdningar" },
];

const outflows: { icon: LucideIcon; title: string; text: string; badge?: string }[] = [
  { icon: Bell, title: "Slack", text: "Notiser direkt i er säljkanal när något händer" },
  {
    icon: Sparkles,
    title: "Claude",
    text: "Ställ frågor och bygg agenter direkt mot datan",
    badge: "MCP",
  },
  {
    icon: Bot,
    title: "ChatGPT",
    text: "Ställ frågor och bygg agenter direkt mot datan",
    badge: "MCP",
  },
  {
    icon: Megaphone,
    title: "Annonsering & performance marketing",
    text: "Signalerna blir till målgrupper på LinkedIn, Google och Meta — hanteras tillsammans med vår performance-partner.",
    badge: "Via partner",
  },
];

const signals: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: "Nya roller",
    text: "Ny Head of BD, VP Clinical Operations eller CFO på bolag i er målgrupp — ofta ett omtag i leverantörsvalet.",
  },
  {
    icon: TrendingUp,
    title: "Finansiering",
    text: "Series A/B, grant eller strategisk investering — nytt kapital utlöser ofta nya partnerskap.",
  },
  {
    icon: FlaskConical,
    title: "Kliniska milstolpar",
    text: "Fas-övergångar, publicerade resultat och nya studier — anledningar att höra av sig innan konkurrenter gör det.",
  },
  {
    icon: Newspaper,
    title: "Teknikskifte",
    text: "Detekterad ny plattform, LIMS eller leverantör — fönster att positionera sig under.",
  },
  {
    icon: Radar,
    title: "Era egna signaler",
    text: "Mötesinspelningar, inbound, egna hypoteser — matas in i samma vy som allt annat.",
  },
];

const deliveryWeeks: { week: string; title: string; text: string }[] = [
  {
    week: "V 1–2",
    title: "Upptäck och rama in",
    text: "Vi kartlägger er ICP, befintliga kunder och vilka signaler som historiskt har föregått affär. Ni får en målgrupp som faktiskt stämmer med vad ni säljer.",
  },
  {
    week: "V 3–4",
    title: "Signalmotorn tar form",
    text: "Clay konfigureras mot era källor, scoringen sätts och de första signalerna börjar strömma in i appen. Vi granskar tillsammans, kalibrerar och återvänder till det som inte träffar rätt.",
  },
  {
    week: "V 5–6",
    title: "Vardagen är igång",
    text: "Veckorutinen rullar. Ni ser dagens prioriterade signaler, läser kontexten och släpper iväg nästa steg — med Slack-notiser och Claude/ChatGPT-koppling om ni vill ställa frågor direkt mot datan. Samma signaler kan också aktivera annonsering på LinkedIn, Google och Meta — hanteras tillsammans med vår performance-partner som tillägg när ni är redo.",
  },
];

function Chip({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full border px-3 py-1 text-sm " +
        (dark
          ? "border-ink-foreground/25 text-ink-foreground/90"
          : "border-border bg-background text-foreground")
      }
    >
      {children}
    </span>
  );
}

function AxcelaGtmPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <header className="relative overflow-hidden bg-ink text-ink-foreground">
        <div
          aria-hidden
          className="absolute -inset-[10%] blur-2xl hero-sway"
          style={{ background: "var(--hero-streak)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{ background: "var(--hero-lines)" }}
        />
        <div className={wrap + " relative pb-20 md:pb-28"}>
          <img src={logoCream.url} alt="Mindwile" className="-ml-3 h-28 w-auto md:h-36" />
          <div className={kicker + " mt-6 text-ink-foreground/80 md:mt-10"}>
            En personlig pitch · December 2026
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 font-serif text-2xl md:text-3xl">
            <span>Axcela</span>
            <span aria-hidden className="text-hot">
              ×
            </span>
            <span>Mindwile</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.03] tracking-tight !font-normal sm:text-5xl md:text-7xl">
            Felix, så här bygger vi Axcelas <em className="font-serif italic">säljmaskin</em> för
            Q1.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            En sammanfattning av det vi pratade om den 16 december, och spelplanen fram till vår
            uppföljning den 25 januari.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-ink-foreground/25 px-5 py-3">
              <CalendarClock className="h-4 w-4 text-hot" aria-hidden />
              <span className="mono text-xs uppercase tracking-[0.16em] text-ink-foreground/80">
                Nästa steg · 25 januari 2027 · 13.00
              </span>
            </div>
            <a
              href="https://mindwile.com/f/924bc908480e97f25b"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-5 py-3 text-sm font-medium text-ink-foreground transition-colors hover:bg-ink-foreground/10"
            >
              <Download className="h-4 w-4" aria-hidden />
              Ladda ned summering av mötet
            </a>
          </div>
        </div>
      </header>

      {/* Varför nu */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className={kicker + " text-ember"}>Utgångsläget</div>
        <h2 className={h2}>Varför Axcela — och varför just nu?</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyCards.map((card, i) => (
            <article
              key={card.title}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-soft text-ember">
                  <card.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl leading-snug !font-normal">{card.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-xl bg-ink p-8 text-ink-foreground md:p-12">
          <div className={kicker + " text-ink-foreground/70"}>Den strategiska frågan</div>
          <p className="mt-4 max-w-4xl font-serif text-2xl leading-snug md:text-4xl">
            Hur bygger Axcela en upprepningsbar motor för att nå rätt bolag — innan de själva har
            börjat leta?
          </p>
        </div>
      </section>

      {/* Clay-expertis */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <div className={kicker + " text-ember"}>Vem ni jobbar med</div>
          <h2 className={h2}>Ni får någon som lever i Clay — varje dag, i över två år.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Clay är nervsystemet i det vi bygger åt er. Att hyra in någon som precis har plockat upp
            verktyget är dyrt — i tid, i krediter och i misstag. Det här är det faktiska avtrycket i
            Clays egen årsrapport.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
            {clayKpis.map((k) => (
              <div key={k.label} className="bg-background p-6 md:p-8">
                <dd className="font-serif text-5xl leading-none md:text-6xl">
                  {k.value}
                  {k.unit && <span className="ml-2 text-2xl text-muted-foreground">{k.unit}</span>}
                </dd>
                <dt className="mt-3 text-sm text-muted-foreground">{k.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="https://mindwile.com/clayback-2026"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-hot px-6 py-3 text-base font-semibold text-ink-foreground transition-opacity hover:opacity-90"
            >
              Se hela Clayback 2026
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <p className="text-sm text-muted-foreground">
              Siffrorna kommer från Clays egen årsrapport, inte från min dator.
            </p>
          </div>
        </div>
      </section>

      {/* Arkitekturen — egen app */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className="max-w-3xl">
          <div className={kicker + " text-ember"}>Så blir det hos er</div>
          <h2 className={h2}>En egen app där alla signaler samlas — som ni driftar själva.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Istället för att hoppa mellan fem verktyg bygger vi ert eget gränssnitt. Det driftas av
            er på Vercel eller motsvarande, så ni äger både koden, datan och vyn — och kan
            vidareutveckla den själva eller tillsammans med oss över tid.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          {/* Inflöden */}
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <div className={kicker + " text-muted-foreground"}>Signaler strömmar in</div>
            <h3 className="mt-3 text-xl !font-normal">Fem källor, samma vy</h3>
            <ul className="mt-6 space-y-3">
              {inflows.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-lg border border-border bg-background p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-ember-soft text-ember">
                    <item.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground">{item.title}</div>
                    <div className="text-xs text-muted-foreground">{item.text}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Appen */}
          <div className="flex items-center justify-center">
            <ArrowRight className="hidden h-8 w-8 text-hot lg:block" aria-hidden />
            <ArrowDown className="h-8 w-8 text-hot lg:hidden" aria-hidden />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex-1 rounded-xl border border-ink bg-ink p-6 text-ink-foreground md:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-foreground/10 text-ink-foreground">
                  <LayoutDashboard className="h-5 w-5" aria-hidden />
                </span>
                <span className="mono text-xs uppercase tracking-[0.16em] text-ink-foreground/70">
                  Driftas på Vercel
                </span>
              </div>
              <h3 className="mt-6 text-2xl !font-normal">Axcelas egen signalapp</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-foreground/85">
                En inkorg för alla säljsignaler. Operatören loggar in, ser dagens prioriterade
                signaler, läser kontexten och släpper iväg nästa steg utan att öppna fem andra
                verktyg.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Chip dark>Dagens prioriteringar</Chip>
                <Chip dark>Källa &amp; kontext</Chip>
                <Chip dark>Mänsklig granskning</Chip>
              </div>
            </div>

            {/* Utflöden */}
            <div className="rounded-xl border border-border bg-card p-6 md:p-8">
              <div className={kicker + " text-muted-foreground"}>Kopplas vidare till</div>
              <h3 className="mt-3 text-xl !font-normal">Verktygen ni redan jobbar i</h3>
              <ul className="mt-6 space-y-3">
                {outflows.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 rounded-lg border border-border bg-background p-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-ember-soft text-ember">
                      <item.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="text-sm font-medium text-foreground">{item.title}</div>
                        {item.badge && (
                          <span className="mono rounded-full border border-ember/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-ember">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">{item.text}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center font-serif text-2xl leading-snug md:text-3xl">
          Ni äger koden, datan och vyn. Ingen inlåsning i någon annans plattform.
        </p>
      </section>

      {/* Signaler från läkemedelsbolag */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <div className={kicker + " text-ember"}>Vad som fyller er inkorg</div>
          <h2 className={h2}>Signaler från läkemedelsbolag på väg mot en ny studie.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Exempel på vad som kan föregå just den typ av dialog ni vill ha — hos bolag som är på
            väg att behöva hitta patienter. En signal är en anledning att höra av sig, inte ett
            bevis på köpintresse. Mänskligt omdöme är en del av arbetssättet.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {signals.map((s) => (
              <article key={s.title} className="rounded-xl border border-border bg-background p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-soft text-ember">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl !font-normal">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upplägget */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className="max-w-3xl">
          <div className={kicker + " text-ember"}>Upplägget</div>
          <h2 className={h2}>Sex veckor SOS Enablement — anpassat för er.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Standard är åtta veckor. För Axcela har vi komprimerat till sex, med samma leverans i
            botten. Vi börjar efter vår uppföljning i januari och hinner ha er signalmotor igång
            långt innan Q1 är över.
          </p>
        </div>

        <ol className="mx-auto mt-14 max-w-3xl space-y-4">
          {deliveryWeeks.map((w) => (
            <li key={w.week} className="rounded-xl border border-border bg-card p-6 md:p-8">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 md:gap-6">
                <span className="mono rounded-full border border-hot/40 bg-hot/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-hot">
                  {w.week}
                </span>
                <div>
                  <h3 className="text-2xl leading-snug !font-normal">{w.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{w.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-border bg-cream-dim p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className={kicker + " text-ember"}>Kommersiellt</div>
              <div className="mt-3 font-serif text-3xl md:text-4xl">
                Sex veckor för 72 000 kr{" "}
                <span className="text-muted-foreground text-xl">exkl. moms</span>
              </div>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Fast pris för hela leveransen. Priset på er egen apps drift (Vercel eller
                motsvarande) tillkommer och faktureras direkt till er — vanligtvis några
                hundralappar i månaden.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm">
                <Rocket className="h-4 w-4 text-hot" aria-hidden />
                Start efter 25 januari
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm">
                <Inbox className="h-4 w-4 text-ember" aria-hidden />
                Klart inom Q1 2027
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Avslutning */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{ background: "var(--hero-lines)" }}
        />
        <div className={wrap + " relative py-20 md:py-28"}>
          <div className={kicker + " text-ink-foreground/70"}>Varför nu, varför oss</div>
          <h2 className="mt-5 max-w-4xl text-4xl leading-[1.05] tracking-tight !font-normal md:text-6xl">
            Felix, det här är spelplanen för 2027.
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            Ni får en upprepningsbar motor för att identifiera och skapa nya affärer — byggd i Clay
            av någon som faktiskt lever i verktyget, levererad som er egen app som ni äger och
            vidareutvecklar. På sex veckor, inte åtta. Annonsering och performance marketing kan
            läggas till som tillägg, tillsammans med vår performance-partner, när ni vill flytta
            fram samma signaler också till LinkedIn, Google och Meta.
          </p>

          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-xl border border-ink-foreground/20 p-6 md:p-8">
              <div className="font-serif text-5xl text-ink-foreground/60 md:text-6xl">
                Version 0.9
              </div>
              <div className="mt-3 text-lg text-ink-foreground/80">Byggd i Clay och Slack</div>
            </div>
            <div className="flex items-center justify-center text-hot">
              <ArrowRight className="hidden h-8 w-8 md:block" aria-hidden />
              <ArrowDown className="h-8 w-8 md:hidden" aria-hidden />
            </div>
            <div className="rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 p-6 md:p-8">
              <div className="font-serif text-5xl md:text-6xl">Q1 2027</div>
              <div className="mt-3 text-lg">
                Axcelas egen signalmotor — vem, varför nu och vad som ska sägas
              </div>
            </div>
          </div>

          <p className="mt-16 max-w-5xl border-l-2 border-hot pl-6 font-serif text-3xl leading-[1.15] md:pl-10 md:text-5xl">
            Ni hjälper läkemedelsbolag hitta rätt patientgrupper. Låt oss hjälpa er hitta rätt
            läkemedelsbolag — innan de själva har börjat leta.
          </p>

          <div className="mt-16 flex flex-col gap-8 border-t border-ink-foreground/20 pt-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="font-serif text-2xl">Niklas Gustavsson</div>
              <div className="mono mt-2 text-xs uppercase tracking-[0.16em] text-ink-foreground/70">
                GTM Engineer · Mindwile
              </div>
              <p className="mt-3 text-ink-foreground/85">
                Vi bygger operativsystem för att skapa nya affärer.
              </p>
              <p className="mt-4 max-w-md text-sm text-ink-foreground/70">
                Sidan är en kort sammanfattning — hela presentationen finns i nedladdningen. Både
                sidan och presentationen är personliga länkar, tänkta för er.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://mindwile.com/f/924bc908480e97f25b"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink-foreground px-7 py-4 text-base font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Ladda ned hela presentationen
                <Download className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="mailto:niklas@mindwile.com?subject=Axcela%20%C3%97%20Mindwile%20%E2%80%94%20Q1%202027"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-7 py-4 text-base font-medium transition-colors hover:bg-ink-foreground/10"
              >
                <Mail className="h-4 w-4" aria-hidden />
                niklas@mindwile.com
              </a>
            </div>
          </div>

          <p className="mt-14 max-w-3xl text-xs leading-relaxed text-ink-foreground/60">
            Innehållet är ett förslag, inte en garanti. Clay-siffrorna kommer från Clays egen
            årsrapport Clayback 2026. Priset avser Mindwiles leverans över sex veckor; drift av er
            egen app (t.ex. på Vercel) tillkommer och faktureras separat av respektive leverantör.
          </p>
        </div>
      </section>
    </div>
  );
}
