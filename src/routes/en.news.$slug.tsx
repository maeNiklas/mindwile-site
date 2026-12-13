import { ExternalLink } from "lucide-react";
import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { PostBody } from "@/components/post-body";
import { getPublishedPost, listPublishedPosts } from "@/lib/posts.functions";
import { resolvePostImage, enPost } from "@/data/posts";

const postQO = (slug: string) =>
  queryOptions({
    queryKey: ["public-post", slug],
    queryFn: async () => {
      const res = await getPublishedPost({ data: { slug } });
      if (!res.post) throw notFound();
      return res;
    },
  });

const publicPostsQO = queryOptions({
  queryKey: ["public-posts"],
  queryFn: () => listPublishedPosts(),
});

export const Route = createFileRoute("/en/news/$slug")({
  loader: ({ params, context }) => context.queryClient.ensureQueryData(postQO(params.slug)),
  head: ({ loaderData }) => {
    if (!loaderData?.post) {
      return { meta: [{ title: "Article not found — mindwile" }, { name: "robots", content: "noindex" }] };
    }
    const p = enPost(loaderData.post);
    return {
      meta: [
        { title: `${p.title} — mindwile` },
        { name: "description", content: p.excerpt },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        ...(p.image ? [{ property: "og:image", content: p.image }] : []),
        { property: "og:type", content: "article" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.excerpt,
            ...(p.image ? { image: p.image } : {}),
            publisher: { "@type": "Organization", name: "Mindwile", url: "https://mindwile.com/" },
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader lang="en" />
        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h1 className="text-4xl">Something went wrong.</h1>
          <button
            className="mt-6 rounded-full bg-ember text-white px-5 py-2.5 text-sm font-medium"
            onClick={() => { reset(); router.invalidate(); }}
          >
            Try again
          </button>
        </section>
        <SiteFooter lang="en" />
      </div>
    );
  },
});

function PostPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(postQO(slug));
  const allQ = useSuspenseQuery(publicPostsQO);
  const post = enPost(data.post!);
  const others = allQ.data.posts.filter((p) => p.slug !== post.slug).slice(0, 2).map(enPost);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader lang="en" />

      <article className="mx-auto max-w-3xl px-6 pt-16 pb-16">
        <Link to="/en/news" className="mono text-[11px] tracking-[0.14em] uppercase text-ember hover:underline">
          ← All news
        </Link>
        <div className="mt-6 flex items-center gap-3 mono text-[11px] tracking-[0.14em] uppercase">
          <span className="text-ember">{post.tag}</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{post.date}</span>
        </div>
        <h1 className="mt-4 text-4xl md:text-6xl leading-[1.05]">{post.title}</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{post.excerpt}</p>

        {post.image && (
<img
          src={resolvePostImage(post.image)}
          alt=""
          width={1200}
          height={800}
          className="mt-10 w-full rounded-2xl border border-border"
        />
)}

        <PostBody paragraphs={post.body} />
        {post.externalUrl && (
          <a
            href={post.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            Read more on {new URL(post.externalUrl).hostname.replace(/^www\./, "")}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </article>

      {others.length > 0 && (
        <section className="">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Eyebrow>Keep reading</Eyebrow>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to="/en/news/$slug"
                  params={{ slug: p.slug }}
                  className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-ember/50 transition"
                >
                  {p.image ? (
<img src={resolvePostImage(p.image)} alt="" loading="lazy" width={1200} height={800} className="w-full h-40 object-cover" />
) : (
<div aria-hidden className="w-full h-40 bg-ink" />
)}
                  <div className="p-6">
                    <div className="mono text-[11px] tracking-[0.14em] uppercase text-ember">{p.tag}</div>
                    <h3 className="mt-3 text-xl group-hover:text-ember transition">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter lang="en" />
    </div>
  );
}

function PostNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader lang="en" />
      <section className="bg-white"><div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Eyebrow><span className="mx-auto">404</span></Eyebrow>
        <h1 className="mt-6 text-5xl">This article doesn't exist.</h1>
        <p className="mt-4 text-muted-foreground">It may have been moved or removed.</p>
        <Link to="/en/news" className="mt-8 inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium">
          See all news
        </Link>
      </div></section>
      <SiteFooter lang="en" />
    </div>
  );
}
