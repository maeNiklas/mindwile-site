import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { InterestForm } from "@/components/interest-form";
import { HeatMark } from "@/components/heat-mark";

const TITLE = "At least 5 hot leads every Monday | Mindwile";
const DESC =
  "For CEOs and sales leaders at SaaS, consulting and service companies: every Monday, get at least 5 new companies that match your TAM and show signals that now is the right time — with contacts, reasons to reach out and research.";

export const Route = createFileRoute("/en/monday-leads")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/en/monday-leads" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/en/monday-leads" }],
  }),
  component: MandagsleadsPage,
});

const QUESTIONS = [
  "Do your salespeople know which new companies to contact this week?",
  "Do they know why they should contact those particular companies?",
  "How much time do they spend researching companies instead of talking to them?",
];

const PER_COMPANY = [
  { t: "What's happened", d: "And why it means the company needs to hear from you right now." },
  { t: "The right contacts", d: "Verified email, mobile number and LinkedIn profile." },
  { t: "A concrete reason", d: "A clear reason to start a conversation — no cold pitching." },
  { t: "Sources and supporting material", d: "The supporting research, so your salesperson can prepare in minutes." },
];

const STEERING = [
  ["These companies", "are our priority this week"],
  ["This", "is the reason"],
  ["This salesperson", "is responsible for reaching out"],
];

const FAQ = [
  ["Which companies will we get?", "Companies that match your TAM and that you don't yet have a relationship with, where signals such as expansion, hiring or investment create new opportunities for what you sell."],
  ["Does a signal guarantee a purchase?", "No. But it gives your salesperson a clear reason to reach out and explore the opportunity — at the right time."],
  ["How is the information delivered?", "Directly to you every Monday, for example in Slack or a similar channel. We build the workflow in Clay."],
  ["Can you send LinkedIn messages for us?", "Yes, if you'd like, we can send the first message directly to the contacts."],
  ["Is it suitable for new sales hires?", "Absolutely. New salespeople get companies, reasons to reach out and contacts ready from day one — a real kickstart."],
];

function scrollToBook() {
  document.getElementById("intresse")?.scrollIntoView({ behavior: "smooth" });
}

function CTA({ light = false }: { light?: boolean }) {
  return (
    <button
      onClick={scrollToBook}
      className={
        light
          ? "rounded-full bg-card text-foreground px-7 py-3.5 text-sm font-medium hover:bg-card/90 transition"
          : "rounded-full bg-ember px-7 py-3.5 text-sm font-medium text-primary-foreground hover:brightness-95 transition"
      }
    >
      See a Monday lead brief for your team →
    </button>
  );
}

