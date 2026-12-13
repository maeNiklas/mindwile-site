import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site";

export const Route = createFileRoute("/en/lunch-learn/")({
  head: () => ({
    meta: [
      { title: "Lunch & Learn — mindwile" },
      {
        name: "description",
        content:
          "Invite your leadership team to a Lunch & Learn with mindwile. 60 minutes on how AI is changing who gets to sell and which company gets to grow.",
      },
      { property: "og:title", content: "Lunch & Learn — mindwile" },
      {
        property: "og:description",
        content:
          "60 minutes for your leadership team: AI isn't changing how we sell, AI is changing who gets to sell and which company gets to grow.",
      },
    ],
  }),
  component: LunchLearnPage,
});

function LunchLearnPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" lang="en" />

      {/* Hero — white canvas */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-20 grid gap-12 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs tracking-[0.18em] uppercase mono">
              <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
              Lunch &amp; Learn
            </div>
            <h1 className="mt-8 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
              <span className="italic-accent text-ember">Technology and AI</span>
              <br />
              are changing who gets to{" "}
              <span className="relative inline-block">
                <span className="relative z-10">sell</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-ember-soft -z-0" />
              </span>
              ,
              <br />
              and <strong className="underline decoration-ember decoration-4 underline-offset-4">which company</strong> gets to grow.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">
              This isn't something coming a year from now. It's happening now,
              continuously. Every week the bar for what's possible in B2B sales
              moves, and the gap between companies rebuilding their sales
              engine and those waiting keeps growing.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="/en/contact"
                className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition shadow-lg shadow-ember/30"
              >
                Book a call with Niklas →
              </a>
              <a
                href="mailto:info@mindwile.com?subject=Lunch%20%26%20Learn"
                className="rounded-full border-2 border-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-white transition"
              >
                info@mindwile.com
              </a>
            </div>

          </div>

          {/* Banner card */}
          <aside className="hidden md:block md:mt-4 md:sticky md:top-44">
            <div className="relative w-[280px] rotate-2 rounded-3xl bg-ink text-white p-7 shadow-2xl shadow-ink/25 ring-1 ring-white/10">
              <div className="absolute -top-3 left-6 right-6 h-1.5 rounded-full bg-ember" />
              <div className="mono text-[10px] tracking-[0.28em] text-ember uppercase">
                Mindwile presents
              </div>
              <div className="mt-4 text-4xl leading-[0.95] font-serif">
                Lunch
                <br />
                <span className="italic-accent text-ember">&amp;</span> Learn
              </div>
              <div className="mt-5 h-px bg-white/15" />
              <ul className="mt-5 space-y-2 text-[13px] text-white/80">
                <li className="flex justify-between"><span className="text-white/50">Format</span><span>60 min</span></li>
                <li className="flex justify-between"><span className="text-white/50">Location</span><span>At your office</span></li>
                <li className="flex justify-between"><span className="text-white/50">Price</span><span>Free</span></li>
                <li className="flex justify-between"><span className="text-white/50">Slots</span><span>2 / month</span></li>
              </ul>
              <div className="mt-6 flex items-center gap-2 mono text-[10px] tracking-[0.22em] uppercase text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
                Application required, ongoing selection
              </div>

            </div>
          </aside>
        </div>
      </section>



      {/* Vad är det — playful two column */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] items-start">
          <div className="md:sticky md:top-32">
            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">What it is</div>
            <h2 className="mt-4 text-4xl leading-tight">
              A Lunch &amp; Learn for <span className="italic-accent">your leadership team</span>.
            </h2>
            <div className="mt-6 flex items-center gap-3 text-sm text-ink/60">
              <span className="inline-block h-px w-10 bg-ember" />
              Free of charge, two sessions per month
            </div>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              We're passionate about helping companies create growth by closing
              the gap between the opportunities that exist and the behaviors
              organizations have. That's why we offer selected companies a
              Lunch &amp; Learn, free of charge. Because we want to do it
              properly, we only take on <strong>two sessions per month</strong>.
            </p>
            <p>
              Through our daily work with the processes and technology
              companies use, and that vendors develop, we gain insight into how
              companies operate today and what opportunities actually exist.
              We'd love to share that with you, if we believe you can make
              something of it.
            </p>
          </div>

        </div>
      </section>

      {/* Vad det ger er — colorful numbered cards */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">What you get</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight max-w-3xl">
            An hour that changes how you view{" "}
            <span className="italic-accent">your own growth capacity</span>.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              {
                h: "A current-state snapshot",
                p: "We start from how you work today and present the opportunities that exist and how small efforts can create big steps and strong returns.",
                c: "bg-ember text-white",
              },
              {
                h: "Insights from the front line",
                p: "We have the privilege of spending our days implementing new technology and optimizing processes, which lets us give insight into what opportunities actually exist today.",
                c: "bg-white text-ink border-2 border-ink",
              },
              {
                h: "A shared starting point and direction",
                p: "See this Lunch & Learn as a way to elevate the discussion about where you stand and what you need to do to become the company, among you and your competitors, that wins the deals and thereby the growth.",
                c: "bg-white text-ink border-2 border-ink",
              },
              {
                h: "Concrete levers, not theory",
                p: "We point out the two to three areas where you have the most to gain over the next 90 days. No sales slides, no generic trend spotting.",
                c: "bg-ember-soft text-ink",
              },
              {
                h: "A boost for your growth journey",
                p: "Understanding the shift from activity-driven to system-driven sales process is in itself an edge. We frame it as CRM as strategy rather than just a system, where other systems beyond the customer database also matter and create advantage together.",
                c: "bg-ink text-white",
              },
              {
                h: "No sales pitch",
                p: "We're there to share and learn, not to pitch. If you then want to keep working with us, we'll talk about it. If not, you've still had a valuable hour.",
                c: "bg-white text-ink border-2 border-ink",
              },
            ].map((row, i) => (
              <div key={row.h} className={`rounded-3xl p-7 ${row.c}`}>
                <div className="mono text-xs opacity-70">0{i + 1}</div>
                <h3 className="mt-3 text-xl font-medium">{row.h}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-90">{row.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Varför nu — bold banner style */}
      <section className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Why now</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight">
            The shift is happening <span className="italic-accent">all the time</span>, not at a single point in time.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80 max-w-xl">
            <p>
              Technology, processes and buying behaviors are changing
              continuously. Companies that continuously rebuild their sales
              engine from manual work to systems double their reach without
              growing the sales team, while those that wait compete against
              companies that prospect, qualify and respond to buying signals
              faster.
            </p>
            <p>
              This isn't a technical question. It's a question of what kind of
              company you choose to be, now and going forward.
            </p>
          </div>
        </div>
        <div className="rounded-3xl bg-ink text-white p-8 relative overflow-hidden">
          <div className="relative">

            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Who it's for</div>
            <ul className="mt-5 space-y-4 text-sm">
              {[
                "CEOs who want to understand what AI actually does to the sales organization",
                "Sales leaders who want to measure growth capacity, not just pipeline",
                "Marketing leaders who want to connect signals to outreach",
                "Leadership teams in B2B companies selling to businesses",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-ember shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Praktiskt — three big colorful blocks */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { k: "Format", v: "60 minutes at your office. We bring the presentation and the conversation. You bring lunch and your leadership team.", bg: "bg-ember-soft" },
            { k: "Cost", v: "Free of charge. We do this to get to know your market, and for you to get to know us.", bg: "bg-ember/15" },
            { k: "Preparation", v: "None. Send a calendar invite and we'll prepare the rest based on your website and market.", bg: "bg-cream" },
          ].map((b) => (
            <div key={b.k} className={`rounded-3xl p-8 ${b.bg}`}>
              <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">{b.k}</div>
              <p className="mt-4 text-base leading-relaxed text-ink/85">{b.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA — big color band */}
      <section className="bg-ember text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mono text-[11px] tracking-[0.22em] uppercase opacity-80">Next step</div>
          <h2 className="mt-4 text-4xl md:text-6xl leading-[1.05] max-w-3xl mx-auto">
            Apply to have us at your next <span className="italic font-medium text-ink">leadership lunch</span>.
          </h2>
          <p className="mt-6 text-lg opacity-90 max-w-xl mx-auto">
            Only two sessions per month. Tell us briefly about your company and
            we'll get back to you.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <a
              href="/en/contact"
              className="rounded-full bg-white text-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-white transition"
            >
              Book a call with Niklas →
            </a>
          </div>

        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
