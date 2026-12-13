import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Logga in — mindwile" },
      { name: 'description', content: 'Logga in till Mindwiles administration.' },
      { property: 'og:title', content: 'Logga in | Mindwile' },
      { property: 'og:description', content: 'Inloggning till Mindwiles administration.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/admin", replace: true });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        setInfo("Konto skapat. Kolla mejlen för att bekräfta, be sedan en admin att ge dig admin-rollen.");
      }
    } catch (err: any) {
      setError(err.message ?? "Något gick fel");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-md px-6 py-24">
        <Eyebrow>{mode === "signin" ? "Logga in" : "Skapa konto"}</Eyebrow>
        <h1 className="mt-4 text-4xl">
          {mode === "signin" ? "Välkommen tillbaka." : "Skapa konto."}
        </h1>
        <p className="mt-3 text-muted-foreground">
          Admin-området för att hantera nyheter.
        </p>

        <form data-hs-do-not-collect="true" onSubmit={onSubmit} className="mt-8 space-y-3">
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="E-post"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ember/40"
          />
          <input
            type="password"
            required
            minLength={6}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            placeholder="Lösenord"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ember/40"
          />
          {error && <div className="text-sm text-red-600">{error}</div>}
          {info && <div className="text-sm text-emerald-700">{info}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-ink text-ink-foreground py-3 text-sm font-medium hover:bg-ink/90 transition disabled:opacity-60"
          >
            {loading ? "Skickar…" : mode === "signin" ? "Logga in" : "Skapa konto"}
          </button>
        </form>

        <div className="mt-6 text-sm text-muted-foreground">
          {mode === "signin" ? (
            <>Har du inget konto?{" "}
              <button className="text-ember hover:underline" onClick={() => { setMode("signup"); setError(null); }}>
                Skapa ett
              </button>
            </>
          ) : (
            <>Har du redan konto?{" "}
              <button className="text-ember hover:underline" onClick={() => { setMode("signin"); setError(null); }}>
                Logga in
              </button>
            </>
          )}
          <div className="mt-3">
            <Link to="/" className="hover:underline">← Till startsidan</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
