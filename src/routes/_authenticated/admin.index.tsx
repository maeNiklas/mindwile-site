import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { supabase } from "@/integrations/supabase/client";
import { checkIsAdmin, listAllPosts, deletePost } from "@/lib/posts.functions";
import { Button } from '@/components/ui/button';

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "Admin — Nyheter | mindwile" },
      { name: 'description', content: 'Hantera nyheter, kurser och inställningar för Mindwile.' },
      { property: 'og:title', content: 'Admin — Nyheter | Mindwile' },
      { property: 'og:description', content: 'Administration av Mindwiles innehåll och inställningar.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminIndex,
});

function AdminIndex() {
  const navigate = useNavigate();
  const router = useRouter();
  const queryClient = useQueryClient();
  const checkAdmin = useServerFn(checkIsAdmin);
  const listAll = useServerFn(listAllPosts);
  const removePost = useServerFn(deletePost);

  const adminQ = useQuery({ queryKey: ["is-admin"], queryFn: () => checkAdmin() });
  const postsQ = useQuery({
    queryKey: ["admin-posts"],
    queryFn: () => listAll(),
    enabled: !!adminQ.data?.isAdmin,
  });

  const del = useMutation({
    mutationFn: (id: string) => removePost({ data: { id } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-posts"] }),
  });

  const [confirmId, setConfirmId] = useState<string | null>(null);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (adminQ.isLoading) {
    return <Shell><p className="text-muted-foreground">Laddar…</p></Shell>;
  }

  if (adminQ.error || !adminQ.data?.isAdmin) {
    return (
      <Shell>
        <h1 className="text-3xl">Ingen admin-behörighet</h1>
        <p className="mt-3 text-muted-foreground">
          Ditt konto saknar admin-rollen. Kontakta en befintlig admin så kan de ge dig behörighet.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">Ditt user-id: <code>{adminQ.data?.userId ?? "okänt"}</code></p>
        <button onClick={signOut} className="mt-6 rounded-full border border-border px-5 py-2 text-sm hover:bg-muted">Logga ut</button>
      </Shell>
    );
  }

  const posts = postsQ.data?.posts ?? [];

  return (
    <Shell>
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <Eyebrow>Admin</Eyebrow>
          <h1 className="mt-4 text-4xl md:text-5xl">Nyheter</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => router.invalidate()} className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Uppdatera</button>
          <button onClick={signOut} className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Logga ut</button>
          <Link to="/admin/replays" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Replay-prenumeranter</Link>
          <Link to="/admin/besokare" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Besökare</Link>
          <Link to="/admin/formular" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Formulärsvar</Link>
          <Link to="/admin/banner" className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted">Banner</Link>
          <Button asChild variant="outline"><Link to="/admin/clay-cources">Clay-Cources</Link></Button>
          <Button asChild variant="outline"><Link to="/admin/lankar">Personliga länkar</Link></Button>
          <Button asChild variant="outline"><Link to="/admin/sidor">Personliga sidor</Link></Button>
          <Button asChild variant="outline"><Link to="/admin/filer">Filer</Link></Button>
          <Link to="/admin/ny" className="rounded-full bg-ember text-white px-5 py-2 text-sm font-medium hover:brightness-95">+ Lägg till nytt</Link>
        </div>
      </div>

      {postsQ.isLoading ? (
        <p className="mt-8 text-muted-foreground">Laddar inlägg…</p>
      ) : posts.length === 0 ? (
        <p className="mt-8 text-muted-foreground">Inga inlägg än. Skapa det första.</p>
      ) : (
        <ul className="mt-10 divide-y divide-border rounded-2xl border border-border overflow-hidden bg-card">
          {posts.map((p) => (
            <li key={p.id} className="flex items-center gap-6 p-5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mono text-[11px] tracking-[0.14em] uppercase">
                  <span className="text-ember">{p.tag}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{p.date}</span>
                  {!p.published && <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] text-foreground">Utkast</span>}
                </div>
                <div className="mt-1 text-lg truncate">{p.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground truncate">/nyheter/{p.slug}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to="/admin/$id"
                  params={{ id: p.id! }}
                  className="rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
                >
                  Redigera
                </Link>
                {confirmId === p.id ? (
                  <>
                    <button
                      onClick={() => { del.mutate(p.id!); setConfirmId(null); }}
                      className="rounded-full bg-red-600 text-white px-4 py-2 text-sm hover:brightness-95"
                    >
                      Bekräfta
                    </button>
                    <button onClick={() => setConfirmId(null)} className="text-sm text-muted-foreground hover:text-foreground">Avbryt</button>
                  </>
                ) : (
                  <button
                    onClick={() => setConfirmId(p.id!)}
                    className="rounded-full border border-border px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Ta bort
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader admin />
      <section className="mx-auto max-w-5xl px-6 py-16">{children}</section>
      <SiteFooter />
    </div>
  );
}
