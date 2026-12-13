import { createFileRoute } from "@tanstack/react-router";
import { PostEditor } from "@/components/post-editor";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/_authenticated/admin/ny")({
  head: () => ({
    meta: [
      { title: "Nytt inlägg — Admin | mindwile" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NewPostPage,
});

function NewPostPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader admin />
      <section className="mx-auto max-w-3xl px-6 py-16">
        <Eyebrow>Admin</Eyebrow>
        <h1 className="mt-4 text-4xl">Nytt inlägg</h1>
        <PostEditor className="mt-10" />
      </section>
      <SiteFooter />
    </div>
  );
}
