import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Building2,
  CalendarClock,
  Check,
  ClipboardCheck,
  Copy,
  ExternalLink,
  Database,
  Handshake,
  LayoutDashboard,
  Linkedin,
  Mail,
  MessagesSquare,
  Megaphone,
  Newspaper,
  Radar,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import logoCream from "@/assets/mindwile-logo-cream.png.asset.json";
import { meetingBooking } from "@/data/meeting-booking";
import hubShot from "@/assets/lazzo/lazzo-growth-hub-example.png.asset.json";
import chatShot from "@/assets/lazzo/lazzo-chatgpt-example.png.asset.json";

const DEMO_URL = "https://alfa.playdesc.com/s/a3c8b0b9c7f269f4040b5933ed87995ee63d";

const TITLE = "Ett personligt förslag | Mindwile";
const DESC = "Ett personligt förslag från Mindwile om ett modernt operativsystem för att skapa nya affärer.";

export const Route = createFileRoute("/s/lazzo-gtm-4b8e1d6a")({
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
  component: LazzoGtmPage,
});

const wrap = "mx-auto w-full max-w-6xl px-6";
const kicker = "mono text-[11px] tracking-[0.2em] uppercase";
const h2 = "mt-5 text-3xl md:text-5xl leading-[1.05] tracking-tight !font-normal";
const lead = "mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground";

const toc = [
  "Från reaktiv till proaktiv",
  "Vad vi bygger",
  "Målmarknad",
  "Signaler",
  "Från signal till affär",
  "ChatGPT och Claude",
  "Growth Hub",
  "Teknisk arkitektur",
  "Gemensamt lärande",
  "Implementation",
  "Affärsupplägg",
  "Gemensam ambition",
];

const today = ["Befintliga relationer", "Manuell research", "Sporadisk bearbetning"];
const tomorrow = [
  "Dynamisk målgrupp som hålls aktuell",
  "Löpande signalbevakning",
  "AI-driven research inför varje kontakt",
  "Personlig, kvalitativ bearbetning",
];

const sources: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Newspaper, title: "Omvärld", text: "Nyheter, rekryteringar och förändringar hos bolagen." },
  { icon: Database, title: "CRM", text: "Era relationer och er historik." },
  { icon: Linkedin, title: "LinkedIn", text: "Aktiviteter hos bolag och beslutsfattare." },
];

const market: [string, string][] = [
  ["Geografi", "Sverige"],
  ["Affärstyp", "B2B"],
  ["Branscher", "Industri, tjänster, teknik och andra relevanta företag"],
  ["Storlek", "Omsättningsintervall som vi fastställer gemensamt"],
  ["Roller", "VD, marknadschef, försäljningschef och affärsutvecklingschef"],
];

const signals: { icon: LucideIcon; title: string; why: string }[] = [
  {
    icon: UserPlus,
    title: "Ny VD eller marknadschef",
    why: "En ny ledare ser ofta över riktning, budskap och samarbetspartner under sin första tid.",
  },
  {
    icon: Handshake,
    title: "Förvärv och sammanslagningar",
    why: "Två varumärken och två kulturer ska bli en berättelse, både internt och mot marknaden.",
  },
  {
    icon: TrendingUp,
    title: "Expansion",
    why: "Nya marknader och nya målgrupper ställer nya krav på positionering och kommunikation.",
  },
  {
    icon: Rocket,
    title: "Lansering eller nytt erbjudande",
    why: "Ett nytt erbjudande behöver förklaras, paketeras och nå rätt personer.",
  },
  {
    icon: Target,
    title: "Ökade tillväxtambitioner och säljrekrytering",
    why: "När bolag rekryterar säljare växer behovet av tydliga budskap och stöd i kunddialogen.",
  },
  {
    icon: Megaphone,
    title: "Förändrad digital närvaro",
    why: "Ny webbplats, ny ton eller ändrad aktivitet tyder på att kommunikationen är under omprövning.",
  },
  {
    icon: UserCheck,
    title: "Tidigare kontakter som byter arbetsgivare",
    why: "En person som redan känner Lazzo är en naturlig väg in i ett nytt bolag.",
  },
];

const signalSteps = [
  "Verifierad research om bolaget",
  "Relevans för Lazzo",
  "Rätt kontaktperson",
  "Er historik med bolaget",
  "Matchning mot ert erbjudande",
  "Prioritering",
  "Personliga utkast för e-post och LinkedIn",
  "Loggning i CRM",
];

