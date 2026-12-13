import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Clay Club Stockholm × Mentimeter 16 nov | Mindwile";
const DESC =
  "Måndag 16 november kl. 18–21 hos Mentimeter, Tulegatan 11. Se Mentimeters egenbyggda GTM-workspace och diskutera med andra GTM-praktiker. Anmäl dig här.";

export const Route = createFileRoute("/clay-club-stockholm")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/clay-club-stockholm" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/clay-club-stockholm" }],
  }),
  component: ClayClubPage,
});

const AGENDA = [
  ["18:00", "Insläpp, dryck och introduktioner"],
  ["18:30", "Välkommen till Clay Club Stockholm"],
  ["18:40", "Inside Mentimeters GTM-workspace"],
  ["19:00", "Första rundabordssamtalet"],
  ["19:30", "Byte av bord"],
  ["19:40", "Andra rundabordssamtalet"],
  ["20:10", "Några lärdomar, sedan dryck och mingel"],
  ["21:00", "Avslut"],
];

const PEOPLE = [
  ["Fredrik Nordström", "Mentimeter", "Leder Revenue Operations på Mentimeter med bakgrund inom affärsutveckling och produktledd tillväxt. Tidigare entreprenör som fortfarande kavlar upp ärmarna – och vibe-kodar mycket."],
  ["Munnawar Hashim", "Head of Community, Clay", "Pedagog och teknikentusiast med fokus på utbildning, jämlikhet och hållbarhet. Värd för kvällen."],
  ["Niklas Gustavsson", "Mindwile", "Grundare av Mindwile, Sveriges första Clay Agency, och författare till en bok om datadriven marknadsföring. 3,5 år av daglig, praktisk erfarenhet av Clay."],
  ["Jesper Petersson", "Clay Club Stockholm", "Har arbetat med Clay i flera roller. Fråga honom om Clay för annonser, så lyser hans ögon upp."],
];

function ClayClubPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 !mt-0 grid gap-12 lg:grid-cols-[1fr_600px] items-start">
        <div>
          <Eyebrow>Event · Måndag 16 november · 18.00–21.00</Eyebrow>
          <h1 className="mt-6 text-4xl md:text-5xl leading-[1.08]">
            Clay Club Stockholm × Mentimeter: <span className="italic-accent">Building the next GTM workspace</span>
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Clay är ett av marknadens mest kraftfulla GTM-verktyg, men med stor kraft kommer stort ansvar.
            Vad händer när ett GTM-team bygger kring sina egna signaler, beslut och arbetsflöden i stället
            för att lägga till ännu en prospekteringslista?
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Följ med Clay Club Stockholm till Mentimeter för en inblick i ett verkligt system under
            utveckling – och ett rum fullt av praktiker som jämför vad de bygger härnäst.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 text-sm">
            <div><dt className="text-muted-foreground">När</dt><dd className="mt-1">Måndag 16 november<br />18.00–21.00</dd></div>
            <div><dt className="text-muted-foreground">Var</dt><dd className="mt-1">Mentimeter<br />Tulegatan 11, 113 53 Stockholm</dd></div>
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">Anmälan kräver godkännande av arrangören.</p>
        </div>
        <div id="anmalan" className="scroll-mt-24">
          <iframe
            src="https://luma.com/embed/event/evt-cp5Gcru5mNBgSVo/simple"
            title="Anmälan till Clay Club Stockholm"
            className="w-full h-[820px] rounded border border-border bg-background"
            allow="fullscreen; payment"
            tabIndex={0}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 border-t border-border grid gap-12 md:grid-cols-2">
        <div>
          <Eyebrow>Det här får du</Eyebrow>
          <h2 className="mt-4 text-2xl md:text-3xl">Inside Mentimeters PLG-workspace</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Mentimeter visar den skräddarsydda interna app som deras GTM-team bygger för en produktledd
            försäljning. Den samlar aktivitet från den egna produkten, konto- och prospektsignaler och
            outreach-flöden i en vy formad efter hur teamet faktiskt arbetar. Fredrik visar också en väg
            från sökningar i Claude och Clay till att skicka in personer i workspacet – en glimt av vad som
            blir möjligt när ett GTM-team kan bygga sina egna verktyg.
          </p>
        </div>
        <div>
          <Eyebrow>Två samtal, två bord</Eyebrow>
          <h2 className="mt-4 text-2xl md:text-3xl">Modererade rundabordssamtal</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Efter demon deltar du i en liten, modererad diskussion med andra GTM-praktiker. Alla bidrar;
            moderatorn håller samtalet igång i stället för att hålla föredrag. Sedan byter du bord, möter
            en ny grupp och utforskar en ny fråga.
          </p>
          <p className="mt-4 leading-relaxed">
            Ta med något du testar, ett problem du inte löst eller en stark åsikt. Dryck och något att äta
            finns medan samtalen fortsätter.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 border-t border-border">
        <Eyebrow>Program</Eyebrow>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {AGENDA.map(([t, d]) => (
            <li key={t} className="flex gap-8 py-4">
              <span className="font-mono text-sm text-muted-foreground w-14">{t}</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24 border-t border-border">
        <Eyebrow>Talare och värdar</Eyebrow>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {PEOPLE.map(([name, role, bio]) => (
            <div key={name} className="border border-border rounded p-6">
              <div className="text-xl">{name}</div>
              <div className="text-sm text-muted-foreground">{role}</div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bio}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
