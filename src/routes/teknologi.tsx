import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, InfinityMark } from "@/components/site";

export const Route = createFileRoute("/teknologi")({
  head: () => ({
    meta: [
      { title: "Teknologi — Stacken vi bygger på | mindwile" },
      { name: "description", content: "Ett operativsystem för försäljning kräver inte fler verktyg, det kräver rätt verktyg som pratar med varandra. HubSpot/Salesforce, Clay och HeyReach." },
      { property: "og:title", content: "Teknologi — Stacken vi bygger på" },
      { property: "og:description", content: "CRM, GTM-system och LinkedIn-automation i ett flöde." },
    ],
  }),
  component: TeknologiPage,
});

function TeknologiPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Teknologi" />

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <Eyebrow>Teknologi · Stacken</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            Få verktyg, rätt valda, tydligt{" "}
            <span className="italic-accent">sammankopplade</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            Ett operativsystem för försäljning kräver inte fler verktyg, det kräver rätt
            verktyg som pratar med varandra. Det här är stacken vi bygger på.
          </p>
        </div>
        <InfinityMark className="w-full text-muted-foreground" />
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pt-10 pb-20 space-y-4">
        <h2 className="text-3xl md:text-4xl mb-8">Systemen vi bygger i</h2>
        {[
          {
            tag: "CRM",
            title: "HubSpot eller Salesforce",
            desc: "CRM:et är sanningskällan för pipeline och kundrelationer. Vi jobbar med det ni redan har, HubSpot eller Salesforce, och ser till att systemet matar det med rena, berikade konton istället för manuellt inmatad data.",
            chips: ["Pipeline","Sanningskälla","Ert befintliga CRM"],
            color: "emerald",
          },
          {
            tag: "GTM-system",
            title: "Clay",
            desc: "Navet i systemet. I Clay bygger vi kontolistan från er TAM, berikar med firmografi och signaler, poängsätter och avgör vem ni pratar med, innan något når CRM eller outbound. Som Sveriges första Clay Agency är det här vi lägger merparten av bygget.",
            chips: ["Data & berikning","Signaler","Poängsättning"],
            dark: true,
          },
          {
            tag: "LinkedIn-automation",
            title: "HeyReach",
            desc: "Aktiveringen på LinkedIn. HeyReach kör sekvenser mot de konton Clay prioriterat, kontaktförfrågningar och meddelanden i skala, utan att tappa den personliga tonen. Svar och intresse går tillbaka in i systemet.",
            chips: ["Outbound","Sekvenser","Personaliserat i skala"],
            color: "sky",
          },
        ].map((row) => (
          <div key={row.title} className={
            "rounded-2xl p-8 grid gap-8 md:grid-cols-[240px_1fr] " +
            (row.dark ? "bg-ink text-ink-foreground" : "bg-card border border-border")
          }>
            <div>
              <div className="mono text-[11px] tracking-[0.18em] text-ember uppercase">{row.tag}</div>
              <h3 className="mt-3 text-2xl font-serif">{row.title}</h3>
            </div>
            <div>
              <p className={"leading-relaxed " + (row.dark ? "text-ink-foreground/85" : "text-muted-foreground")}>{row.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {row.chips.map((c) => (
                  <span key={c} className={
                    "text-xs rounded-full px-3 py-1 " +
                    (row.dark
                      ? "border border-white/20 text-ink-foreground/90"
                      : row.color === "emerald"
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-sky-50 text-sky-800")
                  }>{c}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div></section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>Flödet</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Ett flöde, inte tre öar.</h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {["Marknad","Clay","HeyReach","CRM","Intäkt"].map((n, i, a) => {
            const active = n === "Clay";
            const last = n === "Intäkt";
            return (
              <div key={n} className="flex items-center gap-3">
                <span className={
                  "mono text-sm rounded-full px-4 py-2 border " +
                  (active
                    ? "bg-ink text-ink-foreground border-ink"
                    : last
                      ? "border-ember text-ember"
                      : "border-border text-foreground bg-card")
                }>{n}</span>
                {i < a.length - 1 && <span className="text-ember">→</span>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl">
          Undrar ni hur stacken skulle se ut hos <span className="italic-accent">er</span>?
        </h2>
        <p className="mt-4 text-muted-foreground">Vi utgår från det ni redan har och visar var systemet gör störst skillnad.</p>
        <Link to="/boka" className="mt-8 inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium">Prata med teamet</Link>
      </div></section>

      <SiteFooter />
    </div>
  );
}
