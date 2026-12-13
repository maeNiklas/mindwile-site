import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { Button } from "@/components/ui/button";
import { medtechOffer, medtechOfferPrice } from "@/data/medtech-offer";

export const Route = createFileRoute("/en/shape/medtech")({
  head: () => ({
    meta: [
      { title: "SHAPE™ for MedTech | Six weeks for SEK 72,000 | Mindwile" },
      {
        name: "description",
        content:
          "Prioritise hospitals, find the right contacts and take the first step towards an evaluation. Six-week implementation for one product in one market, SEK 72,000 excluding VAT.",
      },
      { property: "og:title", content: "SHAPE™ for MedTech | Six weeks for SEK 72,000 | Mindwile" },
      {
        property: "og:description",
        content:
          "Prioritise hospitals, find the right contacts and take the first step towards an evaluation. Six-week implementation for one product in one market, SEK 72,000 excluding VAT.",
      },
      { property: "og:url", content: "https://mindwile.com/en/shape/medtech" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ for MedTech | Six weeks for SEK 72,000 | Mindwile" },
      {
        name: "twitter:description",
        content: "Prioritise hospitals, find the right contacts and take the first step towards an evaluation. Six-week implementation for one product in one market, SEK 72,000 excluding VAT.",
      },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/en/shape/medtech" }],
  }),
  component: ShapeMedtechPageEn,
});

const BLOCKS = [
  {
    title: "Find hospitals where your product fits",
    body: "We prioritise hospitals with relevant needs based on where your product is already used, the type of clinical department and the problem it solves.",
  },
  {
    title: "Find the right way in",
    body: "You get context on the clinical lead, department head and, where needed, procurement or IT. We also identify existing relationships that could help start a conversation.",
  },
  {
    title: "Act when something has changed",
    body: "A new unit, an investment or a published request for information from the buyer (RFI) may give you a reason to get in touch. Each signal has a source and becomes a hypothesis to confirm in conversation. You participate in line with public procurement procedures.",
  },
  {
    title: "Take the first step towards an evaluation",
    body: "Mindwile researches the hospital and prepares contact briefs. Your sales team reviews the material and leads the conversation. You assess the clinical and regulatory questions relating to your product.",
  },
  {
    title: "Move each conversation forward",
    body: "A weekly routine in your existing workspace or CRM makes next steps and owners visible. We also review earlier conversations that may be worth reopening.",
  },
  {
    title: "Review progress after six weeks",
    body: "We review which hospitals you have prioritised, which conversations have started or resumed, which needs have been confirmed and what concrete next steps are in place.",
  },
];

function ShapeMedtechPageEn() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <SiteHeader theme="dark" active="Offering" lang="en" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <Eyebrow>SHAPE™ for MedTech</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
          Your product is in its first hospitals.{" "}
          <span className="italic-accent text-ember">How do you reach the next ten?</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Mindwile helps Swedish medtech companies prioritise which hospitals to approach next, find the right people and take the first step towards an evaluation. Over six weeks, we establish this way of working with your team and apply it to real opportunities for one product in one chosen market.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <div>
            <p className="text-lg font-medium">{medtechOfferPrice("en")}</p>
            <p className="mt-1 text-sm text-ink/70">Fixed price for the entire implementation.</p>
          </div>
          <Button asChild size="lg" className="h-auto rounded-full px-6 py-3">
            <Link to={medtechOffer.bookingDestinations.en}>Book a call →</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <div key={b.title} className="rounded-3xl border border-ink/10 bg-background p-7 shadow-sm">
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
            We start with your experience of where the product is used, the needs it addresses and how previous conversations have progressed. The implementation covers one product, one type of care setting and one market. Together, we prioritise hospitals and work through real opportunities every week. Mindwile prepares research and contact briefs for your team to review and use in conversations. We track next steps and owners in your existing workspace or CRM.
          </p>
          <Link to="/en/shape" className="mt-5 inline-block text-sm text-ember underline">
            Read the full method →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-primary-foreground p-9 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug">
              Which hospitals should you talk to next?
            </h2>
            <p className="mt-3 text-sm text-primary-foreground/70">
              Mindwile presents {medtechOffer.introductoryHospitalExamples === 3 ? "three" : medtechOffer.introductoryHospitalExamples} hospital examples for one of your products, with reasons to prioritise them, a potential contact and an opening question, as the basis for an initial conversation.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild size="lg" className="h-auto rounded-full bg-primary-foreground text-primary px-6 py-3 hover:bg-primary-foreground/90">
              <Link to={medtechOffer.bookingDestinations.en}>
                Book a call →
              </Link>
            </Button>
            <Link
              to="/en/shape"
              className="rounded-full border border-primary-foreground/25 px-6 py-3 text-sm hover:bg-background/10 transition"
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
