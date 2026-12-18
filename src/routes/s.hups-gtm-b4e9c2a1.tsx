import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Bot,
  Building2,
  Database,
  Download,
  ExternalLink,
  Factory,
  Globe,
  Inbox,
  LayoutDashboard,
  Mail,
  Megaphone,
  MonitorPlay,
  Newspaper,
  Radar,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Webhook,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import logoCream from "@/assets/mindwile-logo-cream.png.asset.json";

const TITLE = "Pitch till Carl · Hups × Mindwile | Mindwile";
const DESC =
  "En personlig pitch till Carl Wadmark om hur Hups bygger en signaldriven GTM-motor på HubSpot och Clay — med en första egen app som ni äger och vidareutvecklar.";

export const Route = createFileRoute("/s/hups-gtm-b4e9c2a1")({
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
  component: HupsGtmPage,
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
    icon: Factory,
    title: "Nordisk tillverkningsindustri",
    text: "500–1 000 anställda i Sverige, Norge och Finland. En avgränsad ICP där rätt bolag vid rätt tillfälle betyder mycket mer än volym.",
  },
  {
    icon: Users,
    title: "Litet GTM-team",
    text: "Du och Gustav driver huvuddelen av pipeline och outreach. Tiden räcker inte till för manuell listbearbetning.",
  },
  {
    icon: Target,
    title: "95/5-principen i praktiken",
    text: "Fokus på de 5 % av marknaden som visar köpintention nu — och systematisk bearbetning av de 95 % som ännu inte identifierat sitt behov.",
  },
  {
    icon: TrendingUp,
    title: "Ny kategori, nytt behov",
    text: "Produkten lever i en kategori som ännu inte har aktiv efterfrågan. GTM måste skapa efterfrågan samtidigt som den fångar signaler.",
  },
];

const clayKpis = [
  { value: "328", unit: "dagar", label: "aktiv i Clay 2026" },
  { value: "97", unit: "%", label: "av Clay-användarna globalt — topp 3 %" },
  { value: "350k", unit: "", label: "bolag- och kontaktrader bearbetade" },
  { value: "2024", unit: "", label: "aktiv i Clay sedan oktober — tredje säsongen" },
];

const inflows: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Database, title: "Clay", text: "200+ datakällor, enrichat, scoring och TAM" },
  { icon: Users, title: "HubSpot", text: "Era kunder, kontakter, deals och aktivitet" },
  { icon: Globe, title: "Webbintent", text: "Snitcher eller Leadfeeder — vilka bolag besöker sajten" },
  { icon: Newspaper, title: "Nyheter & marknad", text: "Rollbyten, fabriksinvesteringar, förvärv" },
  { icon: Wrench, title: "Era egna produktdata", text: "Aktivitet i gratiskonton eller era SaaS-funktioner" },
  { icon: Webhook, title: "Era egna källor", text: "Webhooks, API, egna hypoteser och kundanteckningar" },
];

const outflows: { icon: LucideIcon; title: string; text: string; badge?: string }[] = [
  { icon: Bell, title: "Slack", text: "Notiser när en relevant händelse inträffar — rollbyten, besök, rekryteringar" },
  {
    icon: Sparkles,
    title: "Claude",
    text: "Ställ frågor direkt mot signaldatan och bygg AI-förslag på LinkedIn-meddelanden och mejl",
    badge: "MCP",
  },
  {
    icon: Bot,
    title: "HubSpot-synk",
    text: "Berikningar, ICP-score och signaler tillbaka till HubSpot — inga parallella sanningar",
  },
  {
    icon: Megaphone,
    title: "LinkedIn, Meta & Google-annonsering",
    text: "Clay är oslagbart på att bygga annonsmålgrupper av signaler. Samma TAM och samma signaler driver både outreach och ads.",
  },
];

