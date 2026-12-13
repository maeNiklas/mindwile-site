import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { Button } from "@/components/ui/button";
import { medtechOffer, medtechOfferPrice } from "@/data/medtech-offer";

export const Route = createFileRoute("/shape/medtech")({
  head: () => ({
    meta: [
      { title: "SHAPE™ för MedTech | Sex veckor för 72 000 kr | Mindwile" },
      {
        name: "description",
        content:
          "Prioritera sjukhus, hitta rätt kontakter och ta första steget mot en utvärdering. Sex veckors införande för en produkt på en marknad, 72 000 kr exkl. moms.",
      },
      { property: "og:title", content: "SHAPE™ för MedTech | Sex veckor för 72 000 kr | Mindwile" },
      {
        property: "og:description",
        content:
          "Prioritera sjukhus, hitta rätt kontakter och ta första steget mot en utvärdering. Sex veckors införande för en produkt på en marknad, 72 000 kr exkl. moms.",
      },
      { property: "og:url", content: "https://mindwile.com/shape/medtech" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHAPE™ för MedTech | Sex veckor för 72 000 kr | Mindwile" },
      {
        name: "twitter:description",
        content: "Prioritera sjukhus, hitta rätt kontakter och ta första steget mot en utvärdering. Sex veckors införande för en produkt på en marknad, 72 000 kr exkl. moms.",
      },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/shape/medtech" }],
  }),
  component: ShapeMedtechPage,
});

const BLOCKS = [
  {
    title: "Hitta sjukhusen där produkten passar",
    body: "Utifrån var produkten redan används, kliniktyp och problemet den löser prioriterar vi sjukhus med relevanta behov.",
  },
  {
    title: "Hitta rätt väg in",
    body: "Ni får underlag om kliniskt ansvarig, verksamhetschef och vid behov inköp eller IT. Vi ser också vilka befintliga relationer som kan öppna en dialog.",
  },
  {
    title: "Agera när något har förändrats",
    body: "En ny enhet, en investering eller en publicerad förfrågan om information från inköparen (RFI) kan ge skäl att ta kontakt. Varje signal har en källa och blir en hypotes att bekräfta i dialog. Ni deltar enligt formerna för offentlig upphandling.",
  },
  {
    title: "Ta första steget mot en utvärdering",
    body: "Mindwile gör research och tar fram kontaktunderlag. Ert säljteam granskar underlaget och tar dialogen. Ni bedömer produktens kliniska och regulatoriska frågor.",
  },
  {
    title: "Driv varje dialog vidare",
    body: "En veckorutin i er befintliga arbetsyta eller CRM gör nästa steg och ansvariga synliga. Vi går också igenom tidigare dialoger som kan vara relevanta att återuppta.",
  },
  {
    title: "Följ framstegen efter sex veckor",
    body: "Vi följer upp vilka sjukhus ni prioriterat, vilka dialoger som öppnats eller återupptagits, vilka behov som bekräftats och vilka konkreta nästa steg som finns.",
  },
];

function ShapeMedtechPage() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <SiteHeader theme="dark" active="Erbjudande" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <Eyebrow>SHAPE™ för MedTech</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
          Ni har fått in produkten på de första sjukhusen.{" "}
          <span className="italic-accent text-ember">Hur tar ni nästa tio?</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
          Mindwile hjälper svenska medtechbolag att prioritera vilka sjukhus de ska bearbeta härnäst, hitta rätt personer och ta första steget mot en utvärdering. På sex veckor inför vi arbetssättet tillsammans med ert team och använder det på verkliga möjligheter för en produkt på en vald marknad.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <div>
            <p className="text-lg font-medium">{medtechOfferPrice("sv")}</p>
            <p className="mt-1 text-sm text-ink/70">Fast pris för hela införandet.</p>
          </div>
          <Button asChild size="lg" className="h-auto rounded-full px-6 py-3">
            <Link to={medtechOffer.bookingDestinations.sv}>Boka ett samtal →</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <div key={b.title} className="rounded-3xl border border-ink/10 bg-background p-7 shadow-sm">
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
            Vi börjar med era erfarenheter av var produkten används, vilka behov den möter och hur tidigare dialoger har gått. Införandet avgränsas till en produkt, en typ av vårdverksamhet och en marknad. Tillsammans prioriterar vi sjukhusen och arbetar varje vecka igenom verkliga möjligheter. Mindwile tar fram research och kontaktunderlag som ert team granskar och använder i dialog. Vi följer nästa steg och ansvariga i er befintliga arbetsyta eller CRM.
          </p>
          <Link to="/shape" className="mt-5 inline-block text-sm text-ember underline">
            Läs hela metoden →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-3xl bg-ink text-primary-foreground p-9 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug">
              Vilka sjukhus borde ni prata med härnäst?
            </h2>
            <p className="mt-3 text-sm text-primary-foreground/70">
              Mindwile visar {medtechOffer.introductoryHospitalExamples === 3 ? "tre" : medtechOffer.introductoryHospitalExamples} exempel på sjukhus för en av era produkter, med skäl att prioritera dem, tänkbar kontakt och första fråga, som underlag för ett första samtal.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild size="lg" className="h-auto rounded-full bg-primary-foreground text-primary px-6 py-3 hover:bg-primary-foreground/90">
              <Link to={medtechOffer.bookingDestinations.sv}>
                Boka ett samtal →
              </Link>
            </Button>
            <Link
              to="/shape"
              className="rounded-full border border-primary-foreground/25 px-6 py-3 text-sm hover:bg-background/10 transition"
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