type Channel = "email" | "linkedin";
const demoCompanies: { name: string; signal: string; contact: string; match: string; drafts: Record<Channel, string> }[] = [
  {
    name: "Industribolag A",
    signal: "Ny VD",
    contact: "VD (ny i rollen)",
    match: "Positionering och strategisk kommunikation vid ledarskifte",
    drafts: {
      email:
        "Hej Anna,\n\nGrattis till den nya rollen som VD för Industribolag A. De första månaderna brukar handla om att sätta riktning, och om hur den ska berättas för kunder och medarbetare.\n\nVi på Lazzo arbetar med strategisk kommunikation och varumärkespositionering för B2B-bolag. Om du vill bolla tankar om hur er berättelse kan stödja det du vill åstadkomma tar jag gärna ett kort samtal.\n\nVänliga hälsningar\nJan",
      linkedin:
        "Hej Anna, grattis till VD-rollen på Industribolag A! Jag arbetar med positionering och strategisk kommunikation för B2B-bolag och delar gärna några erfarenheter från liknande ledarskiften. Hör av dig om det är intressant.",
    },
  },
  {
    name: "Teknikbolag B",
    signal: "Nytt affärsområde",
    contact: "Marknadschef",
    match: "Paketering och lansering av nytt erbjudande",
    drafts: {
      email:
        "Hej Erik,\n\nJag såg att Teknikbolag B startar ett nytt affärsområde. Ett nytt erbjudande behöver ofta en tydlig egen plats bredvid det ni redan är kända för.\n\nVi på Lazzo hjälper B2B-bolag att positionera och kommunicera nya erbjudanden. Vill du se hur vi har tänkt i liknande lägen?\n\nVänliga hälsningar\nJan",
      linkedin:
        "Hej Erik, spännande med ert nya affärsområde. Jag arbetar med positionering av nya B2B-erbjudanden och delar gärna hur andra har gjort i samma läge, om du vill.",
    },
  },
  {
    name: "Tjänstebolag C",
    signal: "Förvärv",
    contact: "Försäljningschef",
    match: "Gemensam berättelse och kunddialog efter förvärv",
    drafts: {
      email:
        "Hej Maria,\n\nJag läste om ert förvärv. Efter ett förvärv undrar kunderna ofta vad som förändras för dem, och säljarna behöver ett gemensamt svar.\n\nVi på Lazzo arbetar med kommunikation och kundutveckling i just sådana skeden. Ska vi ta ett kort samtal om hur ni tänker kring budskapet mot kunderna?\n\nVänliga hälsningar\nJan",
      linkedin:
        "Hej Maria, grattis till förvärvet. Jag arbetar med kommunikation mot kunder i samband med förvärv och delar gärna några erfarenheter om det passar.",
    },
  },
];

const chat: { who: "jan" | "ai"; text: string; list?: string[] }[] = [
  { who: "jan", text: "Vilka företag bör jag bearbeta den här veckan, och varför?" },
  {
    who: "ai",
    text: "Jag har gått igenom nya signaler och er historik i CRM. Tre bolag sticker ut:",
    list: [
      "Industribolag A – ny VD sedan två veckor. Ingen tidigare kontakt.",
      "Teknikbolag B – startar ett nytt affärsområde. Ni träffade marknadschefen 2025.",
      "Tjänstebolag C – har förvärvat en konkurrent. En tidigare kontakt arbetar där nu.",
    ],
  },
  { who: "jan", text: "Ta fram ett personligt mejl och ett LinkedIn-meddelande till vart och ett." },
  { who: "ai", text: "Klart. Sex utkast ligger för granskning i er Growth Hub. Inget skickas förrän du har godkänt." },
  { who: "jan", text: "Jag har godkänt A och B. Spara dem som affärsmöjligheter och lägg en uppföljning om en vecka." },
  { who: "ai", text: "Sparat i CRM: två affärsmöjligheter, två aktiviteter och två uppföljningar den kommande veckan." },
];

const weeks: { n: string; title: string; items: string[] }[] = [
  { n: "Vecka 1", title: "Grunden", items: ["Målgrupp", "Arkitektur", "Signaler", "Genomgång av befintliga system"] },
  { n: "Vecka 2", title: "Data och signaler", items: ["Data", "Research", "Signalflöden"] },
  { n: "Vecka 3", title: "Arbetsytan", items: ["Growth Hub", "Meddelandeutkast och godkännande", "E-post, LinkedIn och CRM"] },
  { n: "Vecka 4", title: "I drift", items: ["Integration med ChatGPT och Claude", "Test", "Driftsättning", "Dokumentation och överlämning"] },
];

