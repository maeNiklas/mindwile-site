import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

export const Route = createFileRoute("/shape/")({
  head: () => ({
    meta: [
      { title: "SHAPE™ — Försäljning även när ni har fullt upp | Mindwile" },
      {
        name: "description",
        content:
          "SHAPE™ hjälper er att hålla igång försäljningen även när annat tar er tid: hitta rätt företag, fånga behovssignaler och förbereda nästa kunddialog.",
      },
      { property: "og:title", content: "SHAPE™ — Försäljning även när ni har fullt upp | Mindwile" },
      {
        property: "og:description",
        content:
          "Fem steg som ger er relevanta företag, förberedda kontakter och en struktur för uppföljning när försäljning är en del av er roll.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ — metoden | Mindwile" },
      {
        name: "twitter:description",
        content: "Fem steg som håller ihop försäljningen även när ledning, kunder och leveranser tar er tid.",
      },
    ],
  }),
  component: ShapePage,
});

const STEPS = [
  {
    letter: "S",
    word: "ource",
    title: "Source",
    body:
      "Vi kartlägger företag som kan behöva ert erbjudande. Bransch, storlek, geografi och behov blir en konkret målmarknad — så att ni vet vilka företag ni ska bearbeta.",
  },
  {
    letter: "H",
    word: "arvest",
    title: "Harvest",
    body:
      "Vi samlar kontext om företagens verksamhet, projekt och relevanta beslutsfattare. Ni får underlag för varför ert erbjudande kan vara relevant och vem ni bör prata med, i stället för att börja varje kontakt från noll.",
  },
  {
    letter: "A",
    word: "lert",
    title: "Alert",
    body:
      "Vi bevakar förändringar som kan skapa nya behov: nya projekt, rekryteringar, expansion eller teknikskiften. Signalerna ger skäl att ta kontakt eller återknyta en tidigare dialog — de är inte ett löfte om en affär.",
  },
  {
    letter: "P",
    word: "rioritize",
    title: "Prioritize",
    body:
      "Vi prioriterar företag utifrån matchningen mot ert erbjudande, aktuella signaler och era mål. Ni får ett tydligt underlag för var nästa kunddialog kan göra mest nytta, i stället för en lång osorterad lista.",
  },
  {
    letter: "E",
    word: "nable",
    title: "Enable",
    body:
      "Vi gör kontaktunderlag och nästa steg tillgängliga i ert arbetssätt och CRM. Ni tar kunddialogen via mejl, LinkedIn eller telefon, med en struktur för uppföljning och återkontakt som håller ihop arbetet även när annat tar er tid.",
  },
];

function ShapePage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" active="Erbjudande" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-12">
        <Eyebrow>För er som säljer — men inte har sälj som huvuduppgift</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-6xl leading-[1.05] max-w-3xl">
          SHAPE
          <sup className="text-[0.5em] align-super font-medium">™</sup> —{" "}
          <span className="italic-accent text-ember">försäljning som pågår även när ni har fullt upp med annat</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Ni ska skapa nya affärer samtidigt som ni leder, levererar eller utvecklar
          verksamheten. Försäljningen behöver fortsätta även när annat fyller
          kalendern. SHAPE™ är fem steg som håller ihop arbetet: rätt företag,
          relevanta behovssignaler, förberedda kontakter och tydlig uppföljning —
          så att ni kan lägga er säljtid på kunddialoger. Arbetssättet byggs i
          er egen miljö, med er data.
        </p>
        <blockquote className="mt-8 max-w-3xl border-l-2 border-ember pl-6 text-lg leading-relaxed text-ink/80">
          ”Ni kan era kunder och ert erbjudande. SHAPE™ hjälper er att se
          vem ni ska prata med, varför nu och vad nästa steg är — även när
          annat fyller kalendern.”
        </blockquote>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <ol className="grid gap-5 md:grid-cols-2">
          {STEPS.map((s) => (
            <li
              key={s.letter}
              className="rounded-3xl border border-ink/10 bg-white p-7 shadow-sm"
            >
              <div className="flex items-baseline gap-1">
                <span className="text-4xl text-ember">{s.letter}</span>
                <span className="text-xl text-ink/60">{s.word}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-ink/10 p-7">
            <h2 className="text-2xl leading-snug">Innan</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Nykundsarbetet får plats när det finns en lucka. Ni letar företag,
              förbereder kontakten och försöker komma ihåg vem som ska följas upp.
              När andra ansvarsområden tar över tappar försäljningen kontinuitet —
              och nästa affär hamnar längre bort.
            </p>
          </div>
          <div className="rounded-3xl bg-ink text-white p-7">
            <h2 className="text-2xl leading-snug">Efter, med SHAPE™</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Relevanta företag och kontaktunderlag samlas i ert eget CRM.
              Behovssignaler ger skäl att ta kontakt, och uppföljningar får en
              tydlig struktur. Ni behåller kunddialogen och får ett återkommande
              arbetssätt som inte behöver börja om när annat tar er tid.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-ink/10 p-7">
            <h2 className="text-xl leading-snug">Vad SHAPE™ inte lovar</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              SHAPE™ förbereder och prioriterar underlaget för nya kunddialoger.
              Ni bedömer behovet, kopplar ert erbjudande till kundens behov och tar hand om
              offert, förhandling och avslut. Metoden ersätter inte er relation
              med kunden och garanterar inte möten eller nya affärer.
            </p>
          </div>
          <div className="rounded-3xl border border-ink/10 p-7">
            <h2 className="text-xl leading-snug">Plattformarna vi bygger med</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Clay för datainsamling, berikning och signalfångst. Notion för
              struktur och delad överblick. AI-modeller för kvalificering, scoring
              och texter. Verktygen är hur vi bygger — metoden är vad ni köper.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-white p-9">
          <div className="mono text-[10px] tracking-[0.28em] uppercase text-ember">
            SHAPE™ i er vardag
          </div>
          <h2 className="mt-5 text-3xl leading-tight max-w-2xl">
            För er som tar ansvaret för nya affärer — samtidigt som ni har annat att göra.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link
              to="/shape/saas"
              className="rounded-2xl border border-white/15 p-6 transition hover:bg-white/5"
            >
              <div className="text-xl">SaaS-bolag</div>
              <p className="mt-2 text-sm text-white/70">
                Ni har redan ett säljteam. Frågan är att ge dem rätt bolag i rätt
                läge — och att kunna visa att det är systemet, inte turen, som
                driver resultatet.
              </p>
              <span className="mt-4 inline-block text-sm text-ember">Läs mer →</span>
            </Link>
            <Link
              to="/shape/tjanster"
              className="rounded-2xl border border-white/15 p-6 transition hover:bg-white/5"
            >
              <div className="text-xl">Tjänstebolag</div>
              <p className="mt-2 text-sm text-white/70">
                Ni arbetar med försäljning parallellt med kunder, team och
                leveranser. SHAPE™ avlastar research och kontaktförberedelser
                och håller ihop uppföljningen när annat kräver er uppmärksamhet.
              </p>
              <span className="mt-4 inline-block text-sm text-ember">Läs mer →</span>
            </Link>
          </div>
          <div className="mt-9">
            <Link
              to="/boka"
              className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition inline-block"
            >
              Låt oss ta ett samtal →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
