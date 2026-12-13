import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { listPublishedPosts } from "@/lib/posts.functions";
import { resolvePostImage, enPost } from "@/data/posts";

const publicPostsQO = queryOptions({
  queryKey: ["public-posts"],
  queryFn: () => listPublishedPosts(),
});

export const Route = createFileRoute("/en/news/")({
  head: () => ({
    meta: [
      { title: "News from mindwile" },
      { name: "description", content: "Updates on what we're building, learning, and seeing in the market." },
      { property: "og:title", content: "News from mindwile" },
      { property: "og:description", content: "Updates from the team." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publicPostsQO),
  component: NewsPage,
  errorComponent: () => (
    <Shell><p className="text-red-600">Could not load news.</p></Shell>
  ),
  notFoundComponent: () => (
    <Shell><p>No news found.</p></Shell>
  ),
});

function NewsPage() {
  const { data } = useSuspenseQuery(publicPostsQO);
  const posts = data.posts.map(enPost);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader lang="en" />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-12">
        <Eyebrow>News</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
          News from <span className="italic-accent">mindwile</span>.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Updates on what we're building, learning, and seeing in the market.
        </p>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-24 grid gap-8 md:grid-cols-3">
        {posts.length === 0 && <p className="text-muted-foreground">No posts published yet.</p>}
        {posts.map((p) => (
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
              <h2 className="mt-3 text-2xl font-serif group-hover:text-ember transition">{p.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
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
      </div></section>

      <SiteFooter lang="en" />
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader lang="en" />
      <section className="mx-auto max-w-6xl px-6 py-24">{children}</section>
      <SiteFooter lang="en" />
    </div>
  );
}
