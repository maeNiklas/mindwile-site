import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow, SignalWave } from "@/components/site";

export const Route = createFileRoute("/om-mindwile")({
  head: () => ({
    meta: [
      { title: "Om mindwile — Långa partnerskap, mätta i utfall" },
      { name: "description", content: "Mindwile bygger systemdrivna säljprocesser och tillväxtkapacitet: förmågan att omvandla insats till förutsägbara affärsmöjligheter." },
      { property: "og:title", content: "Om mindwile" },
      { property: "og:description", content: "Vi tror på långa partnerskap, mätta i utfall." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OmPage,
});

function OmPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader active="Om mindwile" />

      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
        <div>
          <Eyebrow>Om mindwile</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            Vi tror på långa partnerskap, mätta i{" "}
            <span className="italic-accent">utfall</span>.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            Mindwile startade ur en enkel frustration: för mycket B2B-försäljning
            hänger på hjältar och tur. Vi ville göra försäljning till något som
            går att bygga, mäta och lita på. Det vi bygger kallar vi
            tillväxtkapacitet.
          </p>
        </div>
        <SignalWave className="w-full text-muted-foreground" />
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-20 grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>Storyn</Eyebrow>
          <h2 className="mt-5 text-3xl font-serif">Från aktiviteter till system.</h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>Vi hade sett samma mönster om och om igen. Team som sprang fortare, la på fler aktiviteter, och ändå inte kunde säga vad som faktiskt drev intäkt. När en nyckelperson slutade försvann resultatet med hen.</p>
          <p>Vi blev övertygade om att försäljningen ska sitta i ett system, inte i enskilda personers hjältemod. Ett system som utgår från marknaden, drivs av data och signaler, och blir bättre för varje varv. Ett bra år är ingen säljprocess, förmågan att upprepa det är.</p>
          <p>Så vi byggde <span className="text-foreground font-medium">SHAPE™</span>, vår metod i fem steg, och lärde oss att bygga den i <span className="text-foreground font-medium">Clay</span>. Idag hjälper vi B2B-bolag att göra samma resa: från aktivitetskrävande till ett operativsystem för försäljning.</p>
          <p>Namnet mindwile är en lek med ord och anspelar på att göra annorlunda, för det är vad vi tror på: att hela tiden sträva efter att utvecklas och göra nytt. Vår logotyp illustrerar signaler, för vi tror på signalbaserad kommunikation istället för listbaserade aktiviteter.</p>
        </div>
      </div></section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>Vad vi bygger</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl max-w-3xl">
          Vi säljer inte tillväxt. Vi bygger förmågan att producera den.
        </h2>
        <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">
          De flesta i vår bransch säljer utfall: antal möten, antal leads,
          antal deals. Vi bygger tillväxtkapacitet, ett systems förmåga att
          omvandla en definierad insats till en förutsägbar mängd nya
          affärsmöjligheter. Det är inte en händelse, det är ett tillstånd.
          Ett bolag med tillväxtkapacitet kan svara på fyra frågor utan att gissa:
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            "Vad kostar en ny kund oss idag, och vad är den värd?",
            "Vad händer med pipen om vår bästa säljare slutar imorgon?",
          ].map((q) => (
            <div key={q} className="rounded-2xl border border-border bg-card p-6 text-sm">{q}</div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">
          När vi bygger hos en kund är det inte en tjänst vi utför, det är en
          tillgång vi lämnar efter oss. Vi mäter oss inte på antal levererade
          möten den enskilda månaden, utan på om ni efteråt kan styra er egen
          kundtillväxt. Systemet är produkten. Utfallet är beviset.
        </p>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-6xl px-6 pb-20">
        <Eyebrow>Så tänker vi</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">Fyra principer vi håller fast vid.</h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {[
            ["System före aktiviteter","Vi frågar alltid vad som ska sitta kvar när den enskilda insatsen tar slut. Bygg motorn, inte bara ryck."],
            ["Data framför åsikter","Beslut vilar på signaler och siffror. Vi gissar inte, vi mäter, och vi ändrar oss när datan säger något annat."],
            ["Ägandeskap hos er","Vi bygger transparent och lär er systemet. Målet är att ni ska klara er utan oss, och vilja ha kvar oss ändå."],
            ["Långa partnerskap","Vi mäter oss i era utfall över tid, inte i levererade timmar. Relationen är själva poängen."],
          ].map(([t,d]) => (
            <div key={t} className="border-t border-border pt-5">
              <h3 className="text-lg font-serif">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div></section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-border bg-card p-10 grid gap-8 md:grid-cols-[1.3fr_1fr] items-center">
          <div>
            <Eyebrow>Historien</Eyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl">
              Från SaaS 2007 till Sveriges första Clay Agency.
            </h2>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
              Storyn om grundaren och bolaget: en egen SaaS-plattform för
              Marketing Automation 2007, en YH-utbildning 2017, boken Ondemand
              Marknadsföring 2020, exit till Nexer 2022 — och idag Sveriges
              första Clay Agency.
            </p>
            <Link
              to="/historien"
              className="mt-8 inline-flex rounded-full bg-ink text-ink-foreground px-6 py-3 text-sm font-medium"
            >
              Läs hela historien →
            </Link>
          </div>
          <div className="space-y-3 text-sm">
            {[
              ["Idag", "Sveriges första Clay Agency"],
              ["2022", "Exit till Nexer"],
              ["2020", "Boken Ondemand Marknadsföring"],
              ["2017", "YH-utbildning i Marketing Automation"],
              ["2007", "Egen SaaS för Marketing Automation"],
            ].map(([y, t]) => (
              <div key={y} className="flex gap-4 border-t border-border pt-3">
                <span className="w-16 shrink-0 font-medium text-ember">{y}</span>
                <span className="text-muted-foreground">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">

        <div className="rounded-3xl bg-ink text-ink-foreground p-10 text-center relative overflow-hidden">
          <SignalWave className="absolute inset-x-0 bottom-0 w-full text-ink-foreground/40" />
          <p className="relative font-serif italic text-2xl md:text-3xl leading-snug max-w-3xl mx-auto">
            Aktiviteter kan man alltid göra fler av. Ett system måste man bygga
            en gång, och sedan förbättra för alltid.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
