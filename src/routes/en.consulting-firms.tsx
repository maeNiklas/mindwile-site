import { createFileRoute } from "@tanstack/react-router";
import { MeetingCalendar } from "@/components/meeting-calendar";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Your own sales machine for consulting firms | Mindwile";
const DESC =
  "For consulting firm CEOs: stop being the bottleneck in sales. We build your own signal-driven sales machine — in your environment, with your data, owned by you. Book 30 minutes.";

export const Route = createFileRoute("/en/consulting-firms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/en/consulting-firms" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/en/consulting-firms" }],
  }),
  component: KonsultbolagPage,
});

const PAINS = [
  "You are both the CEO and the company’s best salesperson — and your calendar is full.",
  "The pipeline rises and falls with how much time you had last quarter.",
  "Your network has sustained the company, but it is starting to run out.",
  "You have bought leads or booked meetings — and had to start over every time.",
];

const STEPS = [
  { l: "01", t: "Map the market", d: "We identify your actual market: the companies that can buy what you sell." },
  { l: "02", t: "Gather context", d: "We gather context around each company — who they are and what is happening there." },
  { l: "03", t: "Monitor signals", d: "We monitor buying signals: new projects, leadership changes and unfilled roles." },
  { l: "04", t: "Prioritise", d: "Each week, the most ready companies are highlighted — a top-N, not a long list." },
  { l: "05", t: "Act", d: "The right person gets the right opportunity with the context to act, regardless of channel." },
];

const GAINS = [
  { t: "You own the machine", d: "Built in your own environment, with your data. No lock-in, no bought leads." },
  { t: "Timing over volume", d: "You speak with companies when outside help is actually on their agenda." },
  { t: "Sales without everything depending on you", d: "The process lives in the system — not in one person’s calendar." },
  { t: "You choose", d: "We run the machine for you, or teach you to take the helm." },
];

const FAQ = [
  ["Do we need a sales department?", "No. The setup is built for companies where the CEO handles sales. The machine lightens your workload immediately."],
  ["Why not just hire a salesperson?", "Another salesperson without supporting infrastructure brings the same problem with a new person. The machine is the infrastructure."],
  ["What happens in the meeting?", "30 minutes. We look at your best deals so far and the signals that preceded them. No preparation required."],
  ["What do we not promise?", "We do not close deals for you. Our work ends with a quality-assured opportunity in front of the right person — you build the trust."],
];

function scrollToBook() {
  document.getElementById("boka")?.scrollIntoView({ behavior: "smooth" });
}

function CTA() {
  return (
    <button
      onClick={scrollToBook}
      className={
        "rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-white shadow-sm hover:brightness-95 transition"
      }
    >
      Book 30 minutes →
    </button>
  );
}

function KonsultbolagPage() {

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="en" />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24">
        <Eyebrow>For consulting firm CEOs</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.06] max-w-4xl">
          Bolaget ska inte växa i takt med{" "}
          <span className="italic-accent">your calendar</span>.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          We build your own sales machine. It finds the right companies, captures signals
          showing when they need help and puts the right opportunity in front of you —
          in your environment, with your data, owned by you.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <CTA />
          <span className="text-sm text-muted-foreground">
            Free · 30 min · No preparation
          </span>
        </div>
      </section>

      {/* Pains */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-2">
          <div>
            <div className="mono text-[11px] tracking-[0.18em] text-ember">SOUND FAMILIAR?</div>
            <h2 className="mt-4 text-3xl md:text-4xl leading-tight">
              “I do not have time to sell as much as before.”
            </h2>
            <p className="mt-5 text-ink-foreground/75 leading-relaxed">
              It sounds like a shortage of time. But the real problem is that the entire
              business depends on one person’s calendar.
            </p>
          </div>
          <ul className="space-y-4">
            {PAINS.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl bg-ink-foreground/5 ring-1 ring-ink-foreground/10 p-5">
                <span className="text-ember">—</span>
                <span className="text-ink-foreground/90">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Eyebrow>How the machine works</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
          Five steps from market to <span className="italic-accent">opportunity</span>.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-5">
          {STEPS.map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-6">
              <div className="font-serif italic text-4xl text-ember">{s.l}</div>
              <h3 className="mt-3 text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gains */}
      <section className="bg-card border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>What you get</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
            Trust sells. <span className="italic-accent">The system</span> finds the conversations.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {GAINS.map((g) => (
              <div key={g.t} className="rounded-2xl bg-background border border-border p-7">
                <h3 className="text-xl">{g.t}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{g.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <CTA />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <Eyebrow>Frequently asked questions</Eyebrow>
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

      {/* Book */}
      <section id="boka" className="bg-ink text-ink-foreground scroll-mt-20">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="text-center">
            <div className="mono text-[11px] tracking-[0.18em] text-ember">BOOK A MEETING</div>
            <h2 className="mt-4 text-3xl md:text-5xl">
              What would <span className="italic-accent">your</span> sales machine look like?
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-ink-foreground/75">
              30 minutes with Niklas Gustavsson. We look at your best deals and
              the signals that preceded them — and sketch what the machine would look like for you.
            </p>
          </div>
          <MeetingCalendar lang="en" />
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
