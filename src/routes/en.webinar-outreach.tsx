import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Webinar 13 Oct: Why getting replies to outreach is harder | Mindwile";
const DESC =
  "Tuesday 13 October at 09:00. Learn to find companies where something has changed, choose the right person and write messages that get replies. Free webinar for B2B sales.";

export const Route = createFileRoute("/en/webinar-outreach")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/en/webinar-outreach" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/en/webinar-outreach" }],
  }),
  component: WebinarPage,
});

const POINTS = [
  "Why sending more messages does not automatically create more sales conversations",
  "How to find companies where something has actually happened",
  "How to decide who is relevant to contact and why",
  "How to write a message based on the recipient’s situation",
  "How to follow up and improve what works",
];

function scrollToForm() {
  document.getElementById("anmalan")?.scrollIntoView({ behavior: "smooth" });
}

function WebinarPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="en" />

      <section className="mx-auto max-w-4xl px-6 pt-20 !mt-0">
        <Eyebrow>Webinar · Tuesday 13 October at 09:00</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-6xl leading-[1.08]">
          I have noticed it has become <span className="italic-accent">harder to get replies</span> to outreach
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground max-w-2xl">
          It is not surprising. More companies can find the same people, write
          personalised emails with AI and send them at scale. For the recipient,
          another "personal" email easily becomes just another email.
        </p>
        <p className="mt-4 text-lg font-semibold">So what does it take for outreach to get results now?</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button onClick={scrollToForm} className="rounded-full bg-ember px-6 py-3 text-sm font-medium text-white hover:brightness-95 transition">
            Register for free
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20 md:pb-28">
        <Eyebrow>What we cover</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">What has changed — and how to adapt the way you work.</h2>
        <ol className="mt-10 space-y-4">
          {POINTS.map((p, i) => (
            <li key={p} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
              <span className="font-serif italic text-2xl text-ember">0{i + 1}</span>
              <span className="text-lg leading-snug pt-1">{p}</span>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-3xl border-l-4 border-ember bg-ember-soft/60 p-8 md:p-10">
          <div className="mono text-[11px] tracking-[0.18em] uppercase text-ember">The goal</div>
          <p className="mt-3 font-serif text-2xl md:text-3xl leading-snug">
            You leave with tools that give you and your salespeople{" "}
            <span className="italic-accent">better replies to your outreach</span>.
          </p>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-6 py-16 grid gap-6 md:grid-cols-3">
          {[
            ["When", "Tuesday 13 October, 09:00"],
            ["Format", "Live online webinar"],
            ["Who it is for", "Those working in sales or growth at a B2B company"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="mono text-[11px] tracking-[0.18em] uppercase text-ember">{k}</div>
              <div className="mt-2 text-lg">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="anmalan" className="mx-auto max-w-3xl px-6 scroll-mt-40">
        <Eyebrow>Registration</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Secure your place</h2>
        <p className="mt-4 text-muted-foreground">
          Do you work in sales or growth at a B2B company? Register below.
        </p>
        <div className="mt-8 rounded-2xl border border-border bg-card p-2 overflow-hidden">
          <iframe
            title="Webinar registration"
            width="100%"
            height="480"
            frameBorder="0"
            src="https://app.livestorm.co/p/fa733542-bed6-42ef-b340-2cff38603aab/form"
          />
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
