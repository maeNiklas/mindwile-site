import { createFileRoute } from "@tanstack/react-router";
import { MeetingCalendar } from "@/components/meeting-calendar";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Boka möte med Niklas | Mindwile";
const DESC = "Välj en tid som passar dig och boka ett möte med Niklas Gustavsson på Mindwile.";

export const Route = createFileRoute("/boka-mote")({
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
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <Eyebrow>Boka möte</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl leading-[1.05]">
          Boka ett <span className="italic-accent">möte</span> med Niklas.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
          Välj en tid som passar dig i kalendern nedan.
        </p>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <MeetingCalendar {...Route.useSearch()} />
      </section>
      <SiteFooter />
    </div>
  );
}
