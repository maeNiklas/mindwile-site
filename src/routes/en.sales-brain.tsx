import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow, ClayWordmark } from "@/components/site";
import { submitPlaybookLead } from "@/lib/playbook.functions";
import brainDiagram from "@/assets/sales-brain-diagram.png.asset.json";

export const Route = createFileRoute("/en/sales-brain")({
  head: () => ({
    meta: [
      { title: "Sales Brain: Your AI's missing piece | Mindwile" },
      {
        name: "description",
        content:
          "Sales Brain — the architecture that makes AI relevant in B2B sales. Download Mindwile's playbook on how to build it yourself.",
      },
      { property: "og:title", content: "Sales Brain: Your AI's missing piece | Mindwile" },
      {
        property: "og:description",
        content:
          "Sales Brain — the architecture that makes AI relevant in B2B sales. Download Mindwile's playbook on how to build it yourself.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sales Brain: Your AI's missing piece | Mindwile" },
      {
        name: "twitter:description",
        content:
          "Sales Brain — the architecture that makes AI relevant in B2B sales. Download Mindwile's playbook on how to build it yourself.",
      },
    ],
  }),
  component: SalesBrainPage,
});

const aiKnows = [
  "AI knows what's on your website",
  "AI knows what's on the LinkedIn profile",
  "AI knows nothing about why your customers actually buy",
];

const components = [
  {
    n: "01",
    t: "A content layer",
    d: "Business plan, offerings, ICP, positioning, case study library, objection library, meeting transcripts, customer insights. Everything organized in a searchable structure.",
  },
  {
    n: "02",
    t: "A signal engine",
    d: "Identifies what's happening at your prospects right now — new hires, funding rounds, technology changes, published content, growth signals. The trigger for when to reach out.",
  },
  {
    n: "03",
    t: "A mapping layer in between",
    d: "When a signal is captured, it's matched to the right angle, the right case study and the right offering from your Brain. AI writes communications based on what you actually know and what the recipient actually needs right now.",
  },
];

const without = [
  "Generic AI outreach like everyone else's",
  "The salesperson starts from scratch every time",
  "Knowledge gets stuck in people's heads and old documents",
  "CRM as a passive archive",
  "Communications deleted in three seconds",
];

const withBrain = [
  "Communications that are relevant, personal and timely",
  "AI has full context about your business and the recipient",
  "All knowledge searchable and usable",
  "CRM as an active source of insights",
  "Messages that knock exactly when someone is ready to open the door",
];

const whyNow = [
  {
    t: "AI models can do it now",
    d: "The difference between generic and truly effective AI communications is no longer about the model — it's about the knowledge you feed it.",
  },
  {
    t: "Signal detection has been industrialized",
    d: "Monitoring hundreds of prospects used to mean manual research. Now it's a workflow.",
  },
  {
    t: "Buyers have no tolerance for generic messaging",
    d: "Personal, relevant and timely is no longer an advantage. It's the minimum needed to get noticed.",
  },
];

const playbookContents = [
  "What Sales Brain is and why you need it",
  "The technology you need",
  "What belongs in the Brain and what belongs in the CRM",
  "A step-by-step guide to building it yourself (four to eight weeks)",
  "Common mistakes to avoid",
  "The quality loop that makes the system sharper over time",
];

const faq = [
  {
    q: "Is this the same as a CRM?",
    a: "No. A CRM stores transactions and communications. Sales Brain stores knowledge and insights. They complement each other.",
  },
  {
    q: "Do we need Clay to build a Sales Brain?",
    a: "No, but you need a signal tool for the engine to work to its full potential. We recommend Clay.",
  },
  {
    q: "Can we build this ourselves?",
    a: "Yes. The playbook shows you how. Many companies choose to bring in help to speed up the process — but the ownership principle stays the same.",
  },
  {
    q: "Does it work for smaller companies?",
    a: "The method is designed for companies with SEK 20–200 million in revenue. Smaller companies can often manage without it.",
  },
  {
    q: "What does it cost?",
    a: "The playbook is free. If you'd like us to build it for you, we'll put together a plan based on your needs — get in touch and let's talk.",
  },
];

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-ember"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function PlaybookForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await submitPlaybookLead({
        data: { first_name: firstName.trim(), email: email.trim(), company: company.trim() || null },
      });
      if (res.ok) {
        const { identifyVisitor } = await import("@/lib/visitor-tracking");
        void identifyVisitor(email.trim(), {
          form: "playbook",
          first_name: firstName.trim(),
          company: company.trim() || null,
        });
      }
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-white/20 bg-white/5 p-8 text-center">
        <h3 className="text-xl">Thank you {firstName || ""}!</h3>
        <p className="mt-3 text-ink-foreground/80 text-sm leading-relaxed">
          The playbook is on its way to  {email}. Feel free to get in touch to discuss how it fits your business.
        </p>
        <Link
          to="/en/contact"
          className="mt-6 inline-flex rounded-full bg-white text-ink px-6 py-3 text-sm font-medium"
        >
          Book a call
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/20 bg-white/5 p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <input
          required
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name"
          className="rounded-lg border border-white/20 bg-ink px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-none focus:border-ember"
        />
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="rounded-lg border border-white/20 bg-ink px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-none focus:border-ember"
        />
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company"
          className="rounded-lg border border-white/20 bg-ink px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-foreground/45 outline-none focus:border-ember"
        />
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 w-full sm:w-auto inline-flex justify-center rounded-full bg-ember text-white px-8 py-4 text-base font-medium transition hover:bg-ember/90 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Download the free playbook"}
      </button>
      {state === "error" && (
        <p className="mt-3 text-sm text-ember">
          Something went wrong. Please try again or email info@mindwile.com.
        </p>
      )}
    </form>
  );
}

function SalesBrainPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Sales Brain" lang="en" />

      {/* 1. Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <Eyebrow>Sales Brain · SHAPE™</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
          You don't need a CRM. You need a Sales Brain.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          The architecture that gets your AI to stop writing generic emails — and start writing like someone who actually understands your business and your customers.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#playbook"
            className="inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium transition hover:bg-ember/90"
          >
            Download the playbook
          </a>
          <Link
            to="/en/contact"
            className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-medium transition hover:bg-muted"
          >
            Book a call
          </Link>
        </div>
      </section>

      {/* 2. Problemet */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <h2 className="text-2xl md:text-3xl leading-tight">
            The problem isn't AI. It's what you feed it.
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Most B2B companies think the problem with sales is the tool. That a better CRM will solve it. That a smarter AI writer will solve it. That another prospecting platform will solve it.
            </p>
            <p className="text-foreground font-medium">It won't.</p>
            <p>
              The problem is that all the knowledge that would make communications relevant lives in the wrong places. In three people's heads. In old presentations. In Slack threads from last year. In meeting notes no one reads. And what's in the CRM sits there as a system of record — not as knowledge AI can reason with.
            </p>
            <p>
              When a salesperson writes an email, they start from scratch every time. They may turn to ChatGPT or Claude for help, but the AI has no access to the context that would make the result relevant.
            </p>
            <ul className="grid gap-3 sm:grid-cols-3 pt-2">
              {aiKnows.map((x) => (
                <li
                  key={x}
                  className="rounded-2xl border border-border p-5 text-sm text-foreground leading-relaxed"
                >
                  {x}
                </li>
              ))}
            </ul>
            <p className="text-foreground">
              The result is generic text. Deleted in three seconds.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Vad Sales Brain är */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="max-w-3xl text-2xl md:text-4xl leading-tight">
            A Sales Brain is the architecture that fixes it.
          </h2>
          <p className="mt-6 max-w-2xl text-ink-foreground/80 leading-relaxed">
            Sales Brain is a structured, searchable, living knowledge base that brings together everything your company knows about its business, its market and its customers — in a way that lets AI use that knowledge in real time.
          </p>

          <div className="mt-12 overflow-hidden rounded-3xl bg-white">
            <img
              src={brainDiagram.url}
              alt="The Sales Brain architecture: signals from Clay and knowledge in Notion meet in the AI layer that powers communications and CRM, with a quality loop back to the Brain."
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {components.map((c) => (
              <div key={c.n} className="rounded-2xl border border-white/15 p-7">
                <div className="mono text-[11px] tracking-[0.18em] text-ember">{c.n}</div>
                <h3 className="mt-4 text-lg">{c.t}</h3>
                <p className="mt-3 text-sm text-ink-foreground/75 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Före och efter */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border p-8">
            <div className="mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              Without a Brain
            </div>
            <ul className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              {without.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-border" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-ink p-8">
            <div className="mono text-[11px] tracking-[0.18em] text-ember uppercase">
              With a Brain
            </div>
            <ul className="mt-6 space-y-4 leading-relaxed">
              {withBrain.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Varför just nu */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="max-w-3xl text-2xl md:text-3xl leading-tight">
            Three things have made Sales Brain both possible and necessary.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {whyNow.map((c) => (
              <div key={c.t} className="rounded-2xl border border-border p-7">
                <h3 className="text-lg leading-snug">{c.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ägandeskap */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-muted p-10 grid gap-8 md:grid-cols-[1fr_1.6fr]">
          <h2 className="text-2xl md:text-3xl leading-tight">
            You must own your Sales Brain.
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Over time, your Sales Brain becomes your company's most valuable intangible asset. It holds the accumulated understanding of your market, your customers and what works in your particular niche.
            </p>
            <p>
              Letting a supplier own it means letting someone else own the heart of your business. If you bring in help to build it — make sure they build it in your environment, not theirs.
            </p>
            <p className="text-foreground">
              That's the most important principle in our playbook. And it's the principle we follow in every client engagement.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Playbooken */}
      <section id="playbook" className="bg-ink text-ink-foreground scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>Playbook</Eyebrow>
          <h2 className="mt-6 max-w-3xl text-2xl md:text-4xl leading-tight">
            We're now publishing our playbook.
          </h2>
          <p className="mt-6 max-w-2xl text-ink-foreground/80 leading-relaxed">
            A complete guide showing how we build Sales Brain — the architecture, the methodology and the key considerations. Written so you can do it yourselves if you want to.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {playbookContents.map((x) => (
              <li key={x} className="flex gap-3 text-sm text-ink-foreground/85 leading-relaxed">
                <Check />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-12 max-w-3xl">
            <PlaybookForm />
          </div>
        </div>
      </section>

      {/* 8. Hjälp att bygga */}
      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-10 md:grid-cols-[1fr_1.6fr]">
        <h2 className="text-2xl md:text-3xl leading-tight">We build it for you, with you.</h2>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            Sales Brain is the core of our SHAPE™ offering. We build your complete revenue engine — Brain,  <ClayWordmark className="text-[0.95em]" />, CRM integration, outreach and ongoing operations — and you own everything from day one.
          </p>
          <p>
            You get a self-running sales operation that's predictable, scalable and builds long-term company value.
          </p>
          <Link
            to="/en/contact"
            className="inline-flex rounded-full bg-ink text-ink-foreground px-6 py-3 text-sm font-medium transition hover:bg-ink/90"
          >
            Book a call
          </Link>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl md:text-3xl">Frequently asked questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 list-none text-base font-medium">
                  {f.q}
                  <span className="text-muted-foreground transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
