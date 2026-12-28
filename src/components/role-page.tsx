import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ClaybackProof } from "@/components/clayback-proof";
import { roles, roleOrder, type RoleKey, type RoleLang } from "@/data/roles";

const ui = {
  sv: {
    nav: "Lösningar",
    recognise: "Känner du igen dig?",
    how: "Så hjälper vi dig",
    split: "Vem gör vad",
    we: "Det här gör vi",
    you: "Det här gör du",
    models: "Så kan vi arbeta tillsammans",
    faq: "Vanliga frågor",
    ctaTitle: "Vill du se hur det skulle fungera för dig?",
    ctaText: "Vi går igenom er marknad, era signaler och var nya affärer kan komma ifrån.",
    book: "Boka ett samtal",
    sample: "Få 10 bolag med köpsignaler",
    bookTo: "/boka",
    sampleTo: "/sample",
    others: "Andra roller vi hjälper",
  },
  en: {
    nav: "Solutions",
    recognise: "Sound familiar?",
    how: "How we help you",
    split: "Who does what",
    we: "What we do",
    you: "What you do",
    models: "How we can work together",
    faq: "Frequently asked questions",
    ctaTitle: "Want to see how it would work for you?",
    ctaText: "We go through your market, your signals and where new business could come from.",
    book: "Book a call",
    sample: "Get 10 companies with buying signals",
    bookTo: "/en/contact",
    sampleTo: "/en/sample",
    others: "Other roles we help",
  },
} as const;

export function roleHead(lang: RoleLang, key: RoleKey) {
  const r = roles[lang][key];
  const url = `https://mindwile.com${r.path}`;
  return {
    meta: [
      { title: r.metaTitle },
      { name: "description", content: r.metaDescription },
      { property: "og:title", content: r.metaTitle },
      { property: "og:description", content: r.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: r.metaTitle },
      { name: "twitter:description", content: r.metaDescription },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: lang,
          mainEntity: r.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  };
}

export function RolePage({ lang, role }: { lang: RoleLang; role: RoleKey }) {
  const r = roles[lang][role];
  const t = ui[lang];
  const others = roleOrder.filter((k) => k !== role).map((k) => roles[lang][k]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader theme="dark" active={t.nav} lang={lang} />

      <section className="!mt-0 bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-20 md:pt-20">
          <div className="opacity-80 [&_.eyebrow]:!text-ink-foreground [&_.eyebrow]:before:!bg-ink-foreground"><Eyebrow>{r.eyebrow}</Eyebrow></div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] md:text-6xl">{r.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/80">{r.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={t.bookTo} className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:bg-card/90">
              {t.book} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link to={t.sampleTo} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-ink-foreground transition hover:bg-white/10">
              {t.sample}
            </Link>
          </div>
        </div>
      </section>

      <section className="!mt-0 bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
          <Eyebrow>{t.recognise}</Eyebrow>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {r.pains.map((p) => (
              <li key={p} className="flex gap-3 rounded-xl bg-background p-5 text-base leading-relaxed">
                <span aria-hidden className="text-ember">—</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="!mt-0 mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Eyebrow>{t.how}</Eyebrow>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {r.helpItems.map((h, i) => (
            <div key={h.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="font-serif text-2xl italic text-ember">0{i + 1}</div>
              <h2 className="mt-3 text-xl">{h.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="!mt-0 border-y border-border bg-background">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <Eyebrow>{t.split}</Eyebrow>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {[
              { title: t.we, items: r.weDo },
              { title: t.you, items: r.youDo },
            ].map((col) => (
              <div key={col.title} className="rounded-2xl border border-border p-7">
                <h2 className="text-2xl !font-normal">{col.title}</h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed">
                  {col.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="!mt-0 mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Eyebrow>{t.models}</Eyebrow>
        <div className={"mt-8 grid gap-6 " + (r.models.length > 1 ? "md:grid-cols-2" : "")}>
          {r.models.map((m) => (
            <article key={m.name} className="flex flex-col rounded-sm border border-border p-7">
              <span className="self-start rounded-sm border border-primary px-3 py-1.5 font-mono text-xs text-primary">{m.name}</span>
              <p className="mt-5 max-w-xl leading-relaxed">{m.text}</p>
              <div className="mt-6">
                <Button asChild size="lg" className="h-auto min-h-12 justify-between whitespace-normal rounded-sm px-5 py-3 text-left">
                  <Link to={m.to}>{m.cta}<ArrowRight aria-hidden /></Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClaybackProof lang={lang} />

      <section className="!mt-0 mx-auto max-w-3xl px-6 py-16 md:py-20">
        <Eyebrow>{t.faq}</Eyebrow>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {r.faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                {f.q}
                <span aria-hidden className="text-muted-foreground transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="!mt-0 mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink p-9 text-white">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug">{t.ctaTitle}</h2>
            <p className="mt-3 text-sm text-white/70">{t.ctaText}</p>
          </div>
          <Link to={t.bookTo} className="rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-white/90">
            {t.book} →
          </Link>
        </div>
      </section>

      <section className="!mt-0 mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-xl">{t.others}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link key={o.path} to={o.path} className="group rounded-2xl border border-border p-5 transition hover:border-ember/50">
              <div className="font-medium">{o.name}</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.situation}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-ember transition-all group-hover:gap-2">→</span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
