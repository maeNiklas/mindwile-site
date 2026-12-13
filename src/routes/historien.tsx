import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, SignalWave } from "@/components/site";

export const Route = createFileRoute("/historien")({
  head: () => ({
    meta: [
      { title: "Historien bakom mindwile — 2007 till idag" },
      {
        name: "description",
        content:
          "Från SaaS för Marketing Automation 2007 till Sveriges första Clay Agency. Tidslinjen om grundaren Niklas och bolaget bakom mindwile.",
      },
      { property: "og:title", content: "Historien bakom mindwile" },
      {
        property: "og:description",
        content:
          "Tidslinjen från 2007 till idag: SaaS, YH-utbildning, bok, exit till Nexer och Sveriges första Clay Agency.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistorienPage,
});

const milestones: { year: string; title: string; body: string }[] = [
  {
    year: "Idag",
    title: "Sveriges första Clay Agency",
    body:
      "Mindwile bygger tillväxtkapacitet för B2B-bolag: kartlagd marknad, signaldriven bearbetning byggd i Clay och drivet av metoden SHAPE™. Systemet är produkten, utfallet är beviset.",
  },
  {
    year: "2022",
    title: "Exit till Nexer",
    body:
      "Konsultverksamheten inom Marketing Automation och Customer Data Platforms såldes till Nexer. Efter integrationen blev nästa fråga tydlig: hur bygger man tillväxt som system, inte som projekt?",
  },
  {
    year: "2020",
    title: "Boken Ondemand Marknadsföring",
    body:
      "En bok om datadriven marknadsföring och Marketing Automation — hur data, innehåll och automation hänger ihop när köparen styr tempot.",
  },
  {
    year: "2017",
    title: "YH-utbildning till Marketing Automation-specialist",
    body:
      "Startade en yrkeshögskoleutbildning för att fylla ett tomrum i branschen: det saknades specialister som förstod både tekniken och affären bakom den.",
  },
  {
    year: "2013",
    title: "Konsult och rådgivare i stora implementationer",
    body:
      "Marketing Automation och Customer Data Platforms hos nordiska B2B- och B2C-bolag. Samma mönster återkom: tekniken var sällan problemet, avsaknaden av system var det.",
  },
  {
    year: "2007",
    title: "SaaS-lösning för Marketing Automation",
    body:
      "Vi utvecklade en egen SaaS-plattform för Marketing Automation — långt innan begreppet blev standard i Sverige. Där började övertygelsen om att data och signaler ska driva bearbetningen.",
  },
];

function HistorienPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Om mindwile" />

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <Eyebrow>Historien</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            Nästan tjugo år av <span className="italic-accent">samma fråga</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            Hur gör man tillväxt förutsägbar? Vägen hit går via en egen
            SaaS-plattform, hundratals implementationer, en utbildning, en bok
            och en exit. Här är tidslinjen — baklänges, från idag.
          </p>
        </div>
        <SignalWave className="w-full text-muted-foreground" />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <Eyebrow>Tidslinje</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-4xl">Från idag tillbaka till 2007.</h2>

          <ol className="mt-12 relative border-l border-border pl-8 space-y-12">
            {milestones.map((m) => (
              <li key={m.year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-ember ring-4 ring-white"
                />
                <div className="text-sm font-medium tracking-widest uppercase text-ember">
                  {m.year}
                </div>
                <h3 className="mt-2 text-2xl font-serif">{m.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>Om bolaget</Eyebrow>
          <h2 className="mt-5 text-3xl font-serif">Varför mindwile finns.</h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            Efter åren i plattformar, projekt och implementationer stod en sak
            klar: de flesta bolag saknar inte verktyg, de saknar ett system.
            Aktiviteter går alltid att lägga till. Ett system måste byggas en
            gång och sedan förbättras för alltid.
          </p>
          <p>
            Mindwile grundades för att bygga just det: tillväxtkapacitet.
            Marknaden kartläggs, signaler driver bearbetningen, och allt byggs
            transparent så att kunden äger systemet efteråt.
          </p>
          <p>
            Namnet mindwile är en lek med ord och anspelar på att göra
            annorlunda. Logotypen illustrerar signaler — för vi tror på
            signalbaserad kommunikation istället för listbaserade aktiviteter.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/boka"
              className="inline-flex rounded-full bg-ember text-white px-6 py-3 text-sm font-medium"
            >
              Prata med oss →
            </Link>
            <Link
              to="/om-mindwile"
              className="inline-flex rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground"
            >
              Tillbaka till Om mindwile
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
