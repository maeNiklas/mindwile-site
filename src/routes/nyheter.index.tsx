import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { listPublishedPosts } from "@/lib/posts.functions";
import { resolvePostImage } from "@/data/posts";

const publicPostsQO = queryOptions({
  queryKey: ["public-posts"],
  queryFn: () => listPublishedPosts(),
});

export const Route = createFileRoute("/nyheter/")({
  head: () => ({
    meta: [
      { title: "Nyheter från mindwile" },
      { name: "description", content: "Uppdateringar om vad vi bygger, lär oss och ser i marknaden." },
      { property: "og:title", content: "Nyheter från mindwile" },
      { property: "og:description", content: "Uppdateringar från teamet." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publicPostsQO),
  component: NyheterPage,
  errorComponent: () => (
    <Shell><p className="text-red-600">Kunde inte ladda nyheter.</p></Shell>
  ),
  notFoundComponent: () => (
    <Shell><p>Inga nyheter hittades.</p></Shell>
  ),
});

function NyheterPage() {
  const { data } = useSuspenseQuery(publicPostsQO);
  const posts = data.posts;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-12">
        <Eyebrow>Nyheter</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
          Nyheter från <span className="italic-accent">mindwile</span>.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Uppdateringar om vad vi bygger, lär oss och ser i marknaden.
        </p>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-24 grid gap-8 md:grid-cols-3">
        {posts.length === 0 && <p className="text-muted-foreground">Inga inlägg publicerade än.</p>}
        {posts.map((p) => (
          <article key={p.slug} className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-ember/50 transition">
            <Link to="/nyheter/$slug" params={{ slug: p.slug }} className="block overflow-hidden">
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
              <h2 className="mt-3 text-2xl font-serif group-hover:text-ember transition">{p.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
              <Link
                to="/nyheter/$slug"
                params={{ slug: p.slug }}
                className="mt-5 inline-flex self-start text-sm font-medium text-ember underline underline-offset-4 hover:no-underline transition"
              >
                Läs mer →
              </Link>
            </div>
          </article>
        ))}
      </div></section>

      <SiteFooter />
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-6 py-24">{children}</section>
      <SiteFooter />
    </div>
  );
}
