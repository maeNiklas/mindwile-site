import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, InfinityMark } from "@/components/site";

export const Route = createFileRoute("/revgen7")({
  head: () => ({
    meta: [
      { title: "Revgen7 — Sju steg från marknad till intäkt | mindwile" },
      { name: "description", content: "Revgen7 är vår metod i sju steg: från TAM och ICP till aktivering, konvertering och iteration. En repeterbar säljmotor." },
      { property: "og:title", content: "Revgen7 — Metoden i sju steg" },
      { property: "og:description", content: "En repeterbar metod, samma varje kvartal." },
    ],
  }),
  component: RevgenPage,
});

const steps = [
  ["1","Identifiera marknaden","Total adresserbar marknad · TAM","Vi kartlägger hela den marknad ni realistiskt kan vinna. Storlek, geografi, segment, grunden allt annat bygger på."],
  ["2","Definiera ideala kunder","Ideal kundprofil · ICP","Vi skärper vilka bolag och roller som är värda mest. Segment, triggers och köpbeteende blir tydliga och användbara."],
  ["3","Fånga signaler","Intent & timing","Vi hittar signalerna som avslöjar när ett konto är redo, tillväxt, rekrytering, teknikbyten, finansiering."],
  ["4","Bygg systemet","Byggt i Clay","Marknad, data och signaler kopplas ihop till ett sammanhängande flöde i Clay, berikat, poängsatt och redo att aktivera."],
  ["5","Aktivera i kanaler","Outbound · inbound · CRM","Rätt budskap når rätt konto vid rätt tillfälle, personaliserat på riktig data och synkat med era kanaler."],
  ["6","Konvertera och kvalificera","Från svar till pipeline","Svar och intresse fångas, kvalificeras och överlämnas i ett tydligt flöde, inget faller mellan stolarna."],
  ["7","Mät, lär och iterera","Loopen sluts","Varje steg mäts och förbättras. Systemet lär sig, ni prognosticerar bättre, och säljresultatet blir en kurva ni styr."],
] as const;

function RevgenPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Revgen7" />

      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Eyebrow>Metoden · Revgen7</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-4xl">
            Från aktivitetskrävande till{" "}
            <span className="italic text-ember font-medium">systemdriven</span> säljprocess.
          </h1>
          <p className="mt-6 max-w-2xl text-ink-foreground/85 leading-relaxed">
            Revgen7 är vår metod i sju steg. Den börjar med att förstå hela er
            marknad, och slutar med en säljmotor ni äger, mäter och
            förbättrar varje kvartal.
          </p>
        </div>
        <InfinityMark className="absolute right-8 top-8 w-64 text-ink-foreground opacity-70 hidden md:block" />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>Principen</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-4xl">Aktiviteter ger toppar. System ger en kurva.</h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>Aktivitetskrävande säljarbete mäts i utfört arbete, antal mejl, samtal, möten. Den är svår att förutse och hänger på enskilda personer.</p>
          <p>Ett operativsystem för försäljning mäts i utfall. Marknaden går in i systemet, signaler avgör prioritet, och varje steg går att förbättra. Revgen7 är vägen dit.</p>
        </div>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>De sju stegen</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">En metod, samma ordning, varje gång.</h2>

        <div className="mt-10 space-y-3">
          {steps.map(([n,t,tag,d], i) => {
            const active = i === steps.length - 1;
            return (
              <div key={n} className={
                "rounded-2xl p-6 md:p-7 grid grid-cols-[56px_1fr] gap-6 border " +
                (active
                  ? "bg-ink text-ink-foreground border-transparent"
                  : "bg-card border-border")
              }>
                <div className="font-serif text-ember text-4xl leading-none">{n}</div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="text-xl font-serif">{t}</h3>
                    <span className="mono text-[11px] text-muted-foreground/80">{tag}</span>
                  </div>
                  <p className={"mt-2 text-sm leading-relaxed " + (active ? "text-ink-foreground/85" : "text-muted-foreground")}>
                    {d}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div></section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 grid gap-10 md:grid-cols-3">
        {[
          ["Mätbart","Varje steg har ett tal, inte en känsla"],
          ["Förutsägbart","Pipeline går att prognosticera"],
          ["Ert eget","Ni äger systemet och kunskapen"],
        ].map(([t,d]) => (
          <div key={t}>
            <h3 className="font-serif text-3xl">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="bg-white"><div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl">
          Var börjar er resa mot ett <span className="italic-accent">system</span>?
        </h2>
        <p className="mt-4 text-muted-foreground">Vi tittar gärna på var ni står idag och vilket av de sju stegen som ger mest att börja med.</p>
        <Link to="/boka" className="mt-8 inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium">Prata med teamet</Link>
      </div></section>

      <SiteFooter />
    </div>
  );
}
