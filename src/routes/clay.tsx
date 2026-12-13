import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, Database, Radar, Workflow, Users, BrainCircuit, RefreshCw } from 'lucide-react';
import { SiteHeader, SiteFooter, ClayWordmark } from '@/components/site';
import { ClayTalkForm } from '@/components/clay-talk-form';
import { Button } from '@/components/ui/button';
import { clayImplementation } from '@/data/clay-implementation';
import { ClayServiceOptions } from '@/components/clay-service-options';
import { ClayCustomerLogos } from '@/components/clay-customer-logos';
import { ClayPlaydesc } from '@/components/clay-playdesc';
import clayArchitecture from '@/assets/clay-arkitektur.png.asset.json';
import functionsIcon from '@/assets/clay-functions.png.asset.json';
import claygentIcon from '@/assets/claygent.png.asset.json';
import workflowsLogo from '@/assets/clay-workflows.png.asset.json';
import claudeIcon from '@/assets/claude-icon.webp.asset.json';
import openaiLogo from '@/assets/openai-logotype.png.asset.json';

export const Route = createFileRoute('/clay')({
  head: () => ({
    meta: [
      { title: 'Clay i Sverige – GTM-plattform och implementation | Mindwile' },
      { name: 'description', content: 'Från onboarding i Clay till skarpa GTM-flöden på mindre än tre veckor. Mindwile hjälper er med CRM-data, integrationer, AI, signaler och aktivering.' },
      { property: 'og:title', content: 'Clay — Från data till nya affärer | Mindwile' },
      { property: 'og:description', content: 'Över 50 implementationer och cirka tre års dagligt arbete i Clay. Upptäck hur Mindwile bygger era första skarpa flöden.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/clay' }],
  }),
  component: ClayPage,
});

const preparation = [
  ['CRM-data', 'Vi går igenom datastrukturen och datakvaliteten i ert CRM: vad som finns, vad som saknas och vad som behöver bli tillförlitligt.'],
  ['Syfte, mål och resurser', 'Vi definierar vad Clay ska åstadkomma, hur affärsnyttan ska följas upp och vilka personer som ansvarar för arbetet.'],
  ['Techarkitektur', 'Vi kartlägger hur Clay ska kopplas till ert CRM, era AI-modeller och verktygen som aktiverar er försäljning.'],
  ['TAM och ICP', 'Vi definierar er totala adresserbara marknad och idealkundprofil, så att flödena hittar rätt bolag och rätt personer.'],
  ['Scoring', 'Vi bestämmer hur företag, kontakter och signaler ska värderas och prioriteras utifrån er verklighet.'],
  ['Audiences', 'Vi definierar målgrupper för försäljning och annonsering, med gemensamma kriterier och data som hålls aktuell.'],
];

const signalGroups: { title: string; items: [string, string][] }[] = [
  { title: 'Externa marknadssignaler', items: [
    ['Kontakt som byter jobb', 'En tidigare kontakt byter arbetsgivare. Clay mappar det nya bolaget mot er ICP. Vid matchning aktiveras outreach — relationen öppnar dörren på ett nytt konto.'],
    ['Strategisk nyanställning hos TAM-bolag', 'Ett bolag i er TAM rekryterar ny CRO eller försäljningschef. Denna person är per definition öppen för nya lösningar. Clay triggar personaliserad outreach.'],
    ['LinkedIn-inlägg om relevanta utmaningar', 'En person skriver ett inlägg om en utmaning ni löser. Clay fångar inlägget och skapar automatiskt outreach som refererar direkt till vad de skrev.'],
    ['Buying intent-signaler', 'Bolag som internt diskuterar problem ni löser lämnar digitala spår. Via intent-data identifierar ni dessa bolag innan de kontaktar leverantörer.'],
    ['Branschnyheter och publicerat innehåll', 'Ett bolag publicerar en artikel som tangerar ert område. Clay identifierar publiceringen, söker rätt beslutsfattare och skapar outreach som kopplar deras innehåll till er lösning.'],
    ['Webbplatsbesök', 'Bolag som besöker er webbplats identifieras, mappas mot ICP och relevanta kontaktpersoner sourcas automatiskt för outreach.'],
  ] },
  { title: 'Interna CRM-signaler', items: [
    ['Inaktiva bolag', 'Bolag utan aktivitet de senaste X dagarna utlöser en automatisk återaktiveringskampanj med personaliserat innehåll.'],
    ['Stagnerade deals', 'Deals som inte rört sig i pipeline på P dagar eskaleras med notis till ansvarig säljchef och ett förslag på nästa steg.'],
    ['Obesvarade offerter', 'Offerter utan svar efter A dagar triggar en fördefinierad uppföljningssekvens — inte ett manuellt mejl, utan ett automatiserat flöde.'],
    ['Möten utan uppföljning', 'Möten som inte genererat en uppföljningsaktivitet inom 24 timmar flaggas automatiskt till ansvarig säljare.'],
  ] },
];

