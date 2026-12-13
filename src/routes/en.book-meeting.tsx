import { createFileRoute } from "@tanstack/react-router";
import { MeetingCalendar } from "@/components/meeting-calendar";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Book a meeting with Niklas | Mindwile";
const DESC = "Choose a time that suits you and book a meeting with Niklas Gustavsson at Mindwile.";

export const Route = createFileRoute("/en/book-meeting")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (s: Record<string, unknown>): { email?: string } => ({ email: typeof s.email === "string" && s.email.length <= 254 ? s.email : undefined }),
  component: BokaMotePage,
});

function BokaMotePage() {

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader lang="en" />
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <Eyebrow>Book a meeting</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl leading-[1.05]">
          Book a <span className="italic-accent">meeting</span> with Niklas.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
          Choose a time that suits you in the calendar below.
        </p>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <MeetingCalendar lang="en" {...Route.useSearch()} />
      </section>
      <SiteFooter lang="en" />
    </div>
  );
}
