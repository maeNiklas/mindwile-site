import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Webinar 13 okt: Därför är det svårare att få svar på outreach | Mindwile";
const DESC =
  "Tisdag 13 oktober kl. 09.00. Lär dig hitta bolag där något har hänt, välja rätt person och skriva meddelanden som får svar. Kostnadsfritt webinar för B2B-sälj.";

export const Route = createFileRoute("/webinar-outreach")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/webinar-outreach" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/webinar-outreach" }],
  }),
  component: WebinarPage,
});

const POINTS = [
  "Varför fler utskick inte automatiskt ger fler affärsdialoger",
  "Hur du hittar bolag där något faktiskt har hänt",
  "Hur du avgör vem som är relevant att kontakta och varför",
  "Hur du skriver ett meddelande som utgår från mottagarens situation",
  "Hur du följer upp och förbättrar det som fungerar",
];

function scrollToForm() {
  document.getElementById("anmalan")?.scrollIntoView({ behavior: "smooth" });
}

function WebinarPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="mx-auto max-w-4xl px-6 pt-20 !mt-0">
        <Eyebrow>Webinar · Tisdag 13 oktober kl. 09.00</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-6xl leading-[1.08]">
          Jag har märkt att det blivit <span className="italic-accent">svårare att få svar</span> på outreach
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground max-w-2xl">
          Det är inte så konstigt. Fler företag kan hitta samma personer, skriva
          personliga mejl med AI och skicka dem i stor skala. För mottagaren blir
          ännu ett "personligt" mejl lätt bara ännu ett mejl.
        </p>
        <p className="mt-4 text-lg font-semibold">Så vad krävs för att outreach ska ge resultat nu?</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button onClick={scrollToForm} className="rounded-full bg-ember px-6 py-3 text-sm font-medium text-white hover:brightness-95 transition">
            Anmäl dig kostnadsfritt
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20 md:pb-28">
        <Eyebrow>Det här går vi igenom</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Vad som har förändrats — och hur du anpassar ditt arbetssätt.</h2>
        <ol className="mt-10 space-y-4">
          {POINTS.map((p, i) => (
            <li key={p} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
              <span className="font-serif italic text-2xl text-ember">0{i + 1}</span>
              <span className="text-lg leading-snug pt-1">{p}</span>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-3xl border-l-4 border-ember bg-ember-soft/60 p-8 md:p-10">
          <div className="mono text-[11px] tracking-[0.18em] uppercase text-ember">Målet</div>
          <p className="mt-3 font-serif text-2xl md:text-3xl leading-snug">
            Du går därifrån med verktyg som ger dig och dina säljare{" "}
            <span className="italic-accent">bättre svar på er outreach</span>.
          </p>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-6 py-16 grid gap-6 md:grid-cols-3">
          {[
            ["När", "Tisdag 13 oktober, 09.00"],
            ["Format", "Live-webinar online"],
            ["För vem", "Du som jobbar med försäljning eller tillväxt i ett B2B-bolag"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="mono text-[11px] tracking-[0.18em] uppercase text-ember">{k}</div>
              <div className="mt-2 text-lg">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="anmalan" className="mx-auto max-w-3xl px-6 scroll-mt-40">
        <Eyebrow>Anmälan</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Säkra din plats</h2>
        <p className="mt-4 text-muted-foreground">
          Jobbar du med försäljning eller tillväxt i ett B2B-bolag? Anmäl dig nedan.
        </p>
        <div className="mt-8 rounded-2xl border border-border bg-card p-2 overflow-hidden">
          <iframe
            title="Anmälan till webinar"
            width="100%"
            height="480"
            frameBorder="0"
            src="https://app.livestorm.co/p/fa733542-bed6-42ef-b340-2cff38603aab/form"
          />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
