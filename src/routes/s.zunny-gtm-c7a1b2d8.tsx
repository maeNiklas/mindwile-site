import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Bot,
  Building2,
  Database,
  Download,
  Gavel,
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

const TITLE = "Pitch till Carl-Johan · Zunny × Mindwile | Mindwile";
const DESC =
  "En personlig pitch till Carl-Johan Walleby om hur Zunny People kan gå från statiska listor till en signaldriven leadmotor — byggd i Clay, med en första egen app som ni äger och vidareutvecklar.";

export const Route = createFileRoute("/s/zunny-gtm-c7a1b2d8")({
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
  component: ZunnyGtmPage,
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
    icon: Building2,
    title: "Managementkonsulting mot fackförbund",
    text: "Nisch där rätt dialog med rätt kansli vid rätt tillfälle betyder långt mer än listor med tusen namn.",
  },
  {
    icon: Users,
    title: "Säljandet ligger på få personer",
    text: "Du har lämnat över det operativa till Danny — tiden räcker inte till för manuell listbearbetning.",
  },
  {
    icon: Target,
    title: "Flera bolag, samma motor",
    text: "Zunny People idag, iGaming och fintech i andra ventures — samma signalarkitektur kan återanvändas.",
  },
  {
    icon: TrendingUp,
    title: "Löpande inflöde, inte kampanjer",
    text: "Veckovisa eller direkta notiser när något händer hos ett målbolag — i stället för att gräva fram nya listor varje månad.",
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
  { icon: Users, title: "HubSpot / Sheets / mejl", text: "Det ni redan har — struktureras om, inte kastas" },
  { icon: Globe, title: "Webb & formulär", text: "Besök, inbound, nyhetsbrevets engagemang" },
  { icon: Newspaper, title: "Nyheter & marknad", text: "Rollbyten, press, omorganisationer" },
  { icon: Gavel, title: "Offentliga upphandlingar", text: "Motioner, upphandlingar och politiska beslut" },
  { icon: Webhook, title: "Era egna källor", text: "Webhooks, API, egna hypoteser" },
];

const outflows: { icon: LucideIcon; title: string; text: string; badge?: string }[] = [
  { icon: Bell, title: "Slack", text: "Veckovis eller direkt när en relevant händelse inträffar" },
  {
    icon: Sparkles,
    title: "Claude",
    text: "Ställ frågor direkt mot datan — ingen inloggning i fem verktyg",
    badge: "MCP",
  },
  {
    icon: Bot,
    title: "ChatGPT",
    text: "Samma datalager kan nås från valfri AI-klient",
    badge: "MCP",
  },
  {
    icon: Megaphone,
    title: "Annonsering på LinkedIn, Meta & Google",
    text: "Clay är oslagbart på att bygga målgrupper av signaler — annonserna triggas av samma händelser som leadnotiserna.",
  },
];

const signals: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: "Nya roller i kansliet",
    text: "Ny generalsekreterare, kanslichef eller kommunikationschef hos ett fackförbund — ofta ett omtag i leverantörs- och konsultval.",
  },
  {
    icon: TrendingUp,
    title: "Omorganisationer och fusioner",
    text: "Sammanslagningar av förbund eller större ombyggnader av kansliet — fönster där externa perspektiv efterfrågas.",
  },
  {
    icon: Gavel,
    title: "Motioner och offentliga upphandlingar",
    text: "Precis som Univrses-exemplet vi pratade om: en motion eller upphandling blir en konkret anledning att höra av sig.",
  },
  {
    icon: Newspaper,
    title: "Press och rapporter",
    text: "Nya medlemsrapporter, pressmeddelanden eller debattartiklar — signaler på vad som pågår internt.",
  },
  {
    icon: Radar,
    title: "Era egna signaler",
    text: "Nyhetsbrevets engagemang, inbound och era egna hypoteser — matas in i samma vy som allt annat.",
  },
];

