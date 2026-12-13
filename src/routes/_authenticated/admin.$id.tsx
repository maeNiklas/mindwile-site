import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { PostEditor } from "@/components/post-editor";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { getPostById } from "@/lib/posts.functions";

export const Route = createFileRoute("/_authenticated/admin/$id")({
  head: () => ({
    meta: [
      { title: "Redigera inlägg — Admin | mindwile" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EditPostPage,
});

function EditPostPage() {
  const { id } = Route.useParams();
  const fetchPost = useServerFn(getPostById);
  const q = useQuery({
    queryKey: ["admin-post", id],
    queryFn: () => fetchPost({ data: { id } }),
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader admin />
      <section className="mx-auto max-w-3xl px-6 py-16">
        <Eyebrow>Admin</Eyebrow>
        <h1 className="mt-4 text-4xl">Redigera inlägg</h1>
        {q.isLoading && <p className="mt-8 text-muted-foreground">Laddar…</p>}
        {q.error && <p className="mt-8 text-red-600">Kunde inte ladda inlägget.</p>}
        {q.data && !q.data.post && <p className="mt-8 text-muted-foreground">Inlägget finns inte.</p>}
        {q.data?.post && <PostEditor className="mt-10" post={q.data.post} />}
      </section>
      <SiteFooter />
    </div>
  );
}
