import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { InterestForm } from "@/components/interest-form";
import { HeatMark } from "@/components/heat-mark";

const TITLE = "Minst 5 heta leads varje måndag | Mindwile";
const DESC =
  "För VD och försäljningschefer på SaaS-, konsult- och tjänsteföretag: varje måndag får ni minst 5 nya bolag som matchar er TAM och visar signaler att det är läge just nu — med kontakter, skäl och research.";

export const Route = createFileRoute("/mandagsleads")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/mandagsleads" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/mandagsleads" }],
  }),
  component: MandagsleadsPage,
});

const QUESTIONS = [
  "Vet dina säljare vilka nya bolag de ska kontakta den här veckan?",
  "Vet de varför de ska kontakta just de bolagen?",
  "Hur mycket tid lägger de på att researcha bolag i stället för att prata med dem?",
];

const PER_COMPANY = [
  { t: "Vad som har hänt", d: "Och varför det gör att bolaget behöver höra från er just nu." },
  { t: "Rätt kontaktpersoner", d: "Verifierad e-post, mobilnummer och LinkedIn-profil." },
  { t: "Ett konkret skäl", d: "En tydlig anledning att inleda dialogen — inget kallt pitchande." },
  { t: "Källor och underlag", d: "Researchen bakom, så säljaren kan förbereda sig på minuter." },
];

const STEERING = [
  ["De här bolagen", "prioriterar vi den här veckan"],
  ["Det här", "är skälet"],
  ["Den här säljaren", "har ansvar för kontakten"],
];

const FAQ = [
  ["Vilka bolag får vi?", "Bolag som matchar er TAM och som ni ännu inte har en relation med, där signaler som expansion, rekrytering eller investering skapar nya förutsättningar för det ni säljer."],
  ["Är en signal en köpgaranti?", "Nej. Men den ger säljaren en tydlig anledning att ta kontakt och undersöka möjligheten — med rätt timing."],
  ["Hur levereras underlaget?", "Direkt till er varje måndag, till exempel i Slack eller liknande kanal. Vi bygger flödet i Clay."],
  ["Kan ni skicka LinkedIn-meddelanden åt oss?", "Ja, om ni vill kan vi skicka första meddelandet direkt till kontaktpersonerna."],
  ["Passar det nyanställda säljare?", "Utmärkt. Nya säljare får färdiga bolag, skäl och kontakter från dag ett — en riktig kickstart."],
];

function scrollToBook() {
  document.getElementById("intresse")?.scrollIntoView({ behavior: "smooth" });
}

function CTA({ light = false }: { light?: boolean }) {
  return (
    <button
      onClick={scrollToBook}
      className={
        light
          ? "rounded-full bg-card text-foreground px-7 py-3.5 text-sm font-medium hover:bg-card/90 transition"
          : "rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-primary-foreground hover:brightness-95 transition"
      }
    >
      Se ett måndagsunderlag för ert team →
    </button>
  );
}

