import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, SignalWave } from "@/components/site";

export const Route = createFileRoute("/en/history")({
  head: () => ({
    meta: [
      { title: "The history of Mindwile — 2007 to today" },
      {
        name: "description",
        content:
          "From Marketing Automation SaaS in 2007 to Sweden’s first Clay Agency. The timeline of founder Niklas and the company behind Mindwile.",
      },
      { property: "og:title", content: "The history of Mindwile" },
      {
        property: "og:description",
        content:
          "The timeline from 2007 to today: SaaS, vocational education, a book, an exit to Nexer and Sweden’s first Clay Agency.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistorienPage,
});

const milestones: { year: string; title: string; body: string }[] = [
  {
    year: "Today",
    title: "Sweden’s first Clay Agency",
    body:
      "Mindwile builds growth capacity for B2B companies: a mapped market, signal-driven engagement built in Clay and powered by SHAPE™. The system is the product; the outcome is the proof.",
  },
  {
    year: "2022",
    title: "Exit to Nexer",
    body:
      "The Marketing Automation and Customer Data Platform consultancy was sold to Nexer. After the integration, the next question became clear: how do you build growth as a system, not a project?",
  },
  {
    year: "2020",
    title: "The book Ondemand Marknadsföring",
    body:
      "A book on data-driven marketing and Marketing Automation — how data, content and automation connect when the buyer sets the pace.",
  },
  {
    year: "2017",
    title: "Vocational programme for Marketing Automation specialists",
    body:
      "Launched a vocational programme to fill a gap in the industry: specialists who understood both the technology and the business behind it were missing.",
  },
  {
    year: "2013",
    title: "Consultant and advisor on major implementations",
    body:
      "Marketing Automation and Customer Data Platforms for Nordic B2B and B2C companies. The same pattern kept returning: technology was rarely the problem; the lack of a system was.",
  },
  {
    year: "2007",
    title: "Marketing Automation SaaS platform",
    body:
      "We developed our own Marketing Automation SaaS platform — long before the term became standard in Sweden. That was where our belief that data and signals should drive engagement began.",
  },
];

function HistorienPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="About mindwile" lang="en" />

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <Eyebrow>Our history</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            Almost twenty years of <span className="italic-accent">the same question</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            How do you make growth predictable? Our journey includes our own
            SaaS platform, hundreds of implementations, a programme, a book
            and an exit. Here is the timeline — backwards, from today.
          </p>
        </div>
        <SignalWave className="w-full text-muted-foreground" />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Eyebrow>Timeline</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-4xl">From today back to 2007.</h2>

          <ol className="mt-12 relative border-l border-border pl-8 space-y-12">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-ember ring-4 ring-white"
                />
                <div className="text-sm font-medium tracking-widest uppercase text-ember">
                  {m.year}
                </div>
                <h3 className="mt-2 text-2xl font-serif">{m.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>About the company</Eyebrow>
          <h2 className="mt-5 text-3xl font-serif">Why Mindwile exists.</h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            After years in platforms, projects and implementations, one thing
            became clear: most companies do not lack tools, they lack a system.
            You can always add activities. A system must be built once
            and then improved forever.
          </p>
          <p>
            Mindwile was founded to build exactly that: growth capacity.
            The market is mapped, signals drive engagement, and everything is built
            transparently so that the customer owns the system afterwards.
          </p>
          <p>
            The name mindwile is a play on words that alludes to doing things
            differently. The logo illustrates signals — because we believe in
            signal-based communication rather than list-based activities.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/en/contact"
              className="inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium"
            >
              Talk to us →
            </Link>
            <Link
              to="/en/about"
              className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground"
            >
              Back to About Mindwile
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
