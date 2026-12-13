import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/en/shape/saas")({
  head: () => ({
    meta: [
      { title: "SHAPE™ for SaaS companies | Mindwile" },
      {
        name: "description",
        content:
          "SHAPE™ for SaaS: give the sales team the right companies at the right moment, and show that it is the system — not luck — driving results. Built in your environment, owned by you.",
      },
      { property: "og:title", content: "SHAPE™ for SaaS companies | Mindwile" },
      {
        property: "og:description",
        content:
          "The right companies at the right moment for the whole sales team — and evidence that holds up when the budget must be defended.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ for SaaS companies | Mindwile" },
      {
        name: "twitter:description",
        content: "SHAPE™ for SaaS: signals, prioritisation and an engine your team owns.",
      },
    ],
  }),
  component: ShapeSaasPageEn,
});

const BLOCKS = [
  {
    title: "You supply a team, not a person",
    body:
      "In SaaS there is usually already one or more salespeople. SHAPE™ feeds the whole team with companies that are in the right moment — instead of everyone building their own lists their own way.",
  },
  {
    title: "Timing over volume",
    body:
      "A newly hired sales leader, a funding round, a tech migration. Signals are monitored continuously with their half-life in mind, so the team reaches out while the window is still open.",
  },
  {
    title: "The system, not the luck",
    body:
      "As a sales director or CCO you need to explain why the results look the way they do. SHAPE™ makes prioritisation visible and repeatable — capacity, not individual outcomes.",
  },
  {
    title: "Evidence that holds upwards",
    body:
      "The purchase usually runs through a budget you defend to management or the board. So we build the engine so the effect can be tracked and justified, not merely felt.",
  },
  {
    title: "The first 90 days",
    body:
      "If you are new in the role you need to prove a new way of working fast, before the old patterns — network, luck, a single star rep — settle back in. SHAPE™ gives you that structure immediately.",
  },
  {
    title: "You own the engine",
    body:
      "Everything is built in your own environment: your CRM, your data. You can run it yourselves or let us run it for you — ownership is the same either way. The only difference is who is at the wheel.",
  },
];

function ShapeSaasPageEn() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" active="Offering" lang="en" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <Eyebrow>SHAPE™ for SaaS</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
          Give the sales team the right companies —{" "}
          <span className="italic-accent text-ember">at the right moment</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          The typical buyer here is the sales director or the commercial lead, often
          with the CEO or founder giving the mandate. The challenge is rarely that
          the team works too little — it is that nobody knows which companies are
          actually ready right now.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <div key={b.title} className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
              <h2 className="text-xl leading-snug">{b.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="rounded-3xl border border-ink/10 p-8">
          <h2 className="text-2xl leading-snug">How it works</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
            The same five steps as in the method: we <strong>Source</strong> your
            market, <strong>Harvest</strong> the context around every company,{" "}
            <strong>Alert</strong> on buying signals, <strong>Prioritize</strong> the
            top-N and <strong>Enable</strong> the rep to act in the chosen channel.
            The method ends at a quality-assured opportunity — your team closes the
            deal.
          </p>
          <Link to="/en/shape" className="mt-5 inline-block text-sm text-ember underline">
            Read the full method →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-white p-9 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug">
              Want to see what SHAPE™ would look like for you?
            </h2>
            <p className="mt-3 text-sm text-white/70">
              We go through your market, your signals and where the process leaks
              today.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/en/contact"
              className="rounded-full bg-ember text-white px-6 py-3 text-sm font-medium hover:bg-ember/90 transition"
            >
              Book a call →
            </Link>
            <Link
              to="/en/shape"
              className="rounded-full border border-white/25 px-6 py-3 text-sm hover:bg-white/10 transition"
            >
              Back to the method
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
