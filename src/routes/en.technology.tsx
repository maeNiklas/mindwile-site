import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, InfinityMark } from "@/components/site";

export const Route = createFileRoute("/en/technology")({
  head: () => ({
    meta: [
      { title: "Technology — The stack we build on | mindwile" },
      { name: "description", content: "System-driven sales process doesn't need more tools, it needs the right tools that talk to each other. HubSpot/Salesforce, Clay and HeyReach." },
      { property: "og:title", content: "Technology — The stack we build on" },
      { property: "og:description", content: "CRM, GTM system and LinkedIn automation in one flow." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Technology" lang="en" />

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <Eyebrow>Technology · The stack</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            Few tools, chosen right, clearly{" "}
            <span className="italic-accent">connected</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            System-driven sales process doesn't need more tools, it needs the right
            tools that talk to each other. This is the stack we build on.
          </p>
        </div>
        <InfinityMark className="w-full text-muted-foreground" />
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pt-10 pb-20 space-y-4">
        <h2 className="text-3xl md:text-4xl mb-8">The systems we build in</h2>
        {[
          {
            tag: "CRM",
            title: "HubSpot or Salesforce",
            desc: "The CRM is the source of truth for pipeline and customer relationships. We work with what you already have, HubSpot or Salesforce, and make sure the system feeds it with clean, enriched accounts instead of manually entered data.",
            chips: ["Pipeline","Source of truth","Your existing CRM"],
            color: "emerald",
          },
          {
            tag: "GTM system",
            title: "Clay",
            desc: "The hub of the system. In Clay we build the account list from your TAM, enrich it with firmographics and signals, score it and decide who you talk to, before anything reaches the CRM or outbound. As Sweden's first Clay Agency, this is where we put most of the build.",
            chips: ["Data & enrichment","Signals","Scoring"],
            dark: true,
          },
          {
            tag: "LinkedIn automation",
            title: "HeyReach",
            desc: "The activation layer on LinkedIn. HeyReach runs sequences against the accounts Clay has prioritized, connection requests and messages at scale, without losing the personal tone. Replies and interest flow back into the system.",
            chips: ["Outbound","Sequences","Personalized at scale"],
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
        <Eyebrow>The flow</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">One flow, not three islands.</h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {["Market","Clay","HeyReach","CRM","Revenue"].map((n, i, a) => {
            const active = n === "Clay";
            const last = n === "Revenue";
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
          Wondering what the stack would look like for <span className="italic-accent">you</span>?
        </h2>
        <p className="mt-4 text-muted-foreground">We start from what you already have and show where the system makes the biggest difference.</p>
        <Link to="/en/contact" className="mt-8 inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium">Talk to the team</Link>
      </div></section>

      <SiteFooter lang="en" />
    </div>
  );
}
