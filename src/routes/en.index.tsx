import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, SignalWave, ClayWordmark } from "@/components/site";
import { useQuery } from "@tanstack/react-query";
import { listPublishedPosts } from "@/lib/posts.functions";
import { resolvePostImage, enPost } from "@/data/posts";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { clayImplementation } from "@/data/clay-implementation";
import { HomePlaydesc } from "@/components/home-playdesc";
import { ManualVsClay } from "@/components/manual-vs-clay";
import { HomeGtmEngineers } from "@/components/home-gtm-engineers";
import { ClaybackProof } from "@/components/clayback-proof";


export const Route = createFileRoute("/en/")({
  head: () => ({
    meta: [
      { title: "Mindwile — Your operating system for creating new business" },
      {
        name: "description",
        content:
          "Mindwile helps people responsible for new business when sales is not their main job. Build a consistent approach to new business with Clay.",
      },
      { property: "og:title", content: "Mindwile — Your operating system for creating new business" },
      { property: "og:description", content: "An operating system for new business when sales is part of your role — not your entire role. Research, signals and clear next steps with Clay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnIndex,
});

function EnIndex() {
  const postsQ = useQuery({
    queryKey: ["public-posts"],
    queryFn: () => listPublishedPosts(),
  });
  const posts = (postsQ.data?.posts ?? []).map(enPost);
  return (

    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="Start" lang="en" overlay />

      {/* Hero */}
      <section className="bg-ink text-ink-foreground relative overflow-hidden min-h-[60svh] flex items-center">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
        <div aria-hidden className="absolute inset-0 opacity-40" style={{ background: "linear-gradient(125deg, transparent 58%, oklch(1 0 0 / 0.5) 58.1%, transparent 58.3%, transparent 63%, oklch(1 0 0 / 0.35) 63.1%, transparent 63.3%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16 w-full">
          <div className="mono text-[11px] tracking-[0.2em] uppercase text-ink-foreground/80">
            For those who sell — but not as their main job
          </div>
          <h1 className="mt-8 text-3xl sm:text-4xl md:text-6xl leading-[1.02] max-w-5xl !font-normal tracking-tight">
            Your <em className="font-serif italic">operating system</em> for creating new business
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-foreground/85">
            You need to create new business — while leading, delivering or
            developing the business. We help you build a consistent approach
            with the right companies, relevant conversation starters and clear
            next steps. So you can lead client conversations without doing all
            the groundwork yourself.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/en/sample" className="inline-flex items-center gap-2 rounded-full bg-card text-foreground px-6 py-3 text-sm font-medium hover:bg-card/90 transition">
              <span aria-hidden="true" className="relative inline-flex h-4 w-4 items-center justify-center"><span className="absolute inline-flex h-full w-full rounded-full bg-signal/60 animate-ping" /><span className="absolute inline-flex h-3 w-3 rounded-full border border-signal/50" /><span className="relative inline-flex h-2 w-2 rounded-full bg-signal" /></span> Get 10 companies with buying signals
            </Link>
            <Link to="/en/clay" className="rounded-full bg-card text-foreground px-6 py-3 text-sm font-medium hover:bg-card/90 shadow-sm transition inline-flex items-center gap-2">
              Sweden's first <ClayWordmark className="h-5 w-auto" /> Agency
            </Link>
          </div>
          <div className="hidden md:block absolute right-6 bottom-8 text-xs text-ink-foreground/80">
            Built in your environment. Owned by you.
          </div>
        </div>
      </section>


      <ClaybackProof lang="en" />

      <section aria-labelledby="gtm-options-heading" className="!mt-0 border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Managed Services · Built 4 you</Eyebrow>
              <h2 id="gtm-options-heading" className="mt-3 font-serif text-3xl !font-normal md:text-4xl">Two ways to work with us.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">Choose the approach that suits you: we build and run it, or we build it and hand it over.</p>
            </div>
            <ClayWordmark className="!h-8 w-auto" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article aria-labelledby="clay-puff-heading" className="relative flex min-w-0 flex-col rounded-sm border border-border bg-background p-6 md:p-8">
              <span className="absolute right-6 top-0 -translate-y-1/2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground md:right-8">For teams that want support</span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-sm border border-primary px-3 py-1.5 font-mono text-xs text-primary">Managed Services</span>
              </div>
              <h3 id="clay-puff-heading" className="mt-6 font-serif text-3xl !font-normal">We build and run your machine.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">We build your GTM machine and run it for as long as you want. You own it and receive the results — without taking on the day-to-day work.</p>
              <dl className="my-6 divide-y divide-border border-y border-border text-sm">
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Our role</dt><dd>We build, run and develop workflows for CRM data, signals, Claygents and outreach.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Your role</dt><dd>You set goals and priorities with us and take care of the business opportunities the machine delivers.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">The result</dt><dd>Your own GTM machine working for you. We run it for as long as you want. First live workflows in under {clayImplementation.firstLiveFlowsWeeksLessThan} weeks.</dd></div>
              </dl>
              <div className="mt-auto">
                <Button asChild size="lg" className="h-auto min-h-12 w-full justify-between whitespace-normal rounded-sm px-5 py-3 text-left md:min-h-16 lg:min-h-12">
                  <Link to="/en/clay">Read more about Managed Services<ArrowRight aria-hidden /></Link>
                </Button>
              </div>
            </article>
            <article aria-labelledby="built-for-you-heading" className="relative flex min-w-0 flex-col rounded-sm border border-border bg-background p-6 md:p-8">
              <span className="absolute right-6 top-0 -translate-y-1/2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground md:right-8">For teams that want to take over</span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-sm border border-primary px-3 py-1.5 font-mono text-xs text-primary">Built 4 you</span>
              </div>
              <h3 id="built-for-you-heading" className="mt-6 font-serif text-3xl !font-normal">We build it. You take over.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">We configure and build everything for you, then hand it over. You can choose to have the entire solution installed in your own environment — and continue developing it yourselves.</p>
              <dl className="my-6 divide-y divide-border border-y border-border text-sm">
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Our role</dt><dd>We build the solution and connect Clay, your CRM, Claude, OpenAI and other tools.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Your role</dt><dd>You choose the environment and priorities. After handover, you run and develop the solution yourselves.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">The result</dt><dd>A configured GTM solution with integrations in place, ready for you to take over and build on in your own environment.</dd></div>
              </dl>
              <div className="mt-auto">
                <Button asChild size="lg" className="h-auto min-h-12 w-full justify-between whitespace-normal rounded-sm px-5 py-3 text-left md:min-h-16 lg:min-h-12">
                  <Link to="/en/contact">Discuss Built 4 you<ArrowRight aria-hidden /></Link>
                </Button>
              </div>
            </article>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">More than {clayImplementation.implementationsMoreThan} implementations.</p>
        </div>
      </section>

      {/* The shift */}
      <section className="!mt-0 bg-secondary text-foreground"><div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <Eyebrow>When sales is part of your role</Eyebrow>
        <h2 className="mt-5 max-w-4xl text-4xl font-normal leading-tight md:text-5xl">
          New business needs to happen — even when your main job is something else.
        </h2>
        <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">
          As a CEO, manager, specialist or account lead, you are also expected
          to contribute to new business. We take work off your plate with
          research, outreach preparation and a follow-up structure — keeping
          sales consistent alongside your other responsibilities. You use your
          expertise where it matters most: in client conversations.
        </p>

        <div className="mt-9 grid gap-8 md:grid-cols-2 md:gap-0">
          <div className="border-t border-border py-6 md:pr-10">
            <div className="mono text-[11px] text-muted-foreground">WHEN IT ALL DEPENDS ON YOU</div>
            <h3 className="mt-3 text-2xl font-normal">Sales has to wait until there's time.</h3>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {[
                "Leadership, clients and delivery push new business aside",
                "You find companies and prepare every contact yourselves",
                "Contacts and follow-ups are scattered",
                "It is unclear where the next opportunity will come from",
              ].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-muted-foreground">—</span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-background p-6 text-foreground md:p-8">
            <div className="mono text-[11px] tracking-[0.18em] text-ember">WITH A CONSISTENT WAY OF WORKING</div>
            <h3 className="mt-3 text-2xl font-normal">More time for client conversations. Better forward planning.</h3>
            <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              {[
                "Relevant companies, contacts and conversation starters are prepared",
                "Clear priorities for who to contact and why",
                "Follow-ups and next steps stay on track",
                "A shared overview of outreach and upcoming conversations",
              ].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-ember">→</span>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div></section>

      {/* Three things */}
      <section className="!mt-10 md:!mt-14 mx-auto max-w-6xl px-6 pb-4">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="mt-5 text-4xl md:text-5xl">Three things, in the right order.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Identify your TAM", d: "Total addressable market, ideal customer profiles and segments. We start with who you should actually win, not with more activity." },
            { n: "02", t: "We build systems in Clay", d: "Data, signals and qualification come together in one flow. Right accounts, right message, right time, automatically." },
            { n: "03", t: "We run and improve it", d: "We operate the workflows continuously, track what leads to deals and improve what works. Your sales process becomes measurable, predictable and yours to own." },
          ].map((c) => (
            <div key={c.n} className="rounded-2xl border border-border bg-card p-8">
              <div className="font-serif italic text-3xl text-ember">{c.n}</div>
              <h3 className="mt-4 text-xl">{c.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </section>



      {/* Clay tool */}
      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-2 items-start">
        <div>
          <Eyebrow>The tool</Eyebrow>
          <h2 className="mt-5 text-4xl">
            We build in <ClayWordmark className="ml-1 text-[0.95em]" />.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Clay is the GTM platform behind the system, infrastructure for pulling
            and enriching data, running agent-driven workflows and launching
            GTM playbooks. As Sweden's first Clay Agency, we build flows that qualify
            accounts, personalize at scale and feed your pipeline with the right intent.
          </p>
          <Link to="/en/clay" className="mt-6 inline-flex items-center gap-2 text-ember font-medium hover:gap-3 transition-all">
            How we work in Clay <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
          {[
            { c: "bg-emerald-500", t: "Build the account list from your TAM" },
            { c: "bg-sky-500",     t: "Monitor signals" },
            { c: "bg-emerald-500", t: "CRM enrichment" },
            { c: "bg-amber-500",   t: "Score and prioritize automatically" },
            { c: "bg-ember",       t: "Activate in outbound and CRM", active: true },
          ].map((r) => (
            <div key={r.t} className={
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm " +
              (r.active ? "bg-ember/10 text-foreground" : "bg-muted/60 text-muted-foreground")
            }>
              <span className={"w-2 h-2 rounded-full " + r.c} />
              {r.t}
            </div>
          ))}
        </div>
      </div></section>


      <HomePlaydesc lang="en" />


      <ManualVsClay lang="en" />

      <HomeGtmEngineers lang="en" />

      {/* News teaser */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <Eyebrow>Latest from Mindwile</Eyebrow>
            <h2 className="mt-4 text-3xl md:text-4xl">News and insights.</h2>
          </div>
          <Link to="/en/news" className="text-ember font-medium hover:underline">All news →</Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug} className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-ember/50 transition">
              <Link to="/en/news/$slug" params={{ slug: p.slug }} aria-label={`Read the article: ${p.title}`} className="block overflow-hidden">
                {p.image ? (
<img
                  src={resolvePostImage(p.image)}

                  alt=""
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
) : (
<div aria-hidden className="w-full h-48 bg-ink" />
)}
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mono text-[11px] tracking-[0.14em] uppercase">
                  <span className="text-ember">{p.tag}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{p.date}</span>
                </div>
                <h3 className="mt-3 text-xl md:text-2xl font-serif group-hover:text-ember transition">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.excerpt.length > 110 ? `${p.excerpt.slice(0, 110).trimEnd()}…` : p.excerpt}
                </p>
                <Link
                  to="/en/news/$slug"
                  params={{ slug: p.slug }}
                  className="mt-5 inline-flex self-start text-sm font-medium text-ember underline underline-offset-4 hover:no-underline transition"
                >
                  Read more about {p.title} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
