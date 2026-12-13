import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site";

const videoId = "nhavaTItghE";

// Add the page's text here when it is supplied.
const pageText: string = "";

export const Route = createFileRoute("/source-companies")({
  head: () => ({
    meta: [
      { title: "Source Companies — Mindwile" },
      { name: "description", content: "Se Source Companies med Niklas Gustavsson från Mindwile." },
      { property: "og:title", content: "Source Companies — Mindwile" },
      { property: "og:description", content: "Se Source Companies med Niklas Gustavsson från Mindwile." },
      { property: "og:type", content: "video.other" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
      { name: "twitter:image", content: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/source-companies" }],
  }),
  component: SourceCompaniesPage,
});

function SourceCompaniesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader theme="dark" />
      <section aria-label="Source Companies" className="!mt-0 bg-ink">
        <div className="mx-auto w-full max-w-6xl">
          <iframe
            className="block aspect-video w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title="Source Companies — Niklas Gustavsson"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>
      <section aria-label="Om videon" className="mx-auto min-h-40 max-w-3xl px-6 py-12 md:py-16">
        {pageText && <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">{pageText}</p>}
      </section>
    </div>
  );
}