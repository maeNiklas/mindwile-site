import { createFileRoute } from "@tanstack/react-router";
import { MeetingCalendar } from "@/components/meeting-calendar";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Sales Operating System för säljchefer på SaaS-bolag | Mindwile";
const DESC =
  "För säljchefer på SaaS-bolag: ge hela teamet rätt bolag i rätt läge och visa att det är systemet — inte turen — som driver resultatet. Byggt i ert eget CRM. Boka 30 minuter.";

export const Route = createFileRoute("/saas-saljchef")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/saas-saljchef" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/saas-saljchef" }],
  }),
  component: SaasSaljchefPage,
});

const PAINS = [
  "Varje säljare bygger sina egna listor efter eget huvud.",
  "Ett par stjärnsäljare bär siffrorna — resten jagar kalla konton.",
  "Du ska förklara för ledningen varför kvartalet blev som det blev.",
  "Ny i rollen, och de första 90 dagarna ska visa ett nytt sätt att jobba.",
];

const STEPS = [
  { l: "01", t: "Kartlägg marknaden", d: "Vi räknar ut er faktiska marknad: vilka bolag som kan köpa det ni säljer." },
  { l: "02", t: "Samla kontext", d: "Vi samlar kontexten kring varje bolag — vilka de är och vad som händer hos dem." },
  { l: "03", t: "Bevaka signaler", d: "Vi bevakar köpsignaler: ny säljchef, kapitalrunda, teknikbyte, tillväxt i teamet." },
  { l: "04", t: "Prioritera", d: "Varje vecka lyfts de bolag fram som är mest redo — topp-N, inte en lång lista." },
  { l: "05", t: "Agera", d: "Rätt säljare får rätt konto med underlag att agera — i CRM:et de redan jobbar i." },
];

const GAINS = [
  { t: "Hela teamet får samma underlag", d: "En prioriterad topp-N-lista varje vecka i stället för tio egna excelark." },
  { t: "Timing framför volym", d: "Teamet hör av sig medan fönstret är öppet — inte när signalen redan svalnat." },
  { t: "Systemet, inte turen", d: "Prioriteringen är synlig och repeterbar, så effekten går att följa och försvara uppåt." },
  { t: "Ni äger maskinen", d: "Byggd i ert CRM, med er data. Vi kör den åt er, eller så tar ni över rodret." },
];

const FAQ = [
  ["Ersätter det våra SDR:er?", "Nej. Det ger dem rätt konton i rätt läge, så tiden går till samtal i stället för research."],
  ["Fungerar det med vårt CRM?", "Ja. Maskinen byggs i er befintliga miljö, till exempel HubSpot eller Salesforce — inget nytt verktyg för teamet."],
  ["Hur visar jag effekten för ledningen?", "Varje möjlighet har en spårbar signal och prioritering bakom sig, så resultatet går att följa och räkna hem."],
  ["Vad händer på mötet?", "30 minuter. Vi tittar på era senaste vunna affärer och vilka signaler som gick före dem. Ingen förberedelse krävs."],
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

function SaasSaljchefPage() {

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24">
        <Eyebrow>För säljchefer på SaaS-bolag</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.06] max-w-4xl">
          Ge säljteamet rätt bolag —{" "}
          <span className="italic-accent">i rätt läge</span>.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Vi bygger ert eget Sales Operating System. Det hittar rätt
          konton, fångar köpsignalerna och lägger en prioriterad topp-N framför
          varje säljare — i ert CRM, med er data, ägt av er.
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
              ”Teamet jobbar hårt — men på fel bolag.”
            </h2>
            <p className="mt-5 text-ink-foreground/75 leading-relaxed">
              Det låter som ett aktivitetsproblem. Men det verkliga problemet är
              att ingen vet vilka bolag som faktiskt är redo just nu.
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
            Teamet säljer. <span className="italic-accent">Systemet</span> väljer kontona.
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
              30 minuter med Niklas Gustavsson. Vi tittar på era vunna affärer och
              signalerna som gick före dem — och skissar hur systemet skulle se ut för ert team.
            </p>
          </div>
          <MeetingCalendar />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
