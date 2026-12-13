import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Building2,
  CalendarClock,
  Database,
  Globe,
  Handshake,
  Linkedin,
  Mail,
  MousePointerClick,
  Phone,
  Radar,
  Search,
  Send,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import logoCream from "@/assets/mindwile-logo-cream.png.asset.json";

const TITLE = "En personlig GTM-analys | Mindwile";
const DESC = "En personlig genomgång från Mindwile om hur data, relationer, signaler och AI kan skapa nya affärer.";

export const Route = createFileRoute("/s/spinit-gtm-7f4c9e2b")({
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
  component: SpinitGtmPage,
});

const wrap = "mx-auto w-full max-w-6xl px-6";
const kicker = "mono text-[11px] tracking-[0.2em] uppercase";
const h2 = "mt-5 text-3xl md:text-5xl leading-[1.05] tracking-tight !font-normal";

const whyCards: { icon: LucideIcon; title: string; text: string; stat?: { from: string; to: string; note: string } }[] = [
  {
    icon: Building2,
    title: "Generate Group",
    text: "Breddad kompetens, större leveransförmåga och nya möjligheter till korsförsäljning inom gruppen.",
  },
  {
    icon: TrendingUp,
    title: "Lönsam tillväxt",
    text: "Prioritera de kundrelationer som är lönsamma, inte bara de som ger volym.",
    stat: { from: "19,9 %", to: "6,8 %", note: "Tidigare rapporterad vinstmarginal. Från en tidigare analys, inte nyverifierad." },
  },
  {
    icon: Users,
    title: "Utvecklingsteam som tjänst",
    text: "Ett erbjudande som bygger långsiktiga kundrelationer snarare än enstaka uppdrag.",
  },
  {
    icon: Sparkles,
    title: "AI och affärsutveckling",
    text: "Befintlig teknisk kompetens som även kan användas för den egna affärsgenereringen.",
  },
];

const kpis = [
  { value: "13", unit: "år", label: "sedan första kontakten" },
  { value: "4", unit: "", label: "nyckelpersoner" },
  { value: "12", unit: "", label: "utgående mejl" },
  { value: "1", unit: "", label: "registrerad webbplatssignal" },
];

const recipients = [
  { name: "Martin Liljeberg", role: "VD" },
  { name: "Victor Roos", role: "Strategy & Growth" },
  { name: "Christer Wahlund", role: "Team Manager" },
  { name: "Bengt Nilsson", role: "Affärsutveckling" },
];

const relations = [
  { name: "Martin", detail: "LinkedIn sedan 2013" },
  { name: "Christer", detail: "LinkedIn sedan 2021" },
  { name: "Victor", detail: "3 mejl" },
  { name: "Bengt", detail: "3 mejl" },
];

const steps: { n: string; icon: LucideIcon; title: string; lead?: string; items: string[] }[] = [
  {
    n: "01",
    icon: Radar,
    title: "Fånga affärssignaler",
    items: ["Digitaliseringsprojekt", "Rekryteringsbehov", "Förvärv och expansion", "AI-initiativ", "Webbplatsbesök", "Befintliga relationer"],
  },
  {
    n: "02",
    icon: Database,
    title: "Spinits affärsdata",
    items: ["CRM", "LinkedIn", "Webbplats", "Bolagsdata", "Nyheter", "Rekrytering"],
  },
  {
    n: "03",
    icon: Bot,
    title: "Intelligent GTM-motor",
    lead: "Clay och AI matchar signalerna mot det Spinit faktiskt säljer:",
    items: ["Utvecklingsteam som tjänst", "Systemutveckling", "AI-lösningar", "Generate Groups specialistkompetenser"],
  },
  {
    n: "04",
    icon: CalendarClock,
    title: "Prioriterade affärsmöjligheter varje måndag",
    items: ["Vilka bolag?", "Varför nu?", "Vilket erbjudande?", "Vem är beslutsfattare?", "Vilken historik finns?", "Hur inleder vi dialogen?"],
  },
  {
    n: "05",
    icon: Handshake,
    title: "Rätt aktivitet",
    items: ["Ring", "Mejla", "LinkedIn", "Återaktivera relationer"],
  },
];

