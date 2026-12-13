import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow, ClayWordmark } from "@/components/site";
import { submitPlaybookLead } from "@/lib/playbook.functions";
import brainDiagram from "@/assets/sales-brain-diagram.png.asset.json";

export const Route = createFileRoute("/sales-brain")({
  head: () => ({
    meta: [
      { title: "Sales Brain: Din AI:s saknade pusselbit | Mindwile" },
      {
        name: "description",
        content:
          "Sales Brain — arkitekturen som gör AI relevant i B2B-försäljning. Ladda ner Mindwiles playbook om hur du bygger den själv.",
      },
      { property: "og:title", content: "Sales Brain: Din AI:s saknade pusselbit | Mindwile" },
      {
        property: "og:description",
        content:
          "Sales Brain — arkitekturen som gör AI relevant i B2B-försäljning. Ladda ner Mindwiles playbook om hur du bygger den själv.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sales Brain: Din AI:s saknade pusselbit | Mindwile" },
      {
        name: "twitter:description",
        content:
          "Sales Brain — arkitekturen som gör AI relevant i B2B-försäljning. Ladda ner Mindwiles playbook om hur du bygger den själv.",
      },
    ],
  }),
  component: SalesBrainPage,
});

const aiKnows = [
  "AI:n vet vad som står på din hemsida",
  "AI:n vet vad som står på LinkedIn-profilen",
  "AI:n vet ingenting om varför era kunder faktiskt köper",
];

const components = [
  {
    n: "01",
    t: "Ett innehållslager",
    d: "Affärsplan, erbjudanden, ICP, positionering, casebibliotek, invändningsbibliotek, mötestranskript, kundinsikter. Allt samlat med struktur som gör det sökbart.",
  },
  {
    n: "02",
    t: "En signalmotor",
    d: "Identifierar vad som händer hos era prospekt just nu — nya hyres, kapitalronder, teknikbyten, publicerat innehåll, tillväxtsignaler. Triggern för när ni ska höra av er.",
  },
  {
    n: "03",
    t: "En mappning däremellan",
    d: "När en signal fångas matchas den mot rätt vinkel, rätt case och rätt erbjudande från er Brain. AI:n skriver kommunikation baserat på vad ni faktiskt vet och vad mottagaren faktiskt behöver just nu.",
  },
];

const without = [
  "Generisk AI-outreach som alla andra",
  "Säljaren börjar från noll varje gång",
  "Kunskap fastnar i huvuden och gamla dokument",
  "CRM som passivt arkiv",
  "Kommunikation som raderas på tre sekunder",
];

const withBrain = [
  "Kommunikation som är relevant, personlig och rätt i tid",
  "AI:n har full kontext om er affär och mottagaren",
  "All kunskap sökbar och användbar",
  "CRM som aktiv källa för lärdomar",
  "Meddelanden som knackar på exakt när någon är redo att öppna dörren",
];

const whyNow = [
  {
    t: "AI-modellerna klarar det nu",
    d: "Skillnaden mellan generisk och riktigt vass AI-kommunikation handlar inte längre om modellen — den handlar om vilken kunskap modellen matas med.",
  },
  {
    t: "Signaldetektering har industrialiserats",
    d: "Att bevaka hundratals prospekt var förut manuellt research-jobb. Nu är det en workflow.",
  },
  {
    t: "Köparen är intolerant mot generiskt",
    d: "Personligt, relevant och rätt i tid är inte längre en fördel. Det är minimum för att synas.",
  },
];

const playbookContents = [
  "Vad Sales Brain är och varför det behövs",
  "Vilken teknologi ni behöver",
  "Vad som bor i Brainen och vad som bor i CRM",
  "Steg-för-steg-guide för att bygga själv (fyra till åtta veckor)",
  "Vanliga misstag att undvika",
  "Kvalitetsloopen som gör systemet vassare över tid",
];