const signals: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: "Ny COO, produktionsdirektör eller CFO",
    text: "Nytt mandat att förändra verksamheten — ofta ett omtag i leverantörs- och konsultval.",
  },
  {
    icon: Wrench,
    title: "Rekrytering av Lean Manager eller OpEx",
    text: "Direkt koppling till Hups erbjudande — bolaget investerar aktivt i förbättringsarbete.",
  },
  {
    icon: Factory,
    title: "Etablering av ny fabrik eller förvärv",
    text: "Fönster där nya arbetsmetoder etableras och gemensamma processer behövs.",
  },
  {
    icon: TrendingUp,
    title: "Försämrade rörelsemarginaler",
    text: "Ökat tryck på produktivitet och kostnader — Clay kan räkna fram marginalförändring via svensk bolagsdata (Roaring/Creditsafe).",
  },
  {
    icon: Newspaper,
    title: "Effektiviseringsprogram och ERP-projekt",
    text: "Claygent läser årsredovisningar och pressrum efter VD-citat om besparingar; teknografisk data fångar pågående SAP- eller IFS-projekt.",
  },
  {
    icon: Radar,
    title: "Era egna signaler",
    text: "Webbbesök, inbound, egna hypoteser och kundrelationer — matas in i samma vy som allt annat.",
  },
];

