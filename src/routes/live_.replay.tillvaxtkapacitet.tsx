import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site";

const YT_ID = "EuneioPPWeE";

export const Route = createFileRoute("/live_/replay/tillvaxtkapacitet")({
  head: () => ({
    meta: [
      { title: "Replay: Bygg tillväxtkapacitet — Mindwile Live" },
      {
        name: "description",
        content:
          "Se replayen från Mindwile Live den 12 augusti: varför ett operativsystem för försäljning slår fler aktiviteter, och hur du börjar bygga tillväxtkapacitet.",
      },
      { property: "og:title", content: "Replay: Bygg tillväxtkapacitet — Mindwile Live" },
      {
        property: "og:description",
        content:
          "30 minuter om operativsystem för försäljning och tillväxtkapacitet, med Niklas Gustavsson. Se inspelningen från 12 augusti.",
      },
      { property: "og:type", content: "video.other" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content: `https://img.youtube.com/vi/${YT_ID}/maxresdefault.jpg`,
      },
      {
        name: "twitter:image",
        content: `https://img.youtube.com/vi/${YT_ID}/maxresdefault.jpg`,
      },
    ],
  }),
  component: ReplayPage,
});

function ReplayPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" />

      <section className="!mt-0">
        <div className="mx-auto max-w-5xl px-6 pt-12 pb-16">
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-ink shadow-xl">
            <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${YT_ID}`}
                title="Mindwile Live — Bygg tillväxtkapacitet"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>

  );
}
