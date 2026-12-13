import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, InfinityMark } from "@/components/site";

export const Route = createFileRoute("/en/revgen7")({
  head: () => ({
    meta: [
      { title: "Revgen7 — Seven steps from market to revenue | mindwile" },
      { name: "description", content: "Revgen7 is our seven-step methodology: from TAM and ICP to activation, conversion and iteration. A repeatable sales engine." },
      { property: "og:title", content: "Revgen7 — The seven-step method" },
      { property: "og:description", content: "One repeatable method, the same every quarter." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: RevgenPage,
});

const steps = [
  ["1","Identify the market","Total addressable market · TAM","We map the entire market you can realistically win. Size, geography, segments, the foundation everything else is built on."],
  ["2","Define your ideal customers","Ideal customer profile · ICP","We sharpen which companies and roles are worth the most. Segments, triggers and buying behavior become clear and actionable."],
  ["3","Capture signals","Intent & timing","We find the signals that reveal when an account is ready: growth, hiring, technology changes, funding."],
  ["4","Build the system","Built in Clay","Market, data and signals are connected into one coherent flow in Clay, enriched, scored and ready to activate."],
  ["5","Activate across channels","Outbound · inbound · CRM","The right message reaches the right account at the right time, personalized on real data and synced with your channels."],
  ["6","Convert and qualify","From reply to pipeline","Replies and interest are captured, qualified and handed off in a clear flow, nothing falls through the cracks."],
  ["7","Measure, learn and iterate","The loop closes","Every step is measured and improved. The system learns, you forecast better, and sales results become a curve you control."],
] as const;

function RevgenPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Revgen7" lang="en" />

      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Eyebrow>The method · Revgen7</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-4xl">
            From activity-dependent to{" "}
            <span className="italic text-ember font-medium">system-driven</span> sales process.
          </h1>
          <p className="mt-6 max-w-2xl text-ink-foreground/85 leading-relaxed">
            Revgen7 is our seven-step methodology. It starts with understanding
            your entire market, and ends with a sales engine you own, measure
            and improve every quarter.
          </p>
        </div>
        <InfinityMark className="absolute right-8 top-8 w-64 text-ink-foreground opacity-70 hidden md:block" />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>The principle</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-4xl">Activities give you spikes. A system gives you a curve.</h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>Activity-dependent selling is measured in work performed: number of emails, calls, meetings. It's hard to predict and rests on individual people.</p>
          <p>System-driven sales process is measured in outcomes. The market feeds into the system, signals decide priority, and every step can be improved. Revgen7 is the path there.</p>
        </div>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>The seven steps</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">One method, the same order, every time.</h2>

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
          ["Measurable","Every step has a number, not a feeling"],
          ["Predictable","Pipeline can be forecasted"],
          ["Yours","You own the system and the knowledge"],
        ].map(([t,d]) => (
          <div key={t}>
            <h3 className="font-serif text-3xl">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="bg-white"><div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl">
          Where does your journey to a <span className="italic-accent">system</span> begin?
        </h2>
        <p className="mt-4 text-muted-foreground">We'll gladly look at where you stand today and which of the seven steps gives the most to start with.</p>
        <Link to="/en/contact" className="mt-8 inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium">Talk to the team</Link>
      </div></section>

      <SiteFooter lang="en" />
    </div>
  );
}
