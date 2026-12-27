import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, SignalWave, ClayWordmark } from "@/components/site";
import { useQuery } from "@tanstack/react-query";
import { listPublishedPosts } from "@/lib/posts.functions";
import { resolvePostImage } from "@/data/posts";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { clayImplementation } from "@/data/clay-implementation";
import { HomePlaydesc } from "@/components/home-playdesc";
import { ManualVsClay } from "@/components/manual-vs-clay";
import { HomeGtmEngineers } from "@/components/home-gtm-engineers";
import { ClaybackProof } from "@/components/clayback-proof";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mindwile — Ditt operativsystem för att skapa nya affärer" },
      { name: "description", content: "Mindwile hjälper dig som ansvarar för nya affärer utan att ha försäljning som huvuduppgift. Skapa ett återkommande nykundsarbete med Clay." },
      { property: "og:title", content: "Mindwile — Ditt operativsystem för att skapa nya affärer" },
      { property: "og:description", content: "Ett operativsystem för nya affärer när försäljning är en del av din roll — inte hela din roll. Research, signaler och tydliga nästa steg med Clay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://mindwile.com/" },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mindwile",
          url: "https://mindwile.com/",
          publisher: {
            "@type": "Organization",
            name: "Mindwile",
            url: "https://mindwile.com/",
            logo: "https://mindwile.com/favicon.png",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const postsQ = useQuery({
    queryKey: ["public-posts"],
    queryFn: () => listPublishedPosts(),
  });
  const posts = postsQ.data?.posts ?? [];
  return (

    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="Start" overlay />

      {/* Hero */}
      <section className="bg-ink text-ink-foreground relative overflow-hidden min-h-[60svh] flex items-center">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
        <div aria-hidden className="absolute inset-0 opacity-40" style={{ background: "linear-gradient(125deg, transparent 58%, oklch(1 0 0 / 0.5) 58.1%, transparent 58.3%, transparent 63%, oklch(1 0 0 / 0.35) 63.1%, transparent 63.3%)" }} />
        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16 w-full">
          <div className="mono text-[11px] tracking-[0.2em] uppercase text-ink-foreground/80">
            För dig som säljer — men inte har sälj som huvuduppgift
          </div>
          <h1 className="mt-8 text-3xl sm:text-4xl md:text-6xl leading-[1.02] max-w-5xl !font-normal tracking-tight">
            Ditt <em className="font-serif italic">operativsystem</em> för att skapa nya affärer
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-foreground/85">
            Du ska skapa nya affärer — samtidigt som du leder, levererar eller
            utvecklar verksamheten. Vi hjälper dig att få ett återkommande
            nykundsarbete med rätt företag, relevanta ingångar och tydliga nästa
            steg. Så att du kan ta kunddialogerna utan att göra allt förarbete själv.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/sample" className="inline-flex items-center gap-2 rounded-full bg-card text-foreground px-6 py-3 text-sm font-medium hover:bg-card/90 transition">
              <span aria-hidden="true" className="relative inline-flex h-4 w-4 items-center justify-center"><span className="absolute inline-flex h-full w-full rounded-full bg-signal/60 animate-ping" /><span className="absolute inline-flex h-3 w-3 rounded-full border border-signal/50" /><span className="relative inline-flex h-2 w-2 rounded-full bg-signal" /></span> Få 10 bolag med köpsignaler
            </Link>
            <span className="inline-flex items-center gap-2 self-center rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-ink-foreground/85">
              Sveriges första <span className="inline-flex rounded-md bg-white px-1.5 py-0.5"><ClayWordmark className="h-4 w-auto" /></span> Agency
            </span>
          </div>
          <div className="hidden md:block absolute right-6 bottom-8 text-xs text-ink-foreground/80">
            Byggt i er miljö. Ägt av er.
          </div>
        </div>
      </section>


      <ClaybackProof lang="sv" />

      {/* Skiftet */}
      <section className="!mt-0 bg-secondary text-foreground"><div className="mx-auto max-w-6xl px-6 py-12 md:py-14">

        <Eyebrow>När sälj är en del av din roll</Eyebrow>
        <h2 className="mt-5 max-w-4xl text-4xl font-normal leading-tight md:text-5xl">
          Nya affärer behöver bli av — även när annat är din huvuduppgift.
        </h2>
        <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">
          Som VD, chef, specialist eller kundansvarig förväntas du också bidra
          till nya affärer. Vi avlastar research, kontaktförberedelser och
          uppföljningsstruktur — så att säljarbetet får kontinuitet vid sidan av
          ditt övriga ansvar. Du använder din erfarenhet där den gör mest nytta:
          i kunddialogen.
        </p>

        <div className="mt-9 grid gap-8 md:grid-cols-2 md:gap-0">
          <div className="border-t border-border py-6 md:pr-10">
            <div className="mono text-[11px] text-muted-foreground">NÄR ALLT HÄNGER PÅ ER</div>
            <h3 className="mt-3 text-2xl font-normal">Försäljningen får vänta tills det finns tid.</h3>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {[
                "Ledning, kunder och leveranser tränger undan nykundsarbetet",
                "Ni letar företag och förbereder varje kontakt själva",
                "Kontakter och uppföljningar finns utspridda",
                "Det är oklart var nästa affär kan komma ifrån",
              ].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-muted-foreground">—</span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-background p-6 text-foreground md:p-8">
            <div className="mono text-[11px] tracking-[0.18em] text-ember">MED ETT ÅTERKOMMANDE ARBETSSÄTT</div>
            <h3 className="mt-3 text-2xl font-normal">Mer tid för kunddialoger. Bättre framförhållning.</h3>
            <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              {[
                "Relevanta företag, kontaktpersoner och ingångar förbereds",
                "Tydliga prioriteringar för vem ni ska kontakta och varför",
                "Uppföljningar och nästa steg hålls ihop",
                "Samlad överblick över bearbetning och kommande dialoger",
              ].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-ember">→</span>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div></section>

      <section aria-labelledby="gtm-options-heading" className="!mt-0 border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Managed Services · Built 4 you</Eyebrow>
              <h2 id="gtm-options-heading" className="mt-3 font-serif text-3xl !font-normal md:text-4xl">Två sätt att arbeta med oss.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">Välj det arbetssätt som passar er: vi bygger och sköter, eller vi bygger och lämnar över. Vill ni hellre ha kompetensen i ert eget team kan ni <Link to="/gtm-engineers" className="underline underline-offset-4 hover:text-foreground">hyra en GTM Engineer</Link>.</p>
            </div>
            <ClayWordmark className="!h-8 w-auto" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article aria-labelledby="clay-puff-heading" className="relative flex min-w-0 flex-col rounded-sm border border-border bg-background p-6 md:p-8">
              <span className="absolute right-6 top-0 -translate-y-1/2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground md:right-8">För er som vill bli avlastade</span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-sm border border-primary px-3 py-1.5 font-mono text-xs text-primary">Managed Services</span>
              </div>
              <h3 id="clay-puff-heading" className="mt-6 font-serif text-3xl !font-normal">Vi bygger och sköter ert system.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Vi bygger ert säljsystem och sköter det så länge ni vill. Ni äger det och får resultatet — utan att behöva stå för det dagliga arbetet.</p>
              <dl className="my-6 divide-y divide-border border-y border-border text-sm">
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Vår roll</dt><dd>Vi hittar rätt bolag, bevakar köpsignaler, förbereder kontakterna och håller ert CRM uppdaterat.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Er roll</dt><dd>Ni sätter mål och prioriteringar med oss och tar kunddialogerna som systemet förbereder.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Resultatet</dt><dd>Ett eget säljsystem som arbetar åt er. Vi sköter den så länge ni vill. Första skarpa flödena på under {clayImplementation.firstLiveFlowsWeeksLessThan} veckor.</dd></div>
              </dl>
              <div className="mt-auto">
                <Button asChild size="lg" className="h-auto min-h-12 w-full justify-between whitespace-normal rounded-sm px-5 py-3 text-left md:min-h-16 lg:min-h-12">
                  <Link to="/clay">Läs mer om Managed Services<ArrowRight aria-hidden /></Link>
                </Button>
              </div>
            </article>
            <article aria-labelledby="built-for-you-heading" className="relative flex min-w-0 flex-col rounded-sm border border-border bg-background p-6 md:p-8">
              <span className="absolute right-6 top-0 -translate-y-1/2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground md:right-8">För er som vill ta över själva</span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-sm border border-primary px-3 py-1.5 font-mono text-xs text-primary">Built 4 you</span>
              </div>
              <h3 id="built-for-you-heading" className="mt-6 font-serif text-3xl !font-normal">Vi bygger. Ni tar över.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Vi konfigurerar och bygger upp allt åt er och lämnar sedan över. Ni kan välja att få hela lösningen installerad i er egen miljö — och vidareutveckla den själva.</p>
              <dl className="my-6 divide-y divide-border border-y border-border text-sm">
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Vår roll</dt><dd>Vi bygger lösningen och kopplar ihop Clay, ert CRM, Claude, OpenAI och andra verktyg.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Er roll</dt><dd>Ni väljer miljö och prioriteringar. Efter överlämningen driver och vidareutvecklar ni lösningen själva.</dd></div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4"><dt className="text-muted-foreground">Resultatet</dt><dd>Ett färdigt säljsystem med alla kopplingar på plats, som ni kan ta över och bygga vidare på i er egen miljö.</dd></div>
              </dl>
              <div className="mt-auto">
                <Button asChild size="lg" className="h-auto min-h-12 w-full justify-between whitespace-normal rounded-sm px-5 py-3 text-left md:min-h-16 lg:min-h-12">
                  <Link to="/boka">Prata om Built 4 you<ArrowRight aria-hidden /></Link>
                </Button>
              </div>
            </article>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Över {clayImplementation.implementationsMoreThan} implementationer.</p>
        </div>
      </section>






      <ManualVsClay />

      {/* Clay verktyget */}
      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-2 items-start">
        <div>
          <Eyebrow>Verktyget</Eyebrow>
          <h2 className="mt-5 text-4xl">
            Vi bygger i <ClayWordmark className="ml-1 text-[0.95em]" />.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Clay är plattformen under systemet. Där hämtar och kompletterar vi data om bolag
            och personer, låter AI göra researchen och bevakar vad som händer i er marknad.
            Som Sveriges första Clay Agency bygger vi flöden som hittar rätt bolag, skriver
            relevanta budskap och fyller på er försäljning med kunder som är redo.
          </p>
          <Link to="/clay" className="mt-6 inline-flex items-center gap-2 text-ember font-medium hover:gap-3 transition-all">
            Så jobbar vi i Clay <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
          {[
            { c: "bg-emerald-500", t: "Lista alla bolag i er marknad" },
            { c: "bg-sky-500",     t: "Bevaka signaler" },
            { c: "bg-emerald-500", t: "Håll CRM uppdaterat" },
            { c: "bg-amber-500",   t: "Poängsätt och prioritera automatiskt" },
            { c: "bg-ember",       t: "Skicka vidare till säljare och CRM", active: true },
          ].map((r) => (
            <div key={r.t} className={
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm " +
              (r.active ? "bg-ember/10 text-foreground" : "bg-muted/60 text-muted-foreground")
            }>
              <span className={"w-2 h-2 rounded-full " + r.c} />
              {r.t}
            </div>
          ))}
        </div>
      </div></section>

      <HomePlaydesc lang="sv" />



      <HomeGtmEngineers />

      {/* Nyheter teaser */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <Eyebrow>Senaste från Mindwile</Eyebrow>
            <h2 className="mt-4 text-3xl md:text-4xl">Nyheter och insikter.</h2>
          </div>
          <Link to="/nyheter" className="text-ember font-medium hover:underline">Alla nyheter →</Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug} className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-ember/50 transition">
              <Link to="/nyheter/$slug" params={{ slug: p.slug }} aria-label={`Läs artikeln: ${p.title}`} className="block overflow-hidden">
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
                <h3 className="mt-3 text-xl md:text-2xl font-serif group-hover:text-ember transition">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.excerpt.length > 110 ? `${p.excerpt.slice(0, 110).trimEnd()}…` : p.excerpt}
                </p>
                <Link
                  to="/nyheter/$slug"
                  params={{ slug: p.slug }}
                  className="mt-5 inline-flex self-start text-sm font-medium text-ember underline underline-offset-4 hover:no-underline transition"
                >
                  Läs mer om {p.title} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
