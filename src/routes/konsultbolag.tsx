import { createFileRoute } from "@tanstack/react-router";
import { MeetingCalendar } from "@/components/meeting-calendar";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Egen säljmaskin för konsultbolag | Mindwile";
const DESC =
  "För VD på konsultbolag: sluta vara flaskhalsen i försäljningen. Vi bygger er egen signaldrivna säljmaskin — i er miljö, med er data, ägd av er. Boka 30 minuter.";

export const Route = createFileRoute("/konsultbolag")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/konsultbolag" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/konsultbolag" }],
  }),
  component: KonsultbolagPage,
});

const PAINS = [
  "Du är både VD och bolagets bästa säljare — och kalendern är full.",
  "Pipelinen går upp och ner i takt med hur mycket tid du hade förra kvartalet.",
  "Nätverket har burit bolaget, men det börjar ta slut.",
  "Du har köpt leads eller bokade möten — och fått börja om varje gång.",
];

const STEPS = [
  { l: "01", t: "Kartlägg marknaden", d: "Vi räknar ut er faktiska marknad: vilka bolag som kan köpa det ni säljer." },
  { l: "02", t: "Samla kontext", d: "Vi samlar kontexten kring varje bolag — vilka de är och vad som händer hos dem." },
  { l: "03", t: "Bevaka signaler", d: "Vi bevakar köpsignaler: nya projekt, ledningsbyten, rekryteringar som inte går i mål." },
  { l: "04", t: "Prioritera", d: "Varje vecka lyfts de bolag fram som är mest redo — topp-N, inte en lång lista." },
  { l: "05", t: "Agera", d: "Rätt person får rätt möjlighet med underlag att agera, oavsett kanal." },
];

const GAINS = [
  { t: "Ni äger maskinen", d: "Byggd i er egen miljö, med er data. Ingen inlåsning, inga köpta leads." },
  { t: "Timing framför volym", d: "Ni pratar med bolag när extern hjälp faktiskt står på deras agenda." },
  { t: "Försäljning utan att allt hänger på dig", d: "Processen sitter i systemet — inte i en enda persons kalender." },
  { t: "Ni väljer själva", d: "Vi kör maskinen åt er, eller lär er ta över rodret." },
];

const FAQ = [
  ["Behöver vi en säljavdelning?", "Nej. Upplägget är byggt för bolag där VD:n säljer själv. Maskinen avlastar dig direkt."],
  ["Är det inte bara att anställa en säljare?", "En till säljare utan infrastruktur runt sig ger samma problem med en ny person. Maskinen är infrastrukturen."],
  ["Vad händer på mötet?", "30 minuter. Vi tittar på era bästa affärer hittills och vilka signaler som gick före dem. Ingen förberedelse krävs."],
  ["Vad lovar ni inte?", "Vi stänger inga affärer åt er. Arbetet slutar vid en kvalitetssäkrad möjlighet framför rätt person — förtroendet bygger ni."],
];

function scrollToBook() {
  document.getElementById("boka")?.scrollIntoView({ behavior: "smooth" });
}

function CTA() {
  return (
    <button
      onClick={scrollToBook}
      className={
        "rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-white shadow-sm hover:brightness-95 transition"
      }
    >
      Boka 30 minuter →
    </button>
  );
}

function KonsultbolagPage() {

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24">
        <Eyebrow>För VD på konsultbolag</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.06] max-w-4xl">
          Bolaget ska inte växa i takt med{" "}
          <span className="italic-accent">din kalender</span>.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Vi bygger er egen säljmaskin. Den hittar rätt bolag, fångar signalerna
          som visar när de behöver hjälp och lägger rätt möjlighet framför dig —
          i er miljö, med er data, ägd av er.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <CTA />
          <span className="text-sm text-muted-foreground">
            Kostnadsfritt · 30 min · Ingen förberedelse
          </span>
        </div>
      </section>

      {/* Pains */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-2">
          <div>
            <div className="mono text-[11px] tracking-[0.18em] text-ember">KÄNNER DU IGEN DIG?</div>
            <h2 className="mt-4 text-3xl md:text-4xl leading-tight">
              ”Jag hinner inte sälja lika mycket som förut.”
            </h2>
            <p className="mt-5 text-ink-foreground/75 leading-relaxed">
              Det låter som tidsbrist. Men det verkliga problemet är att hela
              affären ligger i en enda persons kalender.
            </p>
          </div>
          <ul className="space-y-4">
            {PAINS.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl bg-ink-foreground/5 ring-1 ring-ink-foreground/10 p-5">
                <span className="text-ember">—</span>
                <span className="text-ink-foreground/90">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Eyebrow>Så fungerar maskinen</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
          Fem steg från marknad till <span className="italic-accent">möjlighet</span>.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-5">
          {STEPS.map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-6">
              <div className="font-serif italic text-4xl text-ember">{s.l}</div>
              <h3 className="mt-3 text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gains */}
      <section className="bg-card border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Det här får ni</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
            Förtroende säljer. <span className="italic-accent">Systemet</span> hittar samtalen.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {GAINS.map((g) => (
              <div key={g.t} className="rounded-2xl bg-background border border-border p-7">
                <h3 className="text-xl">{g.t}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{g.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <CTA />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <Eyebrow>Vanliga frågor</Eyebrow>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between gap-4 text-lg">
                {q}
                <span className="text-ember transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Book */}
      <section id="boka" className="bg-ink text-ink-foreground scroll-mt-20">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="text-center">
            <div className="mono text-[11px] tracking-[0.18em] text-ember">BOKA MÖTE</div>
            <h2 className="mt-4 text-3xl md:text-5xl">
              Hur skulle <span className="italic-accent">er</span> säljmaskin se ut?
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-ink-foreground/75">
              30 minuter med Niklas Gustavsson. Vi tittar på era bästa affärer och
              signalerna som gick före dem — och skissar hur maskinen skulle se ut för er.
            </p>
          </div>
          <MeetingCalendar />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
