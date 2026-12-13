import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, SignalWave } from "@/components/site";

export const Route = createFileRoute("/en/about")({
  head: () => ({
    meta: [
      { title: "About mindwile — Long partnerships, measured in outcomes" },
      { name: "description", content: "Mindwile builds system-driven sales processes and growth capacity: the ability to turn effort into predictable business opportunities." },
      { property: "og:title", content: "About mindwile" },
      { property: "og:description", content: "We believe in long partnerships, measured in outcomes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="About mindwile" lang="en" />

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <Eyebrow>About mindwile</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            We believe in long partnerships, measured in{" "}
            <span className="italic-accent">outcomes</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            Mindwile started from a simple frustration: too much B2B selling
            relies on heroes and luck. We wanted to make selling something
            that can be built, measured and trusted. What we build we call
            growth capacity.
          </p>
        </div>
        <SignalWave className="w-full text-muted-foreground" />
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-20 grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>The story</Eyebrow>
          <h2 className="mt-5 text-3xl font-serif">From activities to systems.</h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>We had seen the same pattern over and over. Teams running faster, piling on more activities, yet unable to say what actually drove revenue. When a key person left, the results left with them.</p>
          <p>We became convinced that selling should live in a system, not in individual heroics. A system built on the market, driven by data and signals, and getting better with every cycle. A good year isn't a sales process, the ability to repeat it is.</p>
          <p>So we built <span className="text-foreground font-medium">SHAPE™</span>, our five-step method, and learned to build it in <span className="text-foreground font-medium">Clay</span>. Today we help B2B companies make the same journey: from activity-heavy selling to an operating system for sales.</p>
          <p>The name mindwile is a play on words, a nod to doing things differently, because that's what we believe in: constantly striving to evolve and do something new. Our logo illustrates signals, because we believe in signal-based communication rather than list-based activity.</p>
        </div>
      </div></section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>What we build</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl max-w-3xl">
          We don't sell growth. We build the capacity to produce it.
        </h2>
        <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">
          Most in our industry sell outcomes: number of meetings, number of
          leads, number of deals. We build growth capacity, a system's ability
          to turn a defined effort into a predictable amount of new business
          opportunities. It's not an event, it's a state. A company with
          growth capacity can answer four questions without guessing:
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            "What does a new customer cost us today, and what are they worth?",
            "What happens to the pipeline if our best salesperson leaves tomorrow?",
          ].map((q) => (
            <div key={q} className="rounded-2xl border border-border bg-card p-6 text-sm">{q}</div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">
          When we build for a client, it's not a service we perform, it's an
          asset we leave behind. We don't measure ourselves on the number of
          meetings delivered in a given month, but on whether you can
          afterwards steer your own customer growth. The system is the
          product. The outcome is the proof.
        </p>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>How we think</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Four principles we hold to.</h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {[
            ["Systems before activities","We always ask what will remain when the individual effort stops. Build the engine, not just a push."],
            ["Data over opinions","Decisions rest on signals and numbers. We don't guess, we measure, and we change course when the data says otherwise."],
            ["Ownership stays with you","We build transparently and teach you the system. The goal is for you to manage without us, and still want to keep us."],
            ["Long partnerships","We measure ourselves on your outcomes over time, not on billed hours. The relationship is the point."],
          ].map(([t,d]) => (
            <div key={t} className="border-t border-border pt-5">
              <h3 className="text-lg font-serif">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div></section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-border bg-card p-10 grid gap-8 md:grid-cols-[1.3fr_1fr] items-center">
          <div>
            <Eyebrow>Our history</Eyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl">From SaaS in 2007 to Sweden's first Clay Agency.</h2>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">The story of the founder and the company: our own Marketing Automation SaaS platform in 2007, a vocational programme in 2017, the book Ondemand Marknadsföring in 2020, an exit to Nexer in 2022 — and today, Sweden's first Clay Agency.</p>
            <Link to="/en/history" className="mt-8 inline-flex rounded-full bg-ink text-ink-foreground px-6 py-3 text-sm font-medium">Read the full story →</Link>
          </div>
          <div className="space-y-3 text-sm">
            {[
              ["Today", "Sweden's first Clay Agency"],
              ["2022", "Exit to Nexer"],
              ["2020", "The book Ondemand Marknadsföring"],
              ["2017", "Vocational programme in Marketing Automation"],
              ["2007", "Our own Marketing Automation SaaS platform"],
            ].map(([y, t]) => <div key={y} className="flex gap-4 border-t border-border pt-3"><span className="w-16 shrink-0 font-medium text-ember">{y}</span><span className="text-muted-foreground">{t}</span></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-ink-foreground p-10 text-center relative overflow-hidden">
          <SignalWave className="absolute inset-x-0 bottom-0 w-full text-ink-foreground/40" />
          <p className="relative font-serif italic text-2xl md:text-3xl leading-snug max-w-3xl mx-auto">
            You can always do more activities. A system you build once,
            and then improve forever.
          </p>
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