const deliverables = [
  "Dynamisk TAM",
  "Kontaktdata",
  "Signalbevakning",
  "Prioritering",
  "Utkast och godkännande",
  "Egen arbetsyta",
  "AI-gränssnitt",
  "CRM-loggning",
  "Dokumentation",
];

const licences: [string, string, string][] = [
  ["ChatGPT och Claude", "Arbetsgränssnitt", "Har ni redan"],
  ["Clay", "Data och signaler", "ca 5 000 kr/mån"],
  ["LinkupAPI", "LinkedIn-integration", "ca 400 kr/mån"],
  ["CRM", "Attio eller motsvarande. Upsales kan fungera.", "Enligt val"],
  ["Vercel", "Drift av Growth Hub", "ca 500 kr/mån"],
];

function SectionHead({ n, label, title, children }: { n: number; label: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-3xl">
      <div className={kicker + " text-ember"}>
        <span className="text-hot">{String(n).padStart(2, "0")}</span> · {label}
      </div>
      <h2 className={h2}>{title}</h2>
      {children && <div className={lead}>{children}</div>}
    </div>
  );
}

function Down() {
  return (
    <div aria-hidden className="flex flex-col items-center py-2 text-hot">
      <span className="h-5 w-px bg-border" />
      <ArrowDown className="h-5 w-5" />
    </div>
  );
}

function Node({ icon: Icon, title, text, dark = false }: { icon: LucideIcon; title: string; text: string; dark?: boolean }) {
  return (
    <div className={"rounded-xl border p-5 md:p-6 " + (dark ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card")}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
        <span
          className={
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full " +
            (dark ? "bg-ink-foreground/10 text-ink-foreground" : "bg-ember-soft text-ember")
          }
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl leading-snug !font-normal">{title}</h3>
          <p className={"mt-1 text-sm leading-relaxed " + (dark ? "text-ink-foreground/80" : "text-muted-foreground")}>{text}</p>
        </div>
      </div>
    </div>
  );
}

function Illustrative({ children }: { children: React.ReactNode }) {
  return (
    <span className="mono inline-flex items-center rounded-full border border-hot/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-hot">
      {children}
    </span>
  );
}

function DemoButton({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "inline-flex items-center justify-center gap-2 rounded-md px-7 py-4 text-base font-semibold transition-opacity hover:opacity-90 " +
        (dark ? "bg-ink-foreground text-ink" : "bg-ink text-ink-foreground")
      }
    >
      Öppna klickbar demo av Growth Hub
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
    </a>
  );
}

function DemoNote({ dark = false }: { dark?: boolean }) {
  return (
    <p className={"border-l-2 border-hot pl-4 text-sm leading-relaxed " + (dark ? "text-ink-foreground/80" : "text-muted-foreground")}>
      <strong className={"font-semibold " + (dark ? "text-ink-foreground" : "text-foreground")}>Illustrativt.</strong>{" "}
      Skärmbilderna och den klickbara demon kommer från en tidigare demo. De visar kollektivtrafikbolag och
      simulerade kontaktpersoner. Lazzos faktiska målgrupp i det här projektet är B2B utanför kollektivtrafiken.
    </p>
  );
}

function Shot({ asset, width, height, alt, caption, dark = false }: { asset: { url: string }; width: number; height: number; alt: string; caption: string; dark?: boolean }) {
  return (
    <figure className={"mt-12 " + (width > 1500 ? "2xl:-mx-40" : "")}>
      <a
        href={asset.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={caption + " – öppna bilden i full storlek"}
        className={"block overflow-hidden rounded-xl border shadow-sm " + (dark ? "border-ink-foreground/20" : "border-border")}
      >
        <img src={asset.url} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full" />
      </a>
      <figcaption className={"mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm " + (dark ? "text-ink-foreground/80" : "text-muted-foreground")}>
        <span className={"font-medium " + (dark ? "text-ink-foreground" : "text-foreground")}>{caption}</span>
        <span>Tryck på bilden för att se den i full storlek.</span>
      </figcaption>
    </figure>
  );
}

function Demo() {
  const [company, setCompany] = useState(0);
  const [channel, setChannel] = useState<Channel>("email");
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [approved, setApproved] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const current = demoCompanies[company] ?? demoCompanies[0]!;
  const key = `${company}-${channel}`;
  const text = edits[key] ?? current.drafts[channel];
  const isApproved = approved[key] === true;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-12 overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-cream-dim px-5 py-4 md:px-8">
        <div className="font-serif text-xl">Prova flödet</div>
        <Illustrative>Illustrativ demo · fiktiva företag · inget skickas</Illustrative>
      </div>
      <div className="grid lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="border-b border-border p-5 md:p-8 lg:border-b-0 lg:border-r">
          <div className={kicker + " text-muted-foreground"}>1 · Välj företag</div>
          <div className="mt-4 grid gap-2">
            {demoCompanies.map((c, i) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setCompany(i)}
                aria-pressed={i === company}
                className={
                  "rounded-lg border p-4 text-left transition-colors " +
                  (i === company ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-ember")
                }
              >
                <div className="font-medium">{c.name}</div>
                <div className={"mt-1 text-sm " + (i === company ? "text-ink-foreground/75" : "text-muted-foreground")}>
                  Signal: {c.signal}
                </div>
              </button>
            ))}
          </div>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Kontaktperson</dt>
              <dd className="mt-1">{current.contact}</dd>
            </div>
            <div>
              <dt className="mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Matchning mot erbjudande</dt>
              <dd className="mt-1">{current.match}</dd>
            </div>
          </dl>
        </div>
        <div className="min-w-0 p-5 md:p-8">
          <div className={kicker + " text-muted-foreground"}>2 · Välj kanal</div>
          <div className="mt-4 inline-flex rounded-lg border border-border p-1">
            {(
              [
                ["email", "E-post", Mail],
                ["linkedin", "LinkedIn", Linkedin],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setChannel(id)}
                aria-pressed={channel === id}
                className={
                  "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors " +
                  (channel === id ? "bg-ink text-ink-foreground" : "text-muted-foreground hover:text-foreground")
                }
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
              </button>
            ))}
          </div>
          <label htmlFor="demo-draft" className={kicker + " mt-8 block text-muted-foreground"}>
            3 · Granska och redigera utkastet
          </label>
          <textarea
            id="demo-draft"
            value={text}
            onChange={(e) => {
              setEdits((prev) => ({ ...prev, [key]: e.target.value }));
              setApproved((prev) => ({ ...prev, [key]: false }));
            }}
            rows={channel === "email" ? 11 : 5}
            className="mt-4 w-full rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setApproved((prev) => ({ ...prev, [key]: !isApproved }))}
              className={
                "inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 " +
                (isApproved ? "border border-ink text-foreground" : "bg-ink text-ink-foreground")
              }
            >
              <Check className="h-4 w-4" aria-hidden />
              {isApproved ? "Godkänt" : "Godkänn utkastet"}
            </button>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-ember"
            >
              <Copy className="h-4 w-4" aria-hidden />
              {copied ? "Kopierat" : "Kopiera texten"}
            </button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
            {isApproved
              ? "Godkänt här i din webbläsare. I den riktiga lösningen skulle meddelandet nu kunna skickas och loggas i CRM. Här händer ingenting."
              : "Dina ändringar stannar i din webbläsare. Inget sparas och inget skickas."}
          </p>
        </div>
      </div>
    </div>
  );
}

function LazzoGtmPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <header className="relative overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
        <div aria-hidden className="absolute inset-0 opacity-40" style={{ background: "var(--hero-lines)" }} />
        <div className={wrap + " relative pb-20 md:pb-28"}>
          <img src={logoCream.url} alt="Mindwile" className="-ml-3 h-28 w-auto md:h-36" />
          <div className={kicker + " mt-6 text-ink-foreground/80 md:mt-10"}>
            Personligt förslag till Jan Brissman · 10 december 2026
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 font-serif text-2xl md:text-3xl">
            <span>Lazzo</span>
            <span aria-hidden className="text-hot">×</span>
            <span>Mindwile</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.03] tracking-tight !font-normal sm:text-5xl md:text-7xl">
            Ett modernt operativsystem för att skapa <em className="font-serif italic">nya affärer</em>
          </h1>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Mindwile", "Vi bygger operativsystem för att skapa nya affärer."],
              ["Lazzo", "Ni har gedigen kompetens inom strategisk kommunikation, varumärkespositionering och kundutveckling."],
              ["Utmaningen", "Att kontinuerligt identifiera företag som har behov av er kompetens, och ta kontakt vid rätt tillfälle."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-ink-foreground/25 pt-5">
                <div className={kicker + " text-ink-foreground/70"}>{t}</div>
                <p className="mt-3 text-lg leading-relaxed text-ink-foreground/90">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Syfte + innehåll */}
      <section className="border-b border-border bg-cream-dim">
        <div className={wrap + " grid gap-10 py-16 md:grid-cols-[minmax(0,1fr)_20rem] md:py-20"}>
          <div>
            <div className={kicker + " text-ember"}>Syftet</div>
            <p className="mt-5 font-serif text-2xl leading-snug md:text-4xl">
              En modern, AI-driven GTM-struktur för Lazzo. Främst för era B2B-affärer utanför kollektivtrafiken, och
              med ett gemensamt lärande på vägen.
            </p>
            <div className="mt-8">
              <DemoButton />
            </div>
          </div>
          <ol className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2 md:grid-cols-1">
            {toc.map((t, i) => (
              <li key={t} className="flex gap-3 border-b border-border py-1.5">
                <span className="mono text-xs text-hot">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-muted-foreground">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 1 */}
      <section className={wrap + " py-20 md:py-28"}>
        <SectionHead n={1} label="Förändringen" title="Från reaktiv till proaktiv affärsutveckling" />
        <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <div className={kicker + " text-muted-foreground"}>Idag</div>
            <ul className="mt-5 space-y-3">
              {today.map((t) => (
                <li key={t} className="flex items-start gap-3 text-lg text-muted-foreground">
                  <X className="mt-1.5 h-4 w-4 shrink-0" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center text-hot">
            <ArrowRight className="hidden h-8 w-8 md:block" aria-hidden />
            <ArrowDown className="h-8 w-8 md:hidden" aria-hidden />
          </div>
          <div className="rounded-xl border border-ink bg-ink p-6 text-ink-foreground md:p-8">
            <div className={kicker + " text-ink-foreground/70"}>Med ett operativsystem</div>
            <ul className="mt-5 space-y-3">
              {tomorrow.map((t) => (
                <li key={t} className="flex items-start gap-3 text-lg">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-hot" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 max-w-3xl border-l-2 border-hot pl-6 font-serif text-2xl leading-snug md:text-3xl">
          Vi ska inte automatisera bort relationen. Vi ska ge den bättre underlag och bättre tajmning.
        </p>
      </section>

      {/* 2 */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <SectionHead n={2} label="Lösningen" title="Vad vi bygger">
            Ett sammanhängande flöde, från marknad till dokumenterad dialog.
          </SectionHead>
          <div className="mx-auto mt-14 max-w-3xl">
            <Node icon={Target} title="TAM – er totala målmarknad" text="De företag och beslutsfattare som är relevanta för Lazzo. Listan hålls aktuell." />
            <Down />
            <div className="grid gap-3 sm:grid-cols-3">
              {sources.map((s) => (
                <div key={s.title} className="rounded-xl border border-border bg-card p-5">
                  <s.icon className="h-5 w-5 text-ember" aria-hidden />
                  <h3 className="mt-3 text-lg !font-normal">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
            <Down />
            <Node icon={Radar} title="Clay – data- och signalmotor" text="Samlar, berikar och bevakar bolag och kontaktpersoner." />
            <Down />
            <Node
              dark
              icon={Sparkles}
              title="Lazzo Intelligence"
              text="AI som utgår från ert erbjudande, era case, er kompetens och era relationer."
            />
            <Down />
            <div className="grid gap-3 sm:grid-cols-2">
              <Node icon={MessagesSquare} title="ChatGPT och Claude" text="Fråga, prioritera och be om utkast i vanligt språk." />
              <Node icon={LayoutDashboard} title="Lazzos egna Growth Hub" text="En egen arbetsyta för signaler, möjligheter och utkast." />
            </div>
            <Down />
            <div className="rounded-xl border-2 border-hot bg-background p-5 md:p-6">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-hot text-ink-foreground">
                  <ClipboardCheck className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl leading-snug !font-normal">Mänsklig granskning och godkännande</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Ni läser, justerar och godkänner. Inget går ut utan att en människa har sagt ja.
                  </p>
                </div>
              </div>
            </div>
            <Down />
            <div className="grid gap-3 sm:grid-cols-2">
              <Node icon={Mail} title="E-post" text="Personliga mejl från er egen adress." />
              <Node icon={Linkedin} title="LinkedIn" text="Personliga meddelanden i ert eget namn." />
            </div>
            <Down />
            <Node icon={Database} title="CRM" text="Kontakter, aktiviteter och uppföljningar dokumenteras." />
          </div>
        </div>
      </section>

      {/* 3 */}
      <section className={wrap + " py-20 md:py-28"}>
        <SectionHead n={3} label="Målmarknad" title="Vilka vi ska hitta">
          Vi utgår från era befintliga kundcase och erbjudanden. Sedan identifierar och berikar vi de företag och
          beslutsfattare som liknar dem. Resultatet är en dynamisk TAM som uppdateras löpande.
        </SectionHead>
        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <dl className="overflow-hidden rounded-xl border border-border">
            {market.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-border p-5 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 md:p-6">
                <dt className="mono pt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">{k}</dt>
                <dd className="font-serif text-xl leading-snug md:text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl border border-dashed border-hot/50 p-6 md:p-8">
            <div className={kicker + " text-hot"}>Ingår inte</div>
            <h3 className="mt-4 text-2xl leading-snug !font-normal">Kollektivtrafikbolag</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Länstrafik och kollektivtrafik ligger utanför målgruppen i det här förslaget. Fokus är era övriga
              B2B-affärer.
            </p>
          </div>
        </div>
      </section>

      {/* 4 */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <SectionHead n={4} label="Signaler" title="Händelser som gör er kompetens aktuell">
            En signal är inte detsamma som ett köpbehov. Den är ett relevant skäl att höra av sig, just nu.
          </SectionHead>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {signals.map((s, i) => (
              <article key={s.title} className="flex flex-col rounded-xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember-soft text-ember">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="mono text-xs text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl leading-snug !font-normal">{s.title}</h3>
                <div className={kicker + " mt-5 text-muted-foreground"}>Varför det är relevant</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.why}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 */}
      <section className={wrap + " py-20 md:py-28"}>
        <SectionHead n={5} label="Arbetsflödet" title="Från signal till affär">
          Varje signal går samma väg innan den hamnar hos er.
        </SectionHead>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {signalSteps.map((s, i) => (
            <li key={s} className="bg-background p-5 md:p-6">
              <div className="mono text-xs tracking-[0.16em] text-hot">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-2 font-serif text-lg leading-snug md:text-xl">{s}</div>
            </li>
          ))}
        </ol>
        <Demo />
      </section>

      {/* 6 */}
      <section className="bg-ink text-ink-foreground">
        <div className={wrap + " grid gap-12 pt-20 md:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"}>
          <div>
            <div className={kicker + " text-ink-foreground/70"}>
              <span className="text-hot">06</span> · Arbetsgränssnitt
            </div>
            <h2 className={h2}>ChatGPT och Claude som arbetsgränssnitt</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-foreground/85">
              Du arbetar i de verktyg du redan har. Frågan ställs i vanligt språk, och svaret bygger på era signaler
              och er historik.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                "Du frågar vilka företag du bör bearbeta, och varför.",
                "AI prioriterar utifrån signaler och historik.",
                "Du ber om personliga utkast för e-post och LinkedIn.",
                "Du granskar och godkänner.",
                "Du ber AI spara affärsmöjligheter och uppföljningar i CRM.",
              ].map((t, i) => (
                <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="mono pt-1 text-xs text-hot">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-ink-foreground/90">{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-xl bg-background p-5 text-foreground md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-2 font-medium">
                <Bot className="h-5 w-5 text-ember" aria-hidden />
                Exempelkonversation
              </div>
              <Illustrative>Illustrativt exempel</Illustrative>
            </div>
            <div className="mt-5 space-y-4">
              {chat.map((m, i) => (
                <div key={i} className={"flex " + (m.who === "jan" ? "justify-end" : "justify-start")}>
                  <div
                    className={
                      "max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed " +
                      (m.who === "jan" ? "bg-ink text-ink-foreground" : "bg-secondary text-foreground")
                    }
                  >
                    <div className={"mono mb-1 text-[10px] uppercase tracking-[0.14em] " + (m.who === "jan" ? "text-ink-foreground/65" : "text-muted-foreground")}>
                      {m.who === "jan" ? "Jan" : "AI"}
                    </div>
                    {m.text}
                    {m.list && (
                      <ul className="mt-2 space-y-1.5">
                        {m.list.map((l) => (
                          <li key={l} className="border-l-2 border-hot pl-3">
                            {l}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={wrap + " pb-20 md:pb-28"}>
          <div className="mx-auto max-w-4xl">
            <Shot dark asset={chatShot} width={1092} height={947} alt="Skärmbild av ChatGPT som listar veckans företag med signaler och föreslagna kontaktvägar" caption="Exempel på hur ni kan arbeta via ChatGPT" />
            <div className="mt-8 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
              <DemoNote dark />
              <DemoButton dark />
            </div>
          </div>
        </div>
      </section>

      {/* 7 */}
      <section className={wrap + " py-20 md:py-28"}>
        <SectionHead n={7} label="Egen arbetsyta" title="Lazzos egna Growth Hub">
          En plats där ni ser vad som händer i er marknad och vad som väntar på er. Bilden nedan är ett exempel på
          hur en sådan lösning kan se ut.
        </SectionHead>
        <Shot asset={hubShot} width={2048} height={1058} alt="Skärmbild av en Growth Hub med prioriterade företag, signaler, kontaktpersoner och mejlutkast" caption="Exempel på hur Growth Hub kan se ut" />
        <div className="mt-8 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <DemoNote />
          <DemoButton />
        </div>
      </section>

      {/* 8 */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <SectionHead n={8} label="Teknik" title="Teknisk arkitektur">
            Tre lager. Ni arbetar i det översta, och resten sköter sig i bakgrunden.
          </SectionHead>
          <div className="mx-auto mt-14 max-w-4xl">
            <div className={kicker + " text-muted-foreground"}>Där ni arbetar</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                [MessagesSquare, "ChatGPT"],
                [MessagesSquare, "Claude"],
                [LayoutDashboard, "Egen Growth Hub"],
              ].map(([Icon, label]) => {
                const I = Icon as LucideIcon;
                return (
                  <div key={label as string} className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 font-serif text-xl">
                    <I className="h-5 w-5 shrink-0 text-ember" aria-hidden />
                    {label as string}
                  </div>
                );
              })}
            </div>
            <Down />
            <div className="rounded-xl border border-ink bg-ink p-5 text-center text-ink-foreground md:p-6">
              <div className={kicker + " text-ink-foreground/70"}>Kopplingen</div>
              <div className="mt-2 font-serif text-2xl">Integrationer · API · MCP</div>
            </div>
            <Down />
            <div className={kicker + " text-muted-foreground"}>System i bakgrunden</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                [Radar, "Clay", "Data och signaler"],
                [Database, "CRM", "Attio, eller Upsales om integrationen fungerar"],
                [Linkedin, "LinkupAPI", "LinkedIn-integration"],
              ].map(([Icon, label, sub]) => {
                const I = Icon as LucideIcon;
                return (
                  <div key={label as string} className="rounded-xl border border-border bg-card p-5">
                    <I className="h-5 w-5 text-ember" aria-hidden />
                    <div className="mt-3 font-serif text-xl">{label as string}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{sub as string}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
              Drift: <span className="font-medium text-foreground">Vercel</span>
            </div>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-3">
            {[
              [Database, "Ert CRM får vara kvar", "Det finns inget egenvärde i att byta ett CRM som fungerar. CRM loggar kontakter, aktiviteter och uppföljningar."],
              [ShieldCheck, "Verifieras vid implementation", "Integrationsbehörigheter, dataskydd, leverantörsvillkor och säkerhet går vi igenom innan något kopplas in."],
              [ClipboardCheck, "Godkännande först", "Inga meddelanden skickas utan att ni har godkänt dem."],
            ].map(([Icon, t, d]) => {
              const I = Icon as LucideIcon;
              return (
                <div key={t as string} className="border-t border-border pt-5">
                  <I className="h-5 w-5 text-ember" aria-hidden />
                  <h3 className="mt-3 text-xl !font-normal">{t as string}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 */}
      <section className={wrap + " py-20 md:py-28"}>
        <SectionHead n={9} label="Samarbetet" title="Gemensamt lärande">
          Lazzo blir ett verkligt case. Tillsammans lär vi oss vilka signaler som fungerar och hur arbetssätt och
          befintliga system kan förbättras.
        </SectionHead>
        <div className="mt-12 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-ember" aria-hidden />
              <h3 className="text-2xl !font-normal">Lazzo</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["Strategi", "Kommunikation", "Positionering", "Marketing Automation"].map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1 text-sm">{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center font-serif text-4xl text-hot" aria-hidden>
            +
          </div>
          <div className="rounded-xl border border-border bg-card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-ember" aria-hidden />
              <h3 className="text-2xl !font-normal">Mindwile</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["Data", "AI", "Automation", "GTM Engineering"].map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1 text-sm">{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
          Erfarenheterna kan på sikt bli relevanta i era egna kunduppdrag. Det här förslaget gäller dock bara Lazzos
          egen affärsutveckling.
        </p>
      </section>

      {/* 10 */}
      <section className="border-y border-border bg-cream-dim">
        <div className={wrap + " py-20 md:py-28"}>
          <SectionHead n={10} label="Tidplan" title="Implementation på cirka en månad">
            De första operativa flödena kommer igång successivt under månaden.
          </SectionHead>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {weeks.map((w, i) => (
              <li key={w.n} className="relative rounded-xl border border-border bg-background p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-ink-foreground">
                    {i + 1}
                  </span>
                  <span className="mono text-xs uppercase tracking-[0.16em] text-hot">{w.n}</span>
                </div>
                <h3 className="mt-5 text-2xl !font-normal">{w.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {w.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-hot" />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-xl border border-border bg-background p-6 md:p-10">
            <div className="flex items-center gap-3">
              <CalendarClock className="h-5 w-5 text-ember" aria-hidden />
              <h3 className="text-2xl !font-normal">Det här levereras</h3>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 border-b border-border pb-3">
                  <Check className="h-4 w-4 shrink-0 text-hot" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 11 */}
      <section className={wrap + " py-20 md:py-28"}>
        <SectionHead n={11} label="Villkor" title="Affärsupplägg" />
        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="rounded-xl bg-ink p-7 text-ink-foreground md:p-10">
            <div className={kicker + " text-ink-foreground/70"}>Fast implementationspris</div>
            <div className="mt-4 font-serif text-5xl leading-none md:text-6xl">72 000 kr</div>
            <div className="mt-2 text-ink-foreground/75">exkl. moms</div>
            <dl className="mt-8 space-y-4 border-t border-ink-foreground/20 pt-6">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4">
                <dt className="text-ink-foreground/85">50 % faktureras vid uppstart</dt>
                <dd className="font-serif text-xl">36 000 kr</dd>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4">
                <dt className="text-ink-foreground/85">50 % när allt är igång, efter cirka en månad</dt>
                <dd className="font-serif text-xl">36 000 kr</dd>
              </div>
            </dl>
            <p className="mt-8 text-sm leading-relaxed text-ink-foreground/75">
              Start ganska omgående, enligt överenskommelse.
            </p>
          </div>
          <div className="min-w-0 rounded-xl border border-border p-6 md:p-10">
            <div className={kicker + " text-ember"}>Licenser och drift</div>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Tjänst</th>
                    <th className="py-2 pr-4 font-medium">Används till</th>
                    <th className="py-2 text-right font-medium">Kostnad</th>
                  </tr>
                </thead>
                <tbody>
                  {licences.map(([n, u, c]) => (
                    <tr key={n} className="border-b border-border">
                      <td className="py-3 pr-4 font-medium">{n}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{u}</td>
                      <td className="py-3 text-right whitespace-nowrap">{c}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={2} className="pt-4 pr-4 font-medium">Summa nya uppskattade kostnader</td>
                    <td className="pt-4 text-right font-serif text-2xl whitespace-nowrap">5 900 kr/mån</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Exklusive eventuell ny CRM-licens. Kostnader för API och förbrukning kan tillkomma. Beloppen är
              uppskattningar.
            </p>
          </div>
        </div>
      </section>

      {/* 12 */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden className="absolute inset-0 opacity-30" style={{ background: "var(--hero-lines)" }} />
        <div className={wrap + " relative py-20 md:py-28"}>
          <div className={kicker + " text-ink-foreground/70"}>
            <span className="text-hot">12</span> · Gemensam ambition
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border-t border-ink-foreground/25 pt-6">
              <h3 className="text-2xl !font-normal md:text-3xl">Lazzo äger strukturen</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-foreground/85">
                Det vi bygger är ert. Ni äger det och utvecklar det vidare i den takt ni vill.
              </p>
            </div>
            <div className="border-t border-ink-foreground/25 pt-6">
              <h3 className="text-2xl !font-normal md:text-3xl">Kvalitet framför volym</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-foreground/85">
                Målet är rätt antal kvalitativa dialoger, inte så många utskick som möjligt.
              </p>
            </div>
          </div>

          <h2 className="mt-20 max-w-4xl text-4xl leading-[1.05] tracking-tight !font-normal md:text-7xl">
            Jan, ska vi börja <em className="font-serif italic">bygga?</em>
          </h2>

          <div className="mt-14 flex flex-col gap-8 border-t border-ink-foreground/20 pt-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="font-serif text-2xl">Niklas Gustavsson</div>
              <div className="mono mt-2 text-xs uppercase tracking-[0.16em] text-ink-foreground/70">Mindwile</div>
              <p className="mt-3 text-ink-foreground/85">Vi bygger operativsystem för att skapa nya affärer.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={meetingBooking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink-foreground px-7 py-4 text-base font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Boka en tid med Niklas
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
            Det här är ett förslag. Exempelföretag, konversation och Growth Hub-skiss är illustrativa. Licenskostnader
            är uppskattningar, och integrationer verifieras vid implementation.
          </p>
        </div>
      </section>
    </div>
  );
}