function MandagsleadsPage() {

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="en" overlay />

      {/* Hero */}
      <section className="bg-ink text-ink-foreground relative overflow-hidden">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
        <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-20 md:pt-44 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
          <div>
            <div className="mono text-[11px] tracking-[0.2em] uppercase text-ink-foreground/80">
              For CEOs and sales leaders at SaaS, consulting and service companies
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05] !font-normal">
              At least 5 hot leads.{" "}
              <em className="font-serif italic">Every Monday.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-foreground/85">
              New companies that match your TAM, with signals showing that now is the right time for what you sell. With contacts, reasons to reach out and the research done.
            </p>
            <div className="mt-10"><CTA light /></div>
          </div>
          <div className="rounded-2xl bg-card text-foreground p-6 shadow-sm">
            <div className="mono text-[11px] tracking-[0.18em] text-muted-foreground">MONDAY 08:00 · #NEW-COMPANIES</div>
            {([
              ["Expanding into Norway", 5],
              ["Hiring 4 salespeople", 4],
              ["Raised SEK 40 million", 4],
              ["New CRO appointed", 3],
              ["Switching CRM platforms", 2],
            ] as const).map(([s, heat], i) => (
              <div key={s} className="mt-3 flex items-center justify-between rounded-lg bg-muted/60 px-4 py-3 text-sm">
                <span className="flex items-center gap-3">
                  <HeatMark heat={heat} delay={i * 0.3} />
                  Company {String.fromCharCode(65 + i)}
                </span>
                <span className="text-muted-foreground">{s}</span>
              </div>
            ))}
            <button
              type="button"
              onClick={scrollToBook}
              className="mt-3 w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 transition"
            >
              <span className="text-lg leading-none">+</span> Show more — 5 is the minimum
            </button>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Eyebrow>Sound familiar?</Eyebrow>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {QUESTIONS.map((q, i) => (
            <div key={q} className="rounded-2xl border border-border bg-card p-7">
              <div className="font-serif italic text-3xl text-ember">0{i + 1}</div>
              <p className="mt-4 text-lg leading-snug">{q}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Offer */}
      <section className="bg-card border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Eyebrow>The offer</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
            For each company, you get  <span className="italic-accent">everything</span>  you need to reach out.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PER_COMPANY.map((g) => (
              <div key={g.t} className="rounded-2xl bg-background border border-border p-7">
                <h3 className="text-xl">→ {g.t}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{g.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-muted-foreground leading-relaxed">
            We look for changes that are relevant to what you sell — an expansion, a new hire or an investment. A signal doesn't guarantee a purchase, but it gives your salesperson a clear reason to reach out.
          </p>
        </div>
      </section>

      {/* Steering */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="mono text-[11px] tracking-[0.18em] text-ink-foreground/70">FOR SALES LEADERS</div>
            <h2 className="mt-4 text-3xl md:text-4xl leading-tight">Give prospecting clear direction, every week.</h2>
            <p className="mt-5 text-ink-foreground/80 leading-relaxed">
              Less time searching and researching. More time for relevant conversations with new potential customers. We build the workflow in Clay and deliver directly to you in Slack or a similar channel.
            </p>
          </div>
          <ul className="space-y-4">
            {STEERING.map(([a, b]) => (
              <li key={a} className="rounded-2xl bg-ink-foreground/5 ring-1 ring-ink-foreground/15 p-5 text-lg">
                <span className="font-serif italic">{a}</span> <span className="text-ink-foreground/80">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Eyebrow>It's that simple</Eyebrow>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            ["1", "A short meeting", "We review what you sell, your TAM and which signals indicate an opportunity."],
            ["2", "We build the workflow", "Monitoring, research and contact details are set up in Clay."],
            ["3", "Leads every Monday", "At least 5 hot companies land in your channel — every week."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-7">
              <div className="font-serif italic text-4xl text-ember">{n}</div>
              <h3 className="mt-3 text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12"><CTA /></div>
      </section>

      {/* Pris */}
      <section id="pris" className="mx-auto max-w-3xl px-6 pb-24">
        <Eyebrow>Pricing</Eyebrow>
        <div className="mt-8 rounded-3xl border border-border bg-card p-8 md:p-12 shadow-sm">
          <div className="mono text-[11px] tracking-[0.18em] text-muted-foreground">MONDAY LEADS</div>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-serif text-5xl md:text-6xl">SEK 23,000</span>
            <span className="text-muted-foreground">/ month excl. VAT</span>
          </div>
          <p className="mt-3 text-sm font-medium text-ember">No lock-in period</p>
          <ul className="mt-8 space-y-3">
            {[
              "At least 5 hot leads every Monday (at least 20 per month)",
              "Companies that match your TAM, with current signals",
              "Contacts with verified email, mobile and LinkedIn",
              "A concrete reason to reach out to each company",
              "Sources and research behind every lead",
              "Delivered directly in Slack or a similar channel",
            ].map((t) => (
              <li key={t} className="flex gap-3"><span className="text-ember">✓</span>{t}</li>
            ))}
          </ul>
          <div className="mt-10"><CTA /></div>
        </div>
      </section>

      {/* Intresse */}
      <section id="intresse" className="mx-auto max-w-3xl px-6 pb-24 scroll-mt-20">
        <Eyebrow>Interested?</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Get a sample of  <span className="italic-accent">your</span>  Monday lead brief.</h2>
        <p className="mt-4 text-muted-foreground">Fill in the form and we'll get back to you — no obligation.</p>
        <div className="mt-8"><InterestForm lang="en" /></div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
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

      <SiteFooter lang="en" />
    </div>
  );
}

