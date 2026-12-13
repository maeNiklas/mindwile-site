import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/en/shape/services")({
  head: () => ({
    meta: [
      { title: "SHAPE™ for services & consulting firms | Mindwile" },
      {
        name: "description",
        content:
          "SHAPE™ for services and consulting firms: stop being the bottleneck yourself. Your own signal-driven sales engine that takes the load off the founder instead of depending on one calendar.",
      },
      { property: "og:title", content: "SHAPE™ for services & consulting firms | Mindwile" },
      {
        property: "og:description",
        content:
          "Business should not hang on one person's calendar. SHAPE™ gives you your own engine for qualified conversations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ for services & consulting firms | Mindwile" },
      {
        name: "twitter:description",
        content: "SHAPE™ for consultancies: stop being the bottleneck, own the process yourself.",
      },
    ],
  }),
  component: ShapeServicesPageEn,
});

const BLOCKS = [
  {
    title: "Stop being the bottleneck yourself",
    body:
      "In most services firms there is no dedicated sales role yet — the founder is both CEO and salesperson. SHAPE™ takes the load off that person directly, not off a team that has to be built first.",
  },
  {
    title: "Business should not hang on a calendar",
    body:
      "\"I don't have time to sell as much as before\" is usually read as a lack of time. The real problem is that the entire business sits in one person's calendar.",
  },
  {
    title: "More salespeople will not fix it",
    body:
      "The common reflex is to hire \"one more rep\" or a sales manager. But what is missing is the infrastructure around the rep — otherwise you just swap person and start over.",
  },
  {
    title: "Timing over volume",
    body:
      "New projects, leadership changes, recruitments that stall, investments. We monitor the moments when external help is actually on the agenda in your market.",
  },
  {
    title: "You produce your own opportunities",
    body:
      "Instead of buying leads or booked meetings over and over, you get an engine that produces them — steerable, owned by you and built in your own environment.",
  },
  {
    title: "The network does not carry you all the way",
    body:
      "Relationships still decide deals, but they should not be the whole pipeline. SHAPE™ gives you a flow of qualified conversations even when the network is exhausted.",
  },
];

function ShapeServicesPageEn() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" active="Offering" lang="en" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <Eyebrow>SHAPE™ for services &amp; consulting</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
          Trust closes deals. But{" "}
          <span className="italic-accent text-ember">the system</span> finds the
          conversations.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Here the buyer is usually the founder who is CEO and runs sales personally.
          That works — until the calendar runs out. SHAPE™ puts a systematic process
          alongside the network, so pipeline stops being a question of who happens to
          have time.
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
            top-N and <strong>Enable</strong> you to act in the chosen channel. You
            can run the engine yourselves or let us run it continuously — you own it
            either way.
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
              What would SHAPE™ look like in your business?
            </h2>
            <p className="mt-3 text-sm text-white/70">
              We look at your best deals so far and find the signals that came before
              them.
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
