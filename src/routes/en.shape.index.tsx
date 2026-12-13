import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/en/shape/")({
  head: () => ({
    meta: [
      { title: "SHAPE™ — Keep sales moving when you’re busy | Mindwile" },
      {
        name: "description",
        content:
          "SHAPE™ helps you keep sales moving when other responsibilities take up your time: find the right companies, capture need signals and prepare your next client conversation.",
      },
      { property: "og:title", content: "SHAPE™ — Keep sales moving when you’re busy | Mindwile" },
      {
        property: "og:description",
        content:
          "Five steps giving you relevant companies, prepared contacts and a follow-up structure when sales is only part of your role.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ — the method | Mindwile" },
      {
        name: "twitter:description",
        content: "Five steps that keep sales on track while leadership, clients and delivery take up your time.",
      },
    ],
  }),
  component: ShapePageEn,
});

const STEPS = [
  {
    letter: "S",
    word: "ource",
    body:
      "We map companies that may need your offering. Industry, size, geography and needs become a concrete target market — so you know which companies to approach.",
  },
  {
    letter: "H",
    word: "arvest",
    body:
      "We gather context about each company’s business, projects and relevant decision-makers. You get a basis for why your offering may be relevant and who to talk to, rather than starting every contact from scratch.",
  },
  {
    letter: "A",
    word: "lert",
    body:
      "We monitor changes that may create new needs: new projects, recruitment, expansion or technology shifts. Signals give you reasons to reach out or reconnect — they are not a promise of a sale.",
  },
  {
    letter: "P",
    word: "rioritize",
    body:
      "We prioritise companies based on their fit with your offering, current signals and your goals. You get a clear basis for where the next client conversation may be most useful, instead of a long unsorted list.",
  },
  {
    letter: "E",
    word: "nable",
    body:
      "We make contact briefs and next steps available in your workflow and CRM. You lead client conversations by email, LinkedIn or phone, with a structure for follow-ups and reconnects that keeps the work on track even when other responsibilities take up your time.",
  },
];

function ShapePageEn() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" active="Offering" lang="en" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-12">
        <Eyebrow>For those who sell — but not as their main job</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-6xl leading-[1.05] max-w-3xl">
          SHAPE
          <sup className="text-[0.5em] align-super font-medium">™</sup> —{" "}
          <span className="italic-accent text-ember">keep sales moving when you’re busy with everything else</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          You need to win new business while leading, delivering or developing
          the business. Sales needs to keep moving even when other responsibilities
          fill your calendar. SHAPE™ is five steps that keep the work on track:
          the right companies, relevant need signals, prepared contacts and
          structured follow-ups — so you can spend your sales time on client
          conversations. The workflow is built in your own environment, with your own data.
        </p>
        <blockquote className="mt-8 max-w-3xl border-l-2 border-ember pl-6 text-lg leading-relaxed text-ink/80">
          &ldquo;You know your clients and your offering. SHAPE™ helps
          you see who to talk to, why now and what comes next — even when
          other responsibilities fill your calendar.&rdquo;
        </blockquote>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <ol className="grid gap-5 md:grid-cols-2">
          {STEPS.map((s) => (
            <li key={s.letter} className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl text-ember">{s.letter}</span>
                <span className="text-xl text-ink/60">{s.word}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-ink/10 p-7">
            <h2 className="text-2xl leading-snug">Before</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              New business gets attention when there is a gap. You find companies,
              prepare contacts and try to remember who needs a follow-up.
              When other responsibilities take over, sales loses momentum —
              and the next opportunity slips further away.
            </p>
          </div>
          <div className="rounded-3xl bg-ink text-white p-7">
            <h2 className="text-2xl leading-snug">After, with SHAPE™</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Relevant companies and contact briefs are collected in your own CRM.
              Need signals give you reasons to reach out, and follow-ups get a
              clear structure. You keep the client conversation and gain a
              recurring workflow that does not have to start over when
              other responsibilities take up your time.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-ink/10 p-7">
            <h2 className="text-xl leading-snug">What SHAPE™ does not promise</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              SHAPE™ prepares and prioritises the groundwork for new client
              conversations. You assess needs, connect your offering to the client’s needs
              and handle proposals, negotiations and closing.
              The method does not replace your client relationship or
              guarantee meetings or new business.
            </p>
          </div>
          <div className="rounded-3xl border border-ink/10 p-7">
            <h2 className="text-xl leading-snug">The platforms we build with</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Clay for data collection, enrichment and signal capture. Notion for
              structure and shared overview. AI models for qualification, scoring and
              copy. The tools are how we build — the method is what you buy.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-white p-9">
          <div className="mono text-[10px] tracking-[0.28em] uppercase text-ember">
            SHAPE™ in your everyday
          </div>
          <h2 className="mt-5 text-3xl leading-tight max-w-2xl">
            For those taking responsibility for new business — alongside everything else.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link
              to="/en/shape/saas"
              className="rounded-2xl border border-white/15 p-6 transition hover:bg-white/5"
            >
              <div className="text-xl">SaaS companies</div>
              <p className="mt-2 text-sm text-white/70">
                You already have a sales team. The question is giving them the right
                companies at the right moment — and being able to show that it is the
                system, not luck, driving the results.
              </p>
              <span className="mt-4 inline-block text-sm text-ember">Read more →</span>
            </Link>
            <Link
              to="/en/shape/services"
              className="rounded-2xl border border-white/15 p-6 transition hover:bg-white/5"
            >
              <div className="text-xl">Service businesses</div>
              <p className="mt-2 text-sm text-white/70">
                You work on sales alongside clients, teams and delivery.
                SHAPE™ takes research and contact preparation off your plate
                and keeps follow-ups on track when other responsibilities need your attention.
              </p>
              <span className="mt-4 inline-block text-sm text-ember">Read more →</span>
            </Link>
          </div>
          <div className="mt-9">
            <Link
              to="/en/contact"
              className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition inline-block"
            >
              Let's have a talk →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
