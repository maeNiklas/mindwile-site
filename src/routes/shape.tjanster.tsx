import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/shape/tjanster")({
  head: () => ({
    meta: [
      { title: "SHAPE™ för tjänste- & konsultbolag | Mindwile" },
      {
        name: "description",
        content:
          "SHAPE™ för tjänste- och konsultbolag: sluta vara flaskhalsen själv. En egen, signaldriven säljmaskin som avlastar grundaren i stället för att hänga på en kalender.",
      },
      { property: "og:title", content: "SHAPE™ för tjänste- & konsultbolag | Mindwile" },
      {
        property: "og:description",
        content:
          "Affären ska inte hänga på en enda persons kalender. SHAPE™ ger er en egen maskin för kvalificerade samtal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ för tjänste- & konsultbolag | Mindwile" },
      {
        name: "twitter:description",
        content: "SHAPE™ för konsultbolag: sluta vara flaskhalsen, äg processen själv.",
      },
    ],
  }),
  component: ShapeTjansterPage,
});

const BLOCKS = [
  {
    title: "Sluta vara flaskhalsen själv",
    body:
      "I de flesta tjänstebolag finns ingen dedikerad säljroll ännu — grundaren är både VD och säljare. SHAPE™ avlastar den personen direkt, inte ett team som ska byggas först.",
  },
  {
    title: "Affären hänger inte på en kalender",
    body:
      "”Jag hinner inte sälja lika mycket som förut” brukar tolkas som tidsbrist. Det verkliga problemet är att hela affären ligger i en enda persons kalender.",
  },
  {
    title: "Fler säljare löser det inte",
    body:
      "Den vanliga reflexen är att anställa ”en till säljare” eller en säljchef. Men det som saknas är infrastrukturen runt säljaren — annars byter ni bara person och börjar om.",
  },
  {
    title: "Timing framför volym",
    body:
      "Nya projekt, ledningsbyten, rekryteringar som inte går i mål, investeringar. Vi bevakar tillfällena då extern hjälp faktiskt står på agendan hos er marknad.",
  },
  {
    title: "Ni producerar era egna möjligheter",
    body:
      "I stället för att köpa leads eller bokade möten på nytt varje gång får ni en maskin som tar fram dem — styrbar, ägd av er och byggd i er egen miljö.",
  },
  {
    title: "Nätverket räcker inte hela vägen",
    body:
      "Relationer är fortfarande avgörande, men de ska inte vara hela pipelinen. SHAPE™ ger ett flöde av kvalificerade samtal även när nätverket är uttömt.",
  },
];

function ShapeTjansterPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" active="Erbjudande" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <Eyebrow>SHAPE™ för tjänste- &amp; konsultbolag</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
          Förtroende säljer. Men{" "}
          <span className="italic-accent text-ember">systemet</span> hittar samtalen.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Här är köparen oftast grundaren som är VD och sköter försäljningen själv.
          Det fungerar — tills kalendern tar slut. SHAPE™ lägger en systematisk
          process bredvid nätverket, så att pipeline inte blir en fråga om vem som
          råkar ha tid.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <div key={b.title} className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm">
              <h2 className="text-xl leading-snug">{b.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="rounded-3xl border border-ink/10 p-8">
          <h2 className="text-2xl leading-snug">Så går det till</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
            Samma fem steg som i metoden: vi <strong>Sourcar</strong> er marknad,{" "}
            <strong>Harvestar</strong> kontexten kring varje bolag,{" "}
            <strong>Alertar</strong> på köpsignaler, <strong>Prioriterar</strong>{" "}
            topp-N och <strong>Enablar</strong> er att agera i vald kanal. Ni kan
            köra maskinen själva eller låta oss sköta den löpande — ni äger den i
            båda fallen.
          </p>
          <Link to="/shape" className="mt-5 inline-block text-sm text-ember underline">
            Läs hela metoden →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-white p-9 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug">
              Hur skulle SHAPE™ se ut i er verksamhet?
            </h2>
            <p className="mt-3 text-sm text-white/70">
              Vi tittar på era bästa affärer hittills och letar signalerna som gick
              före dem.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/boka"
              className="rounded-full bg-ember text-white px-6 py-3 text-sm font-medium hover:bg-ember/90 transition"
            >
              Boka ett samtal →
            </Link>
            <Link
              to="/shape"
              className="rounded-full border border-white/25 px-6 py-3 text-sm hover:bg-white/10 transition"
            >
              Tillbaka till metoden
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