const goals = ["Starkare pipeline", "Jämnare beläggning", "Lönsammare uppdrag"];

function Chip({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full border px-3 py-1 text-sm " +
        (dark ? "border-ink-foreground/25 text-ink-foreground/90" : "border-border bg-background text-foreground")
      }
    >
      {children}
    </span>
  );
}

function TimelineItem({
  date,
  time,
  title,
  icon: Icon,
  highlight = false,
  last = false,
  children,
}: {
  date: string;
  time?: string;
  title: string;
  icon: LucideIcon;
  highlight?: boolean;
  last?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <li className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[9rem_2.5rem_minmax(0,1fr)] md:gap-x-6">
      <div className="hidden md:block pt-2 text-right">
        <div className="mono text-xs uppercase tracking-[0.14em] text-foreground">{date}</div>
        {time && <div className="mono mt-1 text-xs text-muted-foreground">{time}</div>}
      </div>
      <div className="relative flex justify-center">
        {!last && <span aria-hidden className="absolute top-10 bottom-0 w-px bg-border" />}
        <span
          className={
            "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border " +
            (highlight ? "border-hot bg-hot text-ink-foreground" : "border-border bg-background text-ember")
          }
        >
          <Icon className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <div className={"min-w-0 " + (last ? "" : "pb-12 md:pb-14")}>
        <div className="md:hidden mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {date}
          {time ? ` · ${time}` : ""}
        </div>
        <h3 className="mt-1 md:mt-1.5 text-xl md:text-2xl leading-snug !font-normal">{title}</h3>
        {children && <div className="mt-3 space-y-4 text-base leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </li>
  );
}

function SpinitGtmPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Koncept-banner */}
      <aside className="border-b border-border bg-ember-soft" aria-label="Koncept: röstbaserad GTM-assistent">
        <div className={wrap + " py-6 md:py-8"}>
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 md:gap-6">
            <span className="relative mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-hot text-ink-foreground md:h-14 md:w-14">
              <span aria-hidden className="absolute inset-0 rounded-full bg-hot/40 motion-safe:animate-ping" />
              <Phone className="relative h-5 w-5 md:h-6 md:w-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className={kicker + " text-ember"}>Tänk dig en röstbaserad GTM-assistent</span>
                <span className="mono rounded-full border border-ember/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-ember">
                  Koncept
                </span>
              </div>
              <p className="mt-2 font-serif text-xl leading-snug text-foreground md:text-3xl">
                Och vet du vad? Man skulle kunna ringa in och få all den här informationen.
              </p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
                Perfekt för en VD, konsultchef eller konsult som ska leverera i kunduppdrag samtidigt som de behöver
                göra viss försäljning – på ett snyggt sätt.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Hero */}
      <header className="relative overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
        <div aria-hidden className="absolute inset-0 opacity-40" style={{ background: "var(--hero-lines)" }} />
        <div className={wrap + " relative pb-20 md:pb-28"}>
          <img src={logoCream.url} alt="Mindwile" className="-ml-3 h-28 w-auto md:h-36" />
          <div className={kicker + " mt-6 text-ink-foreground/80 md:mt-10"}>
            En personlig GTM-analys · December 2026
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 font-serif text-2xl md:text-3xl">
            <span>Spinit</span>
            <span aria-hidden className="text-hot">×</span>
            <span>Mindwile</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.03] tracking-tight !font-normal sm:text-5xl md:text-7xl">
            Martin, är det dags att vi gör något <em className="font-serif italic">tillsammans?</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            Vi har haft kontakt i 13 år. Under tiden har både tekniken och möjligheterna att skapa nya affärer
            förändrats radikalt.
          </p>
        </div>
      </header>

      {/* Varför Spinit */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className={kicker + " text-ember"}>Utgångsläget</div>
        <h2 className={h2}>Varför Spinit – och varför nu?</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyCards.map((card, i) => (
            <article key={card.title} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-soft text-ember">
                  <card.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl leading-snug !font-normal">{card.title}</h3>
              {card.stat && (
                <div className="mt-4 rounded-lg bg-secondary p-4">
                  <div className="flex items-baseline gap-2 font-serif text-2xl">
                    <span className="text-muted-foreground">{card.stat.from}</span>
                    <ArrowRight className="h-4 w-4 self-center text-hot" aria-hidden />
                    <span className="text-foreground">{card.stat.to}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{card.stat.note}</p>
                </div>
              )}
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-xl bg-ink p-8 text-ink-foreground md:p-12">
          <div className={kicker + " text-ink-foreground/70"}>Den strategiska frågan</div>
          <p className="mt-4 max-w-4xl font-serif text-2xl leading-snug md:text-4xl">
            Hur omsätter Spinit sin breddade leveransförmåga i fler lönsamma kundrelationer?
          </p>
        </div>
      </section>

      {/* Historia */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <div className={kicker + " text-ember"}>2013 – 2026</div>
          <h2 className={h2}>Vår gemensamma historia</h2>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
            {kpis.map((k) => (
              <div key={k.label} className="bg-background p-6 md:p-8">
                <dd className="font-serif text-5xl leading-none md:text-6xl">
                  {k.value}
                  {k.unit && <span className="ml-2 text-2xl text-muted-foreground">{k.unit}</span>}
                </dd>
                <dt className="mt-3 text-sm text-muted-foreground">{k.label}</dt>
              </div>
            ))}
          </dl>

          <ol className="mt-16">
            <TimelineItem date="29 nov 2013" title="Martin och Niklas connectar på LinkedIn" icon={Linkedin}>
              <p>Starten på en kontakt som nu har varat i 13 år.</p>
            </TimelineItem>

            <TimelineItem date="29 jan 2014" title="Ett möte om Marketing Automation bokas" icon={CalendarClock}>
              <p>
                Via Peter Lindberg bokar Niklas ett möte om Marketing Automation på Spinit den 30 januari kl. 9.
              </p>
              <blockquote className="rounded-lg border-l-2 border-hot bg-background p-4 font-serif text-xl text-foreground">
                ”Japp du är välkommen!”
                <footer className="mono mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">Martin</footer>
              </blockquote>
              <p className="text-sm">Att mötet faktiskt genomfördes är inte verifierat.</p>
            </TimelineItem>

            <TimelineItem date="Dec 2021" title="Fyra LinkedIn-meddelanden till Christer Wahlund" icon={Linkedin}>
              <p>Om martech, datadriven marknadsföring och specialistkompetens.</p>
            </TimelineItem>

            <TimelineItem date="11 nov 2026" time="13.08–13.12" title="De första fyra mejlen om GTM inför 2027" icon={Send}>
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {recipients.map((r) => (
                  <li key={r.name} className="rounded-lg border border-border bg-background p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-serif text-sm text-ink-foreground">
                      {r.name
                        .split(" ")
                        .map((p) => p.charAt(0))
                        .join("")}
                    </span>
                    <div className="mt-3 text-base font-medium text-foreground">{r.name}</div>
                    <div className="text-sm text-muted-foreground">{r.role}</div>
                  </li>
                ))}
              </ul>
            </TimelineItem>

            <TimelineItem
              date="11 nov 2026"
              time="14.28.19"
              title="Ett webbplatsbesök attribueras till Spinit AB"
              icon={MousePointerClick}
              highlight
            >
              <p>Cirka 76–80 minuter efter utskicken registreras ett besök på Mindwile.com.</p>
              <div className="rounded-xl border border-border bg-background p-5 md:p-6">
                <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
                  {[
                    { icon: Search, label: "Google", sub: "Referrer" },
                    { icon: Globe, label: "Mindwile.com", sub: "Startsidan" },
                    { icon: Radar, label: "Snitcher / Clay", sub: "Attribuerat till Spinit AB" },
                  ].map((node, i) => (
                    <div key={node.label} className="contents">
                      {i > 0 && (
                        <>
                          <ArrowRight className="hidden h-5 w-5 text-hot sm:block" aria-hidden />
                          <ArrowDown className="mx-auto h-5 w-5 text-hot sm:hidden" aria-hidden />
                        </>
                      )}
                      <div className="rounded-lg bg-secondary p-4 text-center">
                        <node.icon className="mx-auto h-5 w-5 text-ember" aria-hidden />
                        <div className="mt-2 font-medium text-foreground">{node.label}</div>
                        <div className="text-xs text-muted-foreground">{node.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-5 text-center">
                  {[
                    ["Göteborg", "Plats"],
                    ["13 sek", "Besökstid"],
                    ["1 sida", "Sidvisningar"],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <dd className="font-serif text-xl text-foreground md:text-2xl">{v}</dd>
                      <dt className="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{l}</dt>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="rounded-lg border border-dashed border-border p-4 text-sm">
                <strong className="font-semibold text-foreground">Viktigt:</strong> det här är en tidsmässig koppling.
                Det är inte ett bevis på att mejlen orsakade besöket, och det säger ingenting om vilken person som
                besökte sidan.
              </p>
            </TimelineItem>

            <TimelineItem date="13 nov 2026" title="Fyra uppföljningar" icon={Mail}>
              <p className="font-serif text-xl text-foreground">”Nya tillväxtmål. Samma gamla säljarbete?”</p>
            </TimelineItem>

            <TimelineItem date="17 nov 2026" title="Fyra nya mejl" icon={Mail}>
              <p className="font-serif text-xl text-foreground">”Vill du se 5 möjliga nya kunder?”</p>
            </TimelineItem>

            <TimelineItem date="9 dec 2026" title="Niklas går direkt till Martin" icon={Handshake} highlight last>
              <p>Inga fler automatiserade uppföljningar. Den här sidan.</p>
            </TimelineItem>
          </ol>

          {/* Relationskarta */}
          <div className="mt-20 rounded-xl border border-border bg-background p-6 md:p-12">
            <div className={kicker + " text-ember"}>Relationskarta</div>
            <h3 className="mt-3 text-2xl !font-normal md:text-3xl">Fyra vägar in till Spinit</h3>
            <div className="relative mt-10">
              <svg
                aria-hidden
                className="absolute inset-0 hidden h-full w-full text-border md:block"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {[
                  [22, 22],
                  [78, 22],
                  [22, 78],
                  [78, 78],
                ].map(([x, y]) => (
                  <line
                    key={`${x}-${y}`}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
              <div className="relative grid gap-4 md:grid-cols-2 md:gap-x-64 md:gap-y-28">
                <div className="flex justify-center md:absolute md:left-1/2 md:top-1/2 md:z-10 md:-translate-x-1/2 md:-translate-y-1/2">
                  <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-ink text-center text-ink-foreground">
                    <span className="font-serif text-2xl">Niklas</span>
                    <span className="mono mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-foreground/70">Mindwile</span>
                  </div>
                </div>
                {relations.map((r) => (
                  <div key={r.name} className="rounded-lg border border-border bg-background p-5">
                    <div className="font-serif text-2xl">{r.name}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{r.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tänk om */}
      <section className={wrap + " py-20 md:py-28"}>
        <div className="max-w-3xl">
          <div className={kicker + " text-ember"}>Möjligheten</div>
          <h2 className={h2}>Tänk om Spinit hade samma förmåga att identifiera sina nästa kunder?</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Det du precis sett är exempel på hur data, relationer, signaler och AI kombineras.
          </p>
        </div>

        <ol className="mx-auto mt-14 max-w-3xl">
          {steps.map((s, i) => {
            const engine = s.n === "03";
            return (
              <li key={s.n}>
                <div
                  className={
                    "rounded-xl border p-6 md:p-8 " +
                    (engine ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card")
                  }
                >
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 md:gap-6">
                    <span
                      className={
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full " +
                        (engine ? "bg-ink-foreground/10 text-ink-foreground" : "bg-ember-soft text-ember")
                      }
                    >
                      <s.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <div className={"mono text-xs tracking-[0.16em] " + (engine ? "text-ink-foreground/70" : "text-hot")}>
                        {s.n}
                      </div>
                      <h3 className="mt-1 text-2xl leading-snug !font-normal">{s.title}</h3>
                      {s.lead && <p className="mt-3 text-base leading-relaxed text-ink-foreground/85">{s.lead}</p>}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {s.items.map((item) => (
                          <Chip key={item} dark={engine}>
                            {item}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div aria-hidden className="flex flex-col items-center py-2 text-hot">
                    <span className="h-6 w-px bg-border" />
                    <ArrowDown className="h-5 w-5" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <p className="mx-auto mt-12 max-w-3xl text-center font-serif text-2xl leading-snug md:text-3xl">
          Inte automatisering för sakens skull, utan relevanta mänskliga dialoger.
        </p>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className={kicker + " text-center text-ember"}>Målsättningar</div>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {goals.map((g) => (
              <li key={g} className="bg-background p-6 text-center font-serif text-xl">
                {g}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Det här är målsättningar att arbeta mot, inga garantier.
          </p>
        </div>
      </section>

      {/* Avslutning */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden className="absolute inset-0 opacity-30" style={{ background: "var(--hero-lines)" }} />
        <div className={wrap + " relative py-20 md:py-28"}>
          <h2 className="max-w-4xl text-4xl leading-[1.05] tracking-tight !font-normal md:text-6xl">
            Martin, nu får du faktiskt hjälpa mig! 😉
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
            Jag har försökt få till något med Spinit sedan 2014. Nu tycker jag faktiskt att det är dags att vi gör
            slag i saken. Jag vill jobba med Spinit!
          </p>

          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-xl border border-ink-foreground/20 p-6 md:p-8">
              <div className="font-serif text-5xl text-ink-foreground/60 md:text-6xl">2014</div>
              <div className="mt-3 text-lg text-ink-foreground/80">Marketing Automation</div>
            </div>
            <div className="flex items-center justify-center text-hot">
              <ArrowRight className="hidden h-8 w-8 md:block" aria-hidden />
              <ArrowDown className="h-8 w-8 md:hidden" aria-hidden />
            </div>
            <div className="rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 p-6 md:p-8">
              <div className="font-serif text-5xl md:text-6xl">2027</div>
              <div className="mt-3 text-lg">Spinits GTM-operativsystem</div>
            </div>
          </div>

          <p className="mt-12 max-w-3xl text-lg leading-relaxed text-ink-foreground/85">
            Tänk vad vi skulle kunna åstadkomma tillsammans idag med AI, Clay, data och moderna GTM-processer. Efter
            13 års bekantskap, ett antal LinkedIn-meddelanden, tolv mejl och till och med ett registrerat
            webbplatsbesök från Spinit tänker jag att jag struntar i fler automatiserade uppföljningar och går direkt
            till dig istället. 😛
          </p>

          <p className="mt-16 max-w-5xl border-l-2 border-hot pl-6 font-serif text-3xl leading-[1.15] md:pl-10 md:text-5xl">
            Ni är grymma på att bygga system åt era kunder. Låt mig hjälpa er att bygga systemet som skapar era
            nästa kunder.
          </p>

          <div className="mt-16 flex flex-col gap-8 border-t border-ink-foreground/20 pt-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="font-serif text-2xl">Niklas Gustavsson</div>
              <div className="mono mt-2 text-xs uppercase tracking-[0.16em] text-ink-foreground/70">
                GTM Engineer · Mindwile
              </div>
              <p className="mt-3 text-ink-foreground/85">Vi bygger operativsystem för att skapa nya affärer.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://www.linkedin.com/in/niklas-gustavsson/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink-foreground px-7 py-4 text-base font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Martin, nu kör vi!
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="mailto:niklas@mindwile.se"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/40 px-7 py-4 text-base font-medium transition-colors hover:bg-ink-foreground/10"
              >
                <Mail className="h-4 w-4" aria-hidden />
                niklas@mindwile.se
              </a>
            </div>
          </div>

          <p className="mt-14 max-w-3xl text-xs leading-relaxed text-ink-foreground/60">
            Källor: tidigare bolagsresearch, LinkedIn, Outlook, Attio, Clay och Snitcher. Bolagsuppgifterna är inte
            nyverifierade. Innehållet är ett förslag, inte en garanti.
          </p>
        </div>
      </section>
    </div>
  );
}
