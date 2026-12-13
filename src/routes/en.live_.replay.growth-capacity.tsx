import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site";

const YT_ID = "EuneioPPWeE";

export const Route = createFileRoute("/en/live_/replay/growth-capacity")({
  head: () => ({
    meta: [
      { title: "Replay: Build capacity for growth — Mindwile Live" },
      {
        name: "description",
        content:
          "Watch the Mindwile Live replay from 12 August: why an operating system for sales beats more activities, and how to start building capacity for growth.",
      },
      { property: "og:title", content: "Replay: Build capacity for growth — Mindwile Live" },
      {
        property: "og:description",
        content:
          "30 minutes on operating systems for sales and capacity for growth with Niklas Gustavsson. Watch the recording from 12 August.",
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
      <SiteHeader theme="dark" lang="en" />

      <section className="!mt-0">
        <div className="mx-auto max-w-5xl px-6 pt-12 pb-16">
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-ink shadow-xl">
            <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${YT_ID}`}
                title="Mindwile Live — Build capacity for growth"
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