const faq = [
  {
    q: "Är det här samma sak som ett CRM?",
    a: "Nej. CRM lagrar transaktioner och kommunikation. Sales Brain lagrar kunskap och lärdomar. De kompletterar varandra.",
  },
  {
    q: "Behöver vi ha Clay för att bygga en Sales Brain?",
    a: "Nej, men något signalverktyg behövs för att motorn ska fungera fullt ut. Clay är vår rekommendation.",
  },
  {
    q: "Kan vi bygga detta själva?",
    a: "Ja. Playbooken visar hur. Många bolag väljer att ta in hjälp för att accelerera processen — men principen om ägandeskap är densamma.",
  },
  {
    q: "Fungerar det för mindre bolag?",
    a: "Metoden är utformad för bolag mellan 20 och 200 MSEK. Mindre bolag klarar sig ofta utan.",
  },
  {
    q: "Vad kostar det?",
    a: "Playbooken är gratis. Vill ni att vi bygger den åt er tar vi fram ett upplägg utifrån era förutsättningar — hör av er så pratar vi.",
  },
];

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-ember"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function PlaybookForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await submitPlaybookLead({
        data: { first_name: firstName.trim(), email: email.trim(), company: company.trim() || null },
      });
      if (res.ok) {
        const { identifyVisitor } = await import("@/lib/visitor-tracking");
        void identifyVisitor(email.trim(), {
          form: "playbook",
          first_name: firstName.trim(),
          company: company.trim() || null,
        });
      }
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-white/20 bg-white/5 p-8 text-center">
        <h3 className="text-xl">Tack {firstName || ""}!</h3>
        <p className="mt-3 text-ink-foreground/80 text-sm leading-relaxed">
          Playbooken är på väg till {email}. Hör gärna av dig om du vill bolla hur den
          passar er affär.
        </p>
        <Link
          to="/boka"
          className="mt-6 inline-flex rounded-full bg-white text-ink px-6 py-3 text-sm font-medium"
        >
          Boka ett samtal
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/20 bg-white/5 p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <input
          required
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Förnamn"
          className="rounded-lg border border-white/20 bg-ink px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-none focus:border-ember"
        />
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-post"
          className="rounded-lg border border-white/20 bg-ink px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-none focus:border-ember"
        />
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Företag"
          className="rounded-lg border border-white/20 bg-ink px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-none focus:border-ember"
        />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 w-full sm:w-auto inline-flex justify-center rounded-full bg-ember text-white px-8 py-4 text-base font-medium transition hover:bg-ember/90 disabled:opacity-60"
      >
        {state === "sending" ? "Skickar…" : "Ladda ner playbooken gratis"}
      </button>
      {state === "error" && (
        <p className="mt-3 text-sm text-ember">
          Något gick fel. Försök igen eller mejla info@mindwile.com.
        </p>
      )}
    </form>
  );
}

function SalesBrainPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Sales Brain" />

      {/* 1. Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <Eyebrow>Sales Brain · SHAPE™</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
          Du behöver inte ett CRM. Du behöver en Sales Brain.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Arkitekturen som gör att din AI slutar skriva generiska mejl — och börjar skriva
          som någon som faktiskt förstår er affär och era kunder.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#playbook"
            className="inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium transition hover:bg-ember/90"
          >
            Ladda ner playbooken
          </a>
          <Link
            to="/boka"
            className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-medium transition hover:bg-muted"
          >
            Boka ett samtal
          </Link>
        </div>
      </section>

      {/* 2. Problemet */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <h2 className="text-2xl md:text-3xl leading-tight">
            Problemet är inte AI:n. Det är vad ni matar den med.
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              De flesta B2B-bolag tror att problemet med säljet är verktyget. Att ett bättre
              CRM ska lösa det. Att en smartare AI-skrivare ska lösa det. Att en till
              prospekteringsplattform ska lösa det.
            </p>
            <p className="text-foreground font-medium">Det gör det inte.</p>
            <p>
              Problemet är att all kunskap som skulle göra kommunikationen relevant bor på fel
              ställen. I huvudet på tre personer. I gamla presentationer. I Slack-trådar från
              förra året. I mötesanteckningar ingen läser. Och det som ligger i CRM ligger där
              som place of record — inte som kunskap AI:n kan resonera över.
            </p>
            <p>
              När en säljare ska skriva ett mejl börjar hen från noll varje gång. Säljaren tar
              gärna ChatGPT eller Claude till hjälp, men AI:n har ingen tillgång till den
              kontext som skulle göra resultatet relevant.
            </p>
            <ul className="grid gap-3 sm:grid-cols-3 pt-2">
              {aiKnows.map((x) => (
                <li
                  key={x}
                  className="rounded-2xl border border-border p-5 text-sm text-foreground leading-relaxed"
                >
                  {x}
                </li>
              ))}
            </ul>
            <p className="text-foreground">
              Resultatet blir generisk text. Raderas på tre sekunder.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Vad Sales Brain är */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="max-w-3xl text-2xl md:text-4xl leading-tight">
            En Sales Brain är arkitekturen som fixar det.
          </h2>
          <p className="mt-6 max-w-2xl text-ink-foreground/80 leading-relaxed">
            Sales Brain är en strukturerad, sökbar och levande kunskapsbas som samlar allt ert
            bolag vet om sin affär, sin marknad och sina kunder — på ett sätt som gör att AI
            kan använda kunskapen i realtid.
          </p>

          <div className="mt-12 overflow-hidden rounded-3xl bg-white">
            <img
              src={brainDiagram.url}
              alt="Sales Brain-arkitekturen: signaler från Clay och kunskap i Notion möts i AI-lagret som driver kommunikation och CRM, med en kvalitetsloop tillbaka till Brainen."
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {components.map((c) => (
              <div key={c.n} className="rounded-2xl border border-white/15 p-7">
                <div className="mono text-[11px] tracking-[0.18em] text-ember">{c.n}</div>
                <h3 className="mt-4 text-lg">{c.t}</h3>
                <p className="mt-3 text-sm text-ink-foreground/75 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Före och efter */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border p-8">
            <div className="mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              Utan Brain
            </div>
            <ul className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              {without.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-border" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-ink p-8">
            <div className="mono text-[11px] tracking-[0.18em] text-ember uppercase">
              Med Brain
            </div>
            <ul className="mt-6 space-y-4 leading-relaxed">
              {withBrain.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Varför just nu */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="max-w-3xl text-2xl md:text-3xl leading-tight">
            Tre saker har gjort Sales Brain möjlig och nödvändig samtidigt.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {whyNow.map((c) => (
              <div key={c.t} className="rounded-2xl border border-border p-7">
                <h3 className="text-lg leading-snug">{c.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ägandeskap */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-muted p-10 grid gap-8 md:grid-cols-[1fr_1.6fr]">
          <h2 className="text-2xl md:text-3xl leading-tight">
            Ni måste äga er Sales Brain själva.
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Er Sales Brain blir över tid ert bolags mest värdefulla immateriella tillgång.
              Den innehåller den ackumulerade förståelsen av er marknad, era kunder och vad som
              fungerar i just er nisch.
            </p>
            <p>
              Att låta en leverantör äga den är att låta någon annan äga hjärtat av er affär.
              Om ni tar in hjälp för att bygga — se till att de bygger hos er, inte hos sig.
            </p>
            <p className="text-foreground">
              Det är den viktigaste principen i vår playbook. Och det är den principen vi själva
              jobbar efter i alla våra kunduppdrag.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Playbooken */}
      <section id="playbook" className="bg-ink text-ink-foreground scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>Playbook</Eyebrow>
          <h2 className="mt-6 max-w-3xl text-2xl md:text-4xl leading-tight">
            Vi publicerar nu vår playbook.
          </h2>
          <p className="mt-6 max-w-2xl text-ink-foreground/80 leading-relaxed">
            En komplett guide som visar hur vi bygger Sales Brain — arkitekturen, systematiken
            och vad som är viktigt att tänka på. Skriven så att ni kan göra det själva om ni
            vill.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {playbookContents.map((x) => (
              <li key={x} className="flex gap-3 text-sm text-ink-foreground/85 leading-relaxed">
                <Check />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-12 max-w-3xl">
            <PlaybookForm />
          </div>
        </div>
      </section>

      {/* 8. Hjälp att bygga */}
      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-[1fr_1.6fr]">
        <h2 className="text-2xl md:text-3xl leading-tight">Vi bygger den åt er, med er.</h2>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            Sales Brain är kärnan i vårt SHAPE™-erbjudande. Vi bygger er kompletta
            intäktsmotor — Brain, <ClayWordmark className="text-[0.95em]" />, CRM-integration,
            outreach och löpande drift — och ni äger allt från dag ett.
          </p>
          <p>
            Ni får en självgående försäljning som är förutsägbar, skalbar och skapar
            långsiktigt bolagsvärde.
          </p>
          <Link
            to="/boka"
            className="inline-flex rounded-full bg-ink text-ink-foreground px-6 py-3 text-sm font-medium transition hover:bg-ink/90"
          >
            Boka ett samtal
          </Link>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl md:text-3xl">Vanliga frågor</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 list-none text-base font-medium">
                  {f.q}
                  <span className="text-muted-foreground transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