const flows = [
  { icon: Users, title: 'Hitta nästa kund', text: 'Sök fram företag i er TAM, bedöm dem mot er ICP och identifiera relevanta beslutsfattare. Ge säljarna en prioriterad målgrupp i stället för ännu en osorterad lista.', chain: 'TAM → ICP-fit → Beslutsfattare' },
  { icon: RefreshCw, title: 'Ett CRM som håller sig aktuellt', text: 'Berika befintliga företag och kontakter, komplettera saknade uppgifter och fånga förändringar. För tillbaka relevant data till ert CRM.', chain: 'CRM → Berikning → Uppdaterat CRM' },
  { icon: Radar, title: 'Signaler som blir nästa steg', text: 'Bevaka exempelvis jobbyten, rekryteringar och relevanta företagshändelser. Bedöm signalen mot er ICP och notifiera rätt säljare när det är dags att agera.', chain: 'Händelse → Relevans → Säljare' },
  { icon: BrainCircuit, title: 'Research och relevant outreach', text: 'Använd Claude eller OpenAI för företagsresearch, ICP-bedömning och underlag till en relevant dialog. Koppla underlaget till ert LinkedIn-automationsverktyg.', chain: 'Research → Budskap → Aktivering' },
  { icon: Workflow, title: 'Prioritera inkommande leads', text: 'Berika ett demoformulär eller en ny kontakt, bedöm relevansen och routa vidare till rätt person med ett användbart underlag.', chain: 'Formulär → Scoring → Routing' },
  { icon: Database, title: 'Målgrupper som följer marknaden', text: 'Bygg och uppdatera audiences utifrån er ICP, aktuella signaler och CRM-data. Låt försäljning och marknad arbeta mot samma prioriterade bolag.', chain: 'ICP + Signaler → Audience → Kanal' },
];

function ClayPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader overlay />
      <main className="!mt-0">
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-32 md:pb-16 md:pt-40">
            <div className="flex flex-wrap items-center gap-5">
              <span className="rounded-sm bg-card px-4 py-3"><ClayWordmark className="!h-9 md:!h-11" /></span>
              <p className="font-mono text-xs uppercase tracking-normal text-ink-foreground/75">Onboarding · Uppgradering · Managed Service</p>
            </div>
            <h1 className="mt-8 max-w-4xl font-serif text-4xl !font-normal leading-tight tracking-normal sm:text-5xl md:text-6xl">Clay.<br /><em>Rätt kunder. Rätt timing. Fler affärsmöjligheter.</em></h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">Clay.com är en plattform för att hitta rätt företag, bevaka säljsignaler och hålla ert CRM uppdaterat. Mindwile är Sveriges första Clay-byrå. Vi hjälper er att komma igång med Clay, koppla det till ert CRM och bygga arbetsflöden som ger säljarna konkreta skäl att ta kontakt.</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink-foreground/75">Vi levererar flöden, integrationer och AI-stöd anpassade till er säljprocess. Vi hjälper er att komma igång, uppgraderar det ni har eller sköter er maskin så länge ni vill.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-12 rounded-sm bg-card text-card-foreground hover:bg-card/90"><a href="#prata">Prata med oss om Clay <ArrowUpRight /></a></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-sm border-ink-foreground/40 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"><a href="#floden">Se flöden vi kan bygga <ArrowRight /></a></Button>
            </div>
          </div>
        </section>

        <ClayCustomerLogos />

        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
            <div><p className="font-serif text-4xl !font-normal tracking-normal">≈ {clayImplementation.experienceYearsApprox} år</p><p className="mt-3 text-sm text-muted-foreground">Vi har arbetat i Clay varje dag.</p></div>
            <div className="border-border sm:border-l sm:pl-8"><p className="font-serif text-4xl !font-normal tracking-normal">Över {clayImplementation.implementationsMoreThan}</p><p className="mt-3 text-sm text-muted-foreground">Implementationer åt olika bolag.</p></div>
            {clayImplementation.officialStockholmHost && <div className="border-border sm:border-l sm:pl-8"><p className="font-serif text-2xl !font-normal tracking-normal">Clay Club Stockholm</p><p className="mt-3 text-sm text-muted-foreground">Vi driver den officiella klubben som host åt Clay.com.</p><Link to="/clay-club-stockholm" className="mt-3 inline-flex items-center gap-2 text-sm underline underline-offset-4">Träffa oss på Clay Club <ArrowUpRight className="h-4 w-4" /></Link></div>}
          </div>
        </section>

        <ClayServiceOptions />

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <h2 className="font-serif text-3xl !font-normal leading-tight tracking-normal md:text-4xl">Inte ännu ett verktyg.<br /><em>Navet i ert GTM-arbete.</em></h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground"><p>Clay kopplar ihop datainsamling, berikning, AI och signalbevakning. Plattformen hjälper er att förstå vilka företag ni ska bearbeta, varför de är relevanta och när det är rätt läge att ta kontakt.</p><p>Vi omsätter möjligheterna till fungerande flöden i er miljö. CRM-systemet finns kvar — Clay gör informationen mer användbar och kopplar den till handling.</p></div>
          </div>
          <img src={clayArchitecture.url} alt="Clay som nav mellan marknadsdata, signaler, CRM, AI och aktivering i sälj- och marknadskanaler." className="mt-10 h-auto w-full rounded-sm border border-border" loading="lazy" />
        </section>

        <ClayPlaydesc />

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1fr_2fr] md:items-center">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">Från beslut till drift</p><p className="mt-4 font-serif text-4xl !font-normal tracking-normal">Mindre än {clayImplementation.firstLiveFlowsWeeksLessThan} veckor.</p></div>
            <div><h2 className="font-serif text-3xl !font-normal tracking-normal">De första skarpa flödena som genererar ROI.</h2><p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Genom att ta hjälp av oss med implementeringen går ni från beslut till att vara igång på mindre än tre veckor. Vi börjar med de flöden som skapar affärsnytta för er och bygger vidare därifrån.</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase text-muted-foreground">01 · Förberedelser</p>
          <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Rätt grund innan vi bygger.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Bra flöden börjar inte med en tabell. De börjar med tydliga mål, användbar data och en gemensam bild av vilka kunder ni vill vinna.</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{preparation.map(([title, text]) => <div key={title} className="border-t border-border pt-5"><h3 className="font-serif text-2xl !font-normal tracking-normal">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}</div>
        </section>

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">02 · Onboarding i Clay</p><h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Vi kopplar ihop<br /><em>er setup.</em></h2><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Vi konfigurerar Clay och integrationerna runt omkring, så att data kan samlas in, bedömas och användas i ert dagliga säljarbete.</p></div>
            <ul className="divide-y divide-border border-y border-border">{[
              ['Datainsamling i Clay', 'Konfigurering av tabeller, datakällor och berikning utifrån era prioriterade flöden.'],
              ['Integration med CRM', 'Kopplingar för att hämta befintlig data och skriva tillbaka relevanta uppgifter.'],
              ['Claude och OpenAI', 'Anslutning av AI-modeller för research, bedömning, scoring och kommunikationsunderlag.'],
              ['LinkedIn-automation', 'Koppling till ert LinkedIn-automationsverktyg för att aktivera utvalda målgrupper.'],
            ].map(([title, text]) => <li key={title} className="flex gap-4 py-5"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden /><div><h3 className="font-sans text-base !font-semibold tracking-normal">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></li>)}</ul>
          </div>
        </section>

        <section id="floden" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase text-muted-foreground">03 · Flöden och signal detection</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal tracking-normal md:text-4xl">Vad ska Clay göra för er?</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Här är exempel på flöden vi kan sätta upp. Vi väljer tillsammans vad ni ska börja med utifrån era mål, er data och var affärsnyttan är störst.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{flows.map(({ icon: Icon, title, text, chain }) => <article key={title} className="flex flex-col rounded-sm border border-border p-6"><Icon className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-5 font-serif text-2xl !font-normal leading-tight tracking-normal">{title}</h3><p className="mb-6 mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p><p className="mt-auto border-t border-border pt-4 font-mono text-xs leading-relaxed text-primary">{chain}</p></article>)}</div>
        </section>

        <section id="crm-washing-machine" className="border-t border-border bg-secondary/40">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">04 · Först på plats</p><h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">CRM Washing Machine</h2></div>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>En av de första och viktigaste sakerna vi sätter upp är att tvätta datan i ert CRM. Vi kontrollerar vilka personer som fortfarande har samma jobb och vilka som har bytt till ett nytt företag, och bedömer om de finns i er TAM och är relevanta att kontakta.</p>
              <p>Vi sätter också upp berikning av företag och kontakter. Den görs först i bulk på befintlig data och sedan löpande, så att kvaliteten i CRM-systemet håller över tid.</p>
            </div>
          </div>
        </section>

        <section id="signaler" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase text-muted-foreground">05 · Signal detection</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal tracking-normal md:text-4xl">Signaler som blir affärer</h2>
          {signalGroups.map((group) => (
            <div key={group.title} className="mt-12">
              <h3 className="font-sans text-sm !font-semibold uppercase tracking-wide">{group.title}</h3>
              <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{group.items.map(([title, text]) => <div key={title} className="border-t border-border pt-5"><h4 className="font-serif text-xl !font-normal tracking-normal">{title}</h4><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}</div>
            </div>
          ))}
        </section>

        <section id="funktioner-claygents" className="relative overflow-hidden border-t border-border bg-secondary/40">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-primary/5 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
            <p className="font-mono text-xs uppercase text-muted-foreground">06 · Funktioner & Claygents</p>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal italic tracking-normal md:text-5xl">Återanvändbara byggstenar för hela er GTM</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">Bygg en gång – använd överallt. Funktioner och Claygents blir era egna rutiner som både flöden och AI-modeller kan anropa.</p>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <article className="group rounded-sm border border-border bg-background shadow-sm p-8 transition-colors hover:border-primary">
                <div className="flex items-center justify-between"><img src={functionsIcon.url} alt="Clay Functions-ikon" className="h-12 w-12 object-contain" /><span className="font-mono text-xs text-muted-foreground">A</span></div>
                <h3 className="mt-6 font-serif text-2xl !font-normal tracking-normal md:text-3xl">Bygga funktioner</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">En funktion är en uppgift som görs på ett förutbestämt sätt, till exempel en genomgång av ett bolags egenskaper och status som talar om ifall bolaget är rätt att bearbeta eller inte. Funktionen anropas sedan från olika flöden och kan även anropas från valfri AI-modell som ChatGPT eller Claude.</p>
                <div className="mt-6 flex flex-wrap gap-2">{['Kvalificering', 'Scoring', 'ICP-match'].map((t) => <span key={t} className="rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] uppercase text-muted-foreground">{t}</span>)}</div>
              </article>
              <article className="group rounded-sm border border-border bg-background shadow-sm p-8 transition-colors hover:border-primary">
                <div className="flex items-center justify-between"><img src={claygentIcon.url} alt="Claygent-ikon" className="h-12 w-12 object-contain" /><span className="font-mono text-xs text-muted-foreground">B</span></div>
                <h3 className="mt-6 font-serif text-2xl !font-normal tracking-normal md:text-3xl">Bygga Claygents</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">En Claygent är Clays inbyggda agent. Agenter kan göra allt från att söka på nätet efter information om ett bolag till att skapa outreach baserat på mottagarens bolag och dess egenskaper – matchat mot avsändarens erbjudande och värden – och skriva anpassade meddelanden.</p>
                <div className="mt-6 flex flex-wrap gap-2">{['Webbresearch', 'LinkedIn', 'E-post', 'Samtalsunderlag'].map((t) => <span key={t} className="rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] uppercase text-muted-foreground">{t}</span>)}</div>
              </article>
            </div>

            <div className="mt-16">
              <h3 className="text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">Anropas som rutiner, skills eller förutbestämda flöden från</h3>
              <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
                <div aria-hidden className="absolute left-[16%] right-[16%] top-1/2 hidden h-px bg-border sm:block" />
                {[
                  { name: 'Clay Workflows', icon: <img src={workflowsLogo.url} alt="Clay Workflows-logotyp" className="h-12 w-12 object-contain" /> },
                  { name: 'Claude', icon: <img src={claudeIcon.url} alt="Claude-logotyp" className="h-12 w-12 object-contain" /> },
                  { name: 'OpenAI', icon: <img src={openaiLogo.url} alt="OpenAI-logotyp" className="h-12 w-12 object-contain" /> },
                ].map((t) => (
                  <div key={t.name} className="relative flex flex-col items-center gap-3 rounded-sm border border-border bg-background p-6 text-center">
                    {t.icon}
                    <span className="text-lg font-medium">{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground">
          <div id="prata" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-6 py-16 md:py-20 lg:grid-cols-2"><div><p className="font-mono text-xs uppercase text-ink-foreground/70">Clay med Mindwile</p><h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal tracking-normal md:text-4xl">Från nyfiken på Clay<br /><em>till igång med nya affärer.</em></h2><p className="mt-5 max-w-2xl leading-relaxed text-ink-foreground/80">Berätta om er säljprocess och vad ni vill åstadkomma. Vi pratar om vilka flöden som är mest relevanta och vad som behövs för att komma igång.</p></div><ClayTalkForm /></div>
        </section>
        <section className="relative overflow-hidden border-t border-primary-foreground/10 bg-primary text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:40px_40px]" />
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 md:grid-cols-[1fr_auto] md:py-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-primary-foreground/60">GTM Studio · One2One</p>
              <h2 className="mt-3 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Vill ni bygga <em>själva?</em></h2>
              <p className="mt-4 max-w-xl text-lg font-medium text-primary-foreground md:text-xl">Få en kickstart med vår guidning – kör vår GTM Studio.</p>
            </div>
            <Link to="/gtm-studio" className="group inline-flex items-center gap-4 rounded-sm bg-primary-foreground py-2 pl-6 pr-2 text-sm font-medium text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Läs mer om GTM Studio<span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-transform group-hover:translate-x-1"><ArrowRight className="h-4 w-4" /></span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