const deliveryWeeks: { week: string; title: string; text: string }[] = [
  {
    week: "V 1–2",
    title: "Rama in och återanvänd",
    text: "Vi kartlägger er målmarknad (fackförbund först, iGaming och fintech som nästa våg), strukturerar om det som ligger i HubSpot, Sheets och mejl, och bestämmer vilka signaler som ska driva arbetet.",
  },
  {
    week: "V 3–4",
    title: "Signalmotorn tar form",
    text: "Clay konfigureras mot källorna, scoringen sätts och de första signalerna börjar strömma in. Vi granskar tillsammans, kalibrerar och återvänder till det som inte träffar rätt.",
  },
  {
    week: "V 5–6",
    title: "Er egen app — version 1",
    text: "Vi implementerar en första version av ert eget gränssnitt över signalerna — en inkorg som ni äger, driftar själva på Vercel och kan vidareutveckla. Slack-notiser och Claude/ChatGPT-koppling ligger på från dag ett.",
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

function ZunnyGtmPage() {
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
            <span>Zunny</span>
            <span aria-hidden className="text-hot">
              ×
            </span>
            <span>Mindwile</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.03] tracking-tight !font-normal sm:text-5xl md:text-7xl">
            Carl-Johan, så här bygger vi Zunnys{" "}
            <em className="font-serif italic">leadmotor</em> — signaldriven från start.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            En sammanfattning av det vi pratade om 19 november, i en form du kan dela vidare med
            Danny inför ert interna beslut.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-ink-foreground/25 px-5 py-3">
              <Rocket className="h-4 w-4 text-hot" aria-hidden />
              <span className="mono text-xs uppercase tracking-[0.16em] text-ink-foreground/80">
                Nästa steg · förankring med Danny
              </span>
            </div>
            <a
              href="mailto:niklas@mindwile.com?subject=Zunny%20%C3%97%20Mindwile%20%E2%80%94%20n%C3%A4sta%20steg"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-5 py-3 text-sm font-medium text-ink-foreground transition-colors hover:bg-ink-foreground/10"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Boka uppföljning
            </a>
          </div>
        </div>
      </header>

      {/* Varför nu */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className={kicker + " text-ember"}>Utgångsläget</div>
        <h2 className={h2}>Varför Zunny — och varför just nu?</h2>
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
            Hur bygger Zunny en upprepningsbar motor för att nå rätt kansli och rätt styrelse —
            innan de själva har börjat leta efter en konsult?
          </p>
        </div>
      </section>

      {/* Clay-expertis */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <div className={kicker + " text-ember"}>Vem ni jobbar med</div>
          <h2 className={h2}>Ni får någon som lever i Clay — varje dag, i över två år.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Clay är nervsystemet i det vi bygger åt er. Clay är oslagbart på tre saker: att läsa
            signaler från hela nätet, att omvandla dem till annonsmålgrupper, och att dra nytta av
            ett community som delar byggblock. Jag driver dessutom{" "}
            <a
              href="https://mindwile.com/clay-club-stockholm"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Clay Club Stockholm
            </a>{" "}
            — den svenska Clay-communityn. Det här är det faktiska avtrycket i Clays egen årsrapport.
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
          <h2 className={h2}>En egen app som vi implementerar — och ni fortsätter bygga på.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Clay i grunden, men förr eller senare kommer ni vilja ha ett eget gränssnitt över era
            signaler. Vi bygger version ett åt er — en inkorg för alla säljsignaler som driftas av
            er på Vercel eller motsvarande. Ni äger koden, datan och vyn, och kan vidareutveckla
            själva eller tillsammans med oss över tid.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          {/* Inflöden */}
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <div className={kicker + " text-muted-foreground"}>Signaler strömmar in</div>
            <h3 className="mt-3 text-xl !font-normal">Sex källor, samma vy</h3>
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
              <h3 className="mt-6 text-2xl !font-normal">Zunnys egen signalapp</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-foreground/85">
                En inkorg för alla säljsignaler. Danny eller den som hanterar operativt loggar in,
                ser dagens prioriterade signaler, läser kontexten och släpper iväg nästa steg utan
                att öppna fem andra verktyg.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Chip dark>Dagens prioriteringar</Chip>
                <Chip dark>Källa &amp; kontext</Chip>
                <Chip dark>Ni bygger vidare</Chip>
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

      {/* Signaler från målmarknaden */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <div className={kicker + " text-ember"}>Vad som fyller er inkorg</div>
          <h2 className={h2}>Signaler från fackförbund och medlemsorganisationer.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Exempel på vad som kan föregå just den typ av dialog ni vill ha — hos kanslier som är på
            väg in i ett omtag. En signal är en anledning att höra av sig, inte ett bevis på
            köpintresse. Mänskligt omdöme är en del av arbetssättet.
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
          <h2 className={h2}>Två vägar — välj den som passar Zunny bäst.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Som vi pratade om finns två alternativ. Båda bygger samma signalmotor; skillnaden är hur
            mycket ni vill driva själva från start. Vi börjar efter att du har förankrat med Danny.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-8">
            <div className={kicker + " text-ember"}>Alternativ A · Självdrift</div>
            <div className="mt-4 font-serif text-4xl md:text-5xl">
              Från 22 000 kr <span className="text-xl text-muted-foreground">/ månad</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Vi sätter upp Clay, scoringen och signalerna mot er målmarknad. Ni driver sedan
              lösningen själva — med stöd från oss vid behov. Passar om Danny eller någon hos er
              vill bygga egen Clay-kompetens parallellt.
            </p>
          </div>

          <div className="rounded-xl border border-hot/40 bg-ink p-8 text-ink-foreground">
            <div className={kicker + " text-hot"}>Alternativ B · Färdig installation (rekommenderas)</div>
            <div className="mt-4 font-serif text-4xl md:text-5xl">
              72 000 kr <span className="text-xl text-ink-foreground/70">/ sex veckor</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-foreground/85">
              Hela signalmotorn plus version ett av er egen app — överlämnat och klart på sex
              veckor. Ni äger allt när vi är klara, kan själva fortsätta bygga, och kan köpa
              retainer eller timmar när ni vill utveckla vidare.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip dark>Fast pris</Chip>
              <Chip dark>Sex veckor</Chip>
              <Chip dark>Ni äger allt efter</Chip>
            </div>
          </div>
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
              <div className={kicker + " text-ember"}>Vad som ingår</div>
              <div className="mt-3 font-serif text-2xl md:text-3xl">
                Signalmotor + er egen app — överlämnat och klart
              </div>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Fast pris för hela leveransen. Driften av er egen app (Vercel eller motsvarande)
                tillkommer och faktureras direkt till er — vanligtvis några hundralappar i månaden.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm">
                <Rocket className="h-4 w-4 text-hot" aria-hidden />
                Start när Danny är ombord
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm">
                <Inbox className="h-4 w-4 text-ember" aria-hidden />
                Veckovisa leadnotiser från vecka tre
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
            Carl-Johan, det här är spelplanen för Zunny 2027.
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            Ni får en upprepningsbar motor för att identifiera och skapa nya affärer — byggd i Clay
            av någon som faktiskt lever i verktyget, levererad som er egen app som ni äger och
            vidareutvecklar. Samma signaler kan matas vidare till LinkedIn-, Meta- och
            Google-annonsering när ni är redo att lyfta den delen.
          </p>

          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-xl border border-ink-foreground/20 p-6 md:p-8">
              <div className="font-serif text-5xl text-ink-foreground/60 md:text-6xl">
                Idag
              </div>
              <div className="mt-3 text-lg text-ink-foreground/80">
                HubSpot-free, Sheets, Excel och egna mejl — fragmenterat och statiskt
              </div>
            </div>
            <div className="flex items-center justify-center text-hot">
              <ArrowRight className="hidden h-8 w-8 md:block" aria-hidden />
              <ArrowDown className="h-8 w-8 md:hidden" aria-hidden />
            </div>
            <div className="rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 p-6 md:p-8">
              <div className="font-serif text-5xl md:text-6xl">Om 6 veckor</div>
              <div className="mt-3 text-lg">
                Zunnys egen signalmotor — vem, varför nu och vad som ska sägas
              </div>
            </div>
          </div>

          <p className="mt-16 max-w-5xl border-l-2 border-hot pl-6 font-serif text-3xl leading-[1.15] md:pl-10 md:text-5xl">
            Ni hjälper medlemsorganisationer vässa sin verksamhet. Låt oss hjälpa er hitta rätt
            kansli — innan de själva har börjat leta efter en konsult.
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
                Sidan är en kort sammanfattning av det vi pratade om 19 november — tänkt för dig och
                Danny. Ingen annan ser den.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="mailto:niklas@mindwile.com?subject=Zunny%20%C3%97%20Mindwile%20%E2%80%94%20n%C3%A4sta%20steg"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink-foreground px-7 py-4 text-base font-semibold text-ink transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden />
                Hör av dig när Danny är ombord
              </a>
              <a
                href="https://mindwile.com/clayback-2026"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-7 py-4 text-base font-medium transition-colors hover:bg-ink-foreground/10"
              >
                <Download className="h-4 w-4" aria-hidden />
                Clayback 2026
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