const deliveryWeeks: { week: string; title: string; text: string }[] = [
  {
    week: "V 1–2",
    title: "TAM och kontext på plats",
    text: "Vi kartlägger er ICP (tillverkning 500–1 000 anställda SE/NO/FI), lägger upp Hups kontext — erbjudande, voice, Business DNA — centralt i Clay, och bestämmer vilka signaler som ska driva arbetet.",
  },
  {
    week: "V 3–4",
    title: "Signalmotorn tar form",
    text: "Clay konfigureras mot källorna, ICP-scoringen sätts, HubSpot-synken går åt båda hållen och de första signalerna börjar strömma in i Slack. Vi granskar tillsammans och kalibrerar.",
  },
  {
    week: "V 5–6",
    title: "Hups egen app — version 1",
    text: "Vi implementerar version ett av ert eget gränssnitt över signalerna — samma \"vibe-kodade\" app vi tittade på under mötet. Den driftas av er på Vercel eller motsvarande och ni fortsätter bygga själva.",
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

function HupsGtmPage() {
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
            <span>Hups</span>
            <span aria-hidden className="text-hot">
              ×
            </span>
            <span>Mindwile</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.03] tracking-tight !font-normal sm:text-5xl md:text-7xl">
            Carl, så här bygger vi Hups{" "}
            <em className="font-serif italic">signalmotor</em> — från dag ett.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            En sammanfattning av det vi pratade om 18 december, i en form du och Gustav kan jobba
            vidare med inför vår uppföljning 13 januari.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="https://mindwile.com/f/21fcc6de0914ce16ed"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-hot px-6 py-4 text-base font-semibold text-ink-foreground transition-opacity hover:opacity-90"
            >
              <Download className="h-5 w-5" aria-hidden />
              Ladda ned hela presentationen
            </a>
            <a
              href="mailto:niklas@mindwile.com?subject=Hups%20%C3%97%20Mindwile%20%E2%80%94%20n%C3%A4sta%20steg"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-5 py-4 text-base font-medium text-ink-foreground transition-colors hover:bg-ink-foreground/10"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Hör av dig
            </a>
          </div>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-ink-foreground/25 px-5 py-3">
            <Rocket className="h-4 w-4 text-hot" aria-hidden />
            <span className="mono text-xs uppercase tracking-[0.16em] text-ink-foreground/80">
              Nästa steg · 13 januari 2027 · 09.30
            </span>
          </div>
        </div>
      </header>

      {/* Varför nu */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className={kicker + " text-ember"}>Utgångsläget</div>
        <h2 className={h2}>Varför Hups — och varför just nu?</h2>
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
            Hur bygger Hups en upprepningsbar motor för att nå rätt tillverkningsbolag — innan
            konkurrenten eller konsultbyrån gör det?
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
            signaler från hela nätet, att omvandla dem till annonsmålgrupper på LinkedIn, Meta och
            Google, och att dra nytta av ett community som delar byggblock. Jag driver dessutom{" "}
            <a
              href="https://mindwile.com/clay-club-stockholm"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Clay Club Stockholm
            </a>{" "}
            — den svenska Clay-communityn, och nästa träff vill jag gärna bjuda dig och Gustav till.
            Siffrorna nedan är det faktiska avtrycket i Clays egen årsrapport.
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
            Clay och HubSpot i grunden. Men förr eller senare kommer ni vilja ha ett eget gränssnitt
            över era signaler — samma vibe-kodade app vi tittade på under mötet. Vi implementerar
            version ett åt er, driftad av er på Vercel. Ni äger koden, datan och vyn, och
            vidareutvecklar själva eller tillsammans med oss över tid.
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
              <h3 className="mt-6 text-2xl !font-normal">Hups egen signalapp</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-foreground/85">
                En inkorg för alla säljsignaler. Du eller Gustav loggar in, ser dagens prioriterade
                signaler, läser kontexten, godkänner eller justerar det AI-genererade LinkedIn- eller
                e-postmeddelandet, och släpper iväg nästa steg. Manuell review genom hela flödet —
                inga automatiska utskick.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Chip dark>Mänsklig review</Chip>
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

        {/* Demo av egen arbetsyta */}
        <div className="mt-16 overflow-hidden rounded-xl border border-hot/40 bg-ink text-ink-foreground md:mt-20">
          <div className="grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <div className={kicker + " text-hot"}>Live demo</div>
              <h3 className="mt-4 font-serif text-3xl leading-snug md:text-4xl">
                Klicka in i en demo av Hups egen arbetsyta.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-foreground/85">
                Vi har satt upp en live-demo som visar exakt hur gränssnittet skulle se ut för dig
                och Gustav — samma vibe-kodade app som vi tittade på under mötet, nu med Hups i
                fokus. Klicka runt på egen hand innan vi ses 13 januari.
              </p>
            </div>
            <a
              href="https://alfa.playdesc.com/s/5ba3779c940f89c3edaa11ab96e75685485a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-hot px-8 py-5 text-base font-semibold text-ink-foreground transition-opacity hover:opacity-90 md:text-lg"
            >
              <MonitorPlay className="h-5 w-5" aria-hidden />
              Öppna live-demon
              <ExternalLink className="h-4 w-4 opacity-80" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* Signaler från målmarknaden */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <div className={kicker + " text-ember"}>Vad som fyller er inkorg</div>
          <h2 className={h2}>Signaler från tillverkningsbolag på väg in i ett omtag.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Exempel på vad som kan föregå just den typ av dialog ni vill ha — hos bolag som är på
            väg att behöva ett nytt arbetssätt. En signal är en anledning att höra av sig, inte ett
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
          <h2 className={h2}>Kickstart på sex veckor — och flera vägar att fortsätta.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Som vi pratade om 18 december är startpunkten en kickstart på ungefär sex veckor. Efter
            det äger ni lösningen och väljer själva om ni fortsätter driva internt, lägger den på
            managed service, eller bara tar enstaka timmar.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div className="rounded-xl border border-hot/40 bg-ink p-8 text-ink-foreground">
            <div className={kicker + " text-hot"}>Kickstart · rekommenderas</div>
            <div className="mt-4 font-serif text-4xl md:text-5xl">
              72 000 kr <span className="text-xl text-ink-foreground/70">/ sex veckor</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-foreground/85">
              Onboarding, implementation och ett första use case i Clay — plus version ett av er
              egen app. Fungerande flöden på cirka tre veckor, hela implementationen på sex. Ni
              äger allt när vi är klara.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip dark>Fast pris</Chip>
              <Chip dark>Clay + HubSpot + app</Chip>
              <Chip dark>Ni äger allt efter</Chip>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-8">
            <div className={kicker + " text-ember"}>Managed service</div>
            <div className="mt-4 font-serif text-3xl md:text-4xl">
              42 000 kr <span className="text-lg text-muted-foreground">/ månad</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Löpande drift där vi hanterar signaler, kalibrering och vidareutveckling åt er.
              Passar om ni inte vill äga implementationen internt. Vanligt med sex- eller
              tolvmånaderskontrakt.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-8">
            <div className={kicker + " text-ember"}>Support &amp; templates</div>
            <div className="mt-4 font-serif text-3xl md:text-4xl">
              22 000 kr
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Mallar, vägledning och support för er som bygger själva. Clay-licensen (Growth-nivå
              plus extra credits) landar separat kring 6 000 kr/månad.
            </p>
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
              <div className={kicker + " text-ember"}>Vad som ingår i kickstarten</div>
              <div className="mt-3 font-serif text-2xl md:text-3xl">
                Signalmotor + Hups egen app — överlämnat och klart
              </div>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Fast pris för hela leveransen. Clay-licens och drift av er egen app (Vercel eller
                motsvarande) tillkommer och faktureras direkt till er.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm">
                <Rocket className="h-4 w-4 text-hot" aria-hidden />
                Start efter 13 januari
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm">
                <Inbox className="h-4 w-4 text-ember" aria-hidden />
                Veckovisa signaler från vecka tre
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
            Carl, det här är spelplanen för Hups 2027.
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            Ni får en upprepningsbar motor för att identifiera och skapa nya affärer — byggd i Clay
            och HubSpot av någon som faktiskt lever i verktygen, levererad som er egen app som ni
            äger och vidareutvecklar. Samma signaler driver både outreach och
            LinkedIn/Meta/Google-annonsering när ni är redo att skala den delen.
          </p>

          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-xl border border-ink-foreground/20 p-6 md:p-8">
              <div className="font-serif text-5xl text-ink-foreground/60 md:text-6xl">
                Idag
              </div>
              <div className="mt-3 text-lg text-ink-foreground/80">
                HubSpot + statiska listor och spridda källor — inget centralt signalflöde
              </div>
            </div>
            <div className="flex items-center justify-center text-hot">
              <ArrowRight className="hidden h-8 w-8 md:block" aria-hidden />
              <ArrowDown className="h-8 w-8 md:hidden" aria-hidden />
            </div>
            <div className="rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 p-6 md:p-8">
              <div className="font-serif text-5xl md:text-6xl">Om 6 veckor</div>
              <div className="mt-3 text-lg">
                Hups egen signalmotor — vem, varför nu och vad som ska sägas
              </div>
            </div>
          </div>

          <p className="mt-16 max-w-5xl border-l-2 border-hot pl-6 font-serif text-3xl leading-[1.15] md:pl-10 md:text-5xl">
            Hups hjälper tillverkningsbolag jobba smartare. Låt oss hjälpa er hitta dem — precis när
            de själva har börjat förstå att något behöver förändras.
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
                Sidan är en sammanfattning av det vi pratade om 18 december — tänkt för dig och
                Gustav. Ingen annan ser den.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://mindwile.com/f/21fcc6de0914ce16ed"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-hot px-7 py-4 text-base font-semibold text-ink-foreground transition-opacity hover:opacity-90"
              >
                <Download className="h-5 w-5" aria-hidden />
                Ladda ned hela presentationen
              </a>
              <a
                href="mailto:niklas@mindwile.com?subject=Hups%20%C3%97%20Mindwile%20%E2%80%94%20n%C3%A4sta%20steg"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-7 py-4 text-base font-medium transition-colors hover:bg-ink-foreground/10"
              >
                <Mail className="h-4 w-4" aria-hidden />
                niklas@mindwile.com
              </a>
            </div>
          </div>

          <p className="mt-14 max-w-3xl text-xs leading-relaxed text-ink-foreground/60">
            Innehållet är ett förslag, inte en garanti. Clay-siffrorna kommer från Clays egen
            årsrapport Clayback 2026. Priset avser Mindwiles kickstart; Clay-licens och drift av er
            egen app (t.ex. på Vercel) tillkommer och faktureras separat av respektive leverantör.
          </p>
        </div>
      </section>
    </div>
  );
}