function MandagsleadsPage() {

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader overlay />

      {/* Hero */}
      <section className="bg-ink text-ink-foreground relative overflow-hidden">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
        <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-20 md:pt-44 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
          <div>
            <div className="mono text-[11px] tracking-[0.2em] uppercase text-ink-foreground/80">
              För VD och försäljningschefer på SaaS-, konsult- och tjänsteföretag
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05] !font-normal">
              Minst 5 heta leads.{" "}
              <em className="font-serif italic">Varje måndag.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-foreground/85">
              Nya bolag som matchar er TAM och där signaler visar att det är läge
              för det ni säljer just nu. Med kontaktpersoner, skäl att höra av sig
              och researchen klar.
            </p>
            <div className="mt-10"><CTA light /></div>
          </div>
          <div className="rounded-2xl bg-card text-foreground p-6 shadow-sm">
            <div className="mono text-[11px] tracking-[0.18em] text-muted-foreground">MÅNDAG 08:00 · #NYA-BOLAG</div>
            {([
              ["Expanderar till Norge", 5],
              ["Rekryterar 4 säljare", 4],
              ["Tog in 40 MSEK", 4],
              ["Ny CRO tillsatt", 3],
              ["Byter CRM-plattform", 2],
            ] as const).map(([s, heat], i) => (
              <div key={s} className="mt-3 flex items-center justify-between rounded-lg bg-muted/60 px-4 py-3 text-sm">
                <span className="flex items-center gap-3">
                  <HeatMark heat={heat} delay={i * 0.3} />
                  Bolag {String.fromCharCode(65 + i)}
                </span>
                <span className="text-muted-foreground">{s}</span>
              </div>
            ))}
            <button
              type="button"
              onClick={scrollToBook}
              className="mt-3 w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 transition"
            >
              <span className="text-lg leading-none">+</span> Visa fler — 5 är minimum
            </button>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Eyebrow>Känner du igen dig?</Eyebrow>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {QUESTIONS.map((q, i) => (
            <div key={q} className="rounded-2xl border border-border bg-card p-7">
              <div className="font-serif italic text-3xl text-ember">0{i + 1}</div>
              <p className="mt-4 text-lg leading-snug">{q}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Offer */}
      <section className="bg-card border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>Erbjudandet</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
            För varje bolag får ni <span className="italic-accent">allt</span> som behövs för att ta kontakt.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PER_COMPANY.map((g) => (
              <div key={g.t} className="rounded-2xl bg-background border border-border p-7">
                <h3 className="text-xl">→ {g.t}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{g.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-muted-foreground leading-relaxed">
            Vi letar efter förändringar som är relevanta för just det ni säljer —
            en expansion, en rekrytering eller en investering. En signal är ingen
            köpgaranti, men den ger säljaren en tydlig anledning att höra av sig.
          </p>
        </div>
      </section>

      {/* Steering */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="mono text-[11px] tracking-[0.18em] text-ink-foreground/70">FÖR DIG SOM LEDER FÖRSÄLJNINGEN</div>
            <h2 className="mt-4 text-3xl md:text-4xl leading-tight">Styr prospekteringen konkret, varje vecka.</h2>
            <p className="mt-5 text-ink-foreground/80 leading-relaxed">
              Mindre tid på att leta och researcha. Mer tid till relevanta samtal
              med nya potentiella kunder. Vi bygger flödet i Clay och levererar
              direkt till er i Slack eller liknande.
            </p>
          </div>
          <ul className="space-y-4">
            {STEERING.map(([a, b]) => (
              <li key={a} className="rounded-2xl bg-ink-foreground/5 ring-1 ring-ink-foreground/15 p-5 text-lg">
                <span className="font-serif italic">{a}</span> <span className="text-ink-foreground/80">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Eyebrow>Så enkelt är det</Eyebrow>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["1", "Kort möte", "Vi går igenom vad ni säljer, er TAM och vilka signaler som betyder läge."],
            ["2", "Vi bygger flödet", "Bevakning, research och kontaktuppgifter sätts upp i Clay."],
            ["3", "Leads varje måndag", "Minst 5 heta bolag landar i er kanal — varje vecka."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-7">
              <div className="font-serif italic text-4xl text-ember">{n}</div>
              <h3 className="mt-3 text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12"><CTA /></div>
      </section>

      {/* Pris */}
      <section id="pris" className="mx-auto max-w-3xl px-6 pb-24">
        <Eyebrow>Pris</Eyebrow>
        <div className="mt-8 rounded-3xl border border-border bg-card p-8 md:p-12 shadow-sm">
          <div className="mono text-[11px] tracking-[0.18em] text-muted-foreground">MÅNDAGSLEADS</div>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-serif text-5xl md:text-6xl">23 000 kr</span>
            <span className="text-muted-foreground">/ månad exkl. moms</span>
          </div>
          <p className="mt-3 text-sm font-medium text-ember">Ingen bindningstid</p>
          <ul className="mt-8 space-y-3">
            {[
              "Minst 5 heta leads varje måndag (minst 20 per månad)",
              "Bolag som matchar er TAM, med aktuella signaler",
              "Kontaktpersoner med verifierad e-post, mobil och LinkedIn",
              "Ett konkret skäl att ta kontakt för varje bolag",
              "Källor och research bakom varje lead",
              "Levereras direkt i Slack eller liknande",
            ].map((t) => (
              <li key={t} className="flex gap-3"><span className="text-ember">✓</span>{t}</li>
            ))}
          </ul>
          <div className="mt-10"><CTA /></div>
        </div>
      </section>

      {/* Intresse */}
      <section id="intresse" className="mx-auto max-w-3xl px-6 pb-24 scroll-mt-20">
        <Eyebrow>Intresserad?</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Få ett exempel på <span className="italic-accent">ert</span> måndagsunderlag.</h2>
        <p className="mt-4 text-muted-foreground">Fyll i så återkommer vi — inga förpliktelser.</p>
        <div className="mt-8"><InterestForm /></div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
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

      <SiteFooter />
    </div>
  );
}

