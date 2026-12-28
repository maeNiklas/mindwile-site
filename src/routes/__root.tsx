
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { SITE_URL, isPrivatePath, languageAlternates, normalizePath, pageLanguage } from "@/lib/seo";

import { CookieConsent } from "@/components/cookie-consent";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { startVisitorTracking, trackPageview } from "../lib/visitor-tracking";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "business-profile-verification", content: "JJWx_MV4L2v9KJ3NnqCpnzA1D3PUbcEsX-q4t9yaZg0" },
      { title: "Mindwile — Säljsystem för nya affärer, byggt i Clay" },
      {
        name: "description",
        content:
          "Vi bygger och driver säljsystem i Clay för B2B-bolag: rätt företag, köpsignaler och förberedda kontakter. Sveriges första Clay Agency.",
      },
      { property: "og:title", content: "Mindwile — Säljsystem för nya affärer, byggt i Clay" },
      {
        property: "og:description",
        content: "Vi bygger och driver säljsystem i Clay för B2B-bolag: rätt företag, köpsignaler och förberedda kontakter. Sveriges första Clay Agency.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Mindwile — Säljsystem för nya affärer, byggt i Clay" },
      { name: "twitter:description", content: "Vi bygger och driver säljsystem i Clay för B2B-bolag: rätt företag, köpsignaler och förberedda kontakter. Sveriges första Clay Agency." },
      { property: "og:image", content: "https://mindwile.com/__l5e/assets-v1/4dfa533f-9cfe-4b2d-9ca8-09703111e786/og-mindwile-start2.png" },
      { name: "twitter:image", content: "https://mindwile.com/__l5e/assets-v1/4dfa533f-9cfe-4b2d-9ca8-09703111e786/og-mindwile-start2.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png?v=2" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Zensli visitor tracking. Not loaded on admin and login pages.
const ZENSLI_TRACKING = `if(!/^\\/(admin|auth)(\\/|$)/.test(location.pathname)){!function(){var e="_zensliInjected",n="https://zensli.com/imq.js",t=document;if(!window[e]){for(var d=t.getElementsByTagName("script"),i=0;i<d.length;i++){var r=d[i].getAttribute("src")||"";if(r===n||0===r.indexOf(n+"?")||0===r.indexOf(n+"#"))return void(window[e]=!0)}window[e]=!0;var o=t.createElement("script");o.async=!0,o.src=n,o.setAttribute("z-id","fc14fae6-27c6-4d78-9e61-45455a85306c"),o.onerror=function(){window[e]=!1,o.parentNode&&o.parentNode.removeChild(o)};var c=t.head||t.body||t.documentElement;c?c.appendChild(o):window[e]=!1}}();}`;

type HeadLink = { rel?: string; hrefLang?: string } | undefined;

/** Canonical and language links for every public page, unless the page sets its own. */
function SeoLinks({ pathname }: { pathname: string }) {
  const matches = useRouterState({ select: (s) => s.matches });
  if (isPrivatePath(pathname)) return null;
  const links = matches.flatMap((m) => ((m as { links?: HeadLink[] }).links ?? []) as HeadLink[]);
  const hasCanonical = links.some((l) => l?.rel === "canonical");
  const hasAlternates = links.some((l) => l?.rel === "alternate" && l.hrefLang);
  const path = normalizePath(pathname);
  const alt = languageAlternates(path);
  const url = (p: string) => SITE_URL + (p === "/" ? "/" : p);
  return (
    <>
      {!hasCanonical && <link rel="canonical" href={url(path)} />}
      {alt && !hasAlternates && (
        <>
          <link rel="alternate" hrefLang="sv" href={url(alt.sv)} />
          <link rel="alternate" hrefLang="en" href={url(alt.en)} />
          <link rel="alternate" hrefLang="x-default" href={url(alt.sv)} />
        </>
      )}
    </>
  );
}

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <html lang={pageLanguage(pathname)}>
      <head>
        <HeadContent />
        <SeoLinks pathname={pathname} />
        <script dangerouslySetInnerHTML={{ __html: ZENSLI_TRACKING }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}




function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    startVisitorTracking();
    trackPageview(window.location.pathname + window.location.search);
    let last = window.location.pathname + window.location.search;
    const unsub = router.subscribe("onResolved", () => {
      const next = window.location.pathname + window.location.search;
      if (next !== last) {
        last = next;
        trackPageview(next);
      }
    });
    return unsub;
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <CookieConsent />
    </QueryClientProvider>
  );
}
