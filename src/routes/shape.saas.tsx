import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/shape/saas")({
  head: () => ({
    meta: [
      { title: "SHAPE™ för SaaS-bolag | Mindwile" },
      {
        name: "description",
        content:
          "SHAPE™ för SaaS: ge säljteamet rätt bolag i rätt läge, och visa att det är systemet — inte turen — som driver resultatet. Byggt i er egen miljö, ägt av er.",
      },
      { property: "og:title", content: "SHAPE™ för SaaS-bolag | Mindwile" },
      {
        property: "og:description",
        content:
          "Rätt bolag i rätt läge till hela säljteamet — och ett underlag som håller när budgeten ska försvaras uppåt.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ för SaaS-bolag | Mindwile" },
      {
        name: "twitter:description",
        content: "SHAPE™ för SaaS: signaler, prioritering och en maskin ert team äger.",
      },
    ],
  }),
  component: ShapeSaasPage,
});

const BLOCKS = [
  {
    title: "Ni förser ett team, inte en person",
    body:
      "I SaaS finns oftast redan en eller flera säljare. SHAPE™ matar hela teamet med bolag som är i rätt läge — i stället för att var och en bygger sina egna listor efter eget huvud.",
  },
  {
    title: "Timing framför volym",
    body:
      "En nyanställd säljchef, ett kapitaltillskott, ett teknikbyte. Signalerna bevakas löpande med halveringstid, så att teamet hör av sig medan fönstret fortfarande är öppet.",
  },
  {
    title: "Systemet, inte turen",
    body:
      "Som försäljningschef eller CCO behöver ni kunna visa varför resultatet ser ut som det gör. SHAPE™ gör prioriteringen synlig och repeterbar — kapacitet, inte enskilda utfall.",
  },
  {
    title: "Ett underlag som håller uppåt",
    body:
      "Köpet går ofta via en budget ni ska försvara mot ledning eller styrelse. Därför bygger vi maskinen så att effekten går att följa och räkna hem, inte bara upplevas.",
  },
  {
    title: "De första 90 dagarna",
    body:
      "Är ni nya i rollen ska ni snabbt bevisa ett nytt sätt att arbeta, innan gamla mönster — nätverk, tur, enstaka stjärnsäljare — hinner sätta sig igen. SHAPE™ ger den strukturen direkt.",
  },
  {
    title: "Ni äger maskinen",
    body:
      "Allt byggs i er egen miljö: ert CRM, er data. Ni kan driva den själva eller låta oss köra den åt er — ägarskapet är detsamma. Skillnaden är bara vem som sitter vid rodret.",
  },
];

function ShapeSaasPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" active="Erbjudande" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <Eyebrow>SHAPE™ för SaaS</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
          Ge säljteamet rätt bolag —{" "}
          <span className="italic-accent text-ember">i rätt läge</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Den typiska köparen här är försäljningschefen eller den kommersiella
          chefen, ofta med VD eller grundare som mandatgivare. Utmaningen är sällan
          att teamet jobbar för lite — utan att ingen vet vilka bolag som faktiskt
          är redo just nu.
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
            topp-N och <strong>Enablar</strong> säljaren att agera i vald kanal.
            Metoden slutar vid en kvalitetssäkrad möjlighet — själva affären stänger
            ert team.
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
              Vill ni se hur SHAPE™ skulle se ut hos er?
            </h2>
            <p className="mt-3 text-sm text-white/70">
              Vi går igenom er marknad, era signaler och var processen läcker idag.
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
