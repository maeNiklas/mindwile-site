import { Download } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site';
import { playdescOffer } from '@/data/playdesc-offer';
import lightLogo from '@/assets/playdesc/playdesc-logo-light.png.asset.json';
import darkLogo from '@/assets/playdesc/playdesc-logo-dark.png.asset.json';
import developmentFlow from '@/assets/playdesc/playdesc-development-flow-white.png.asset.json';

const copy = {
  sv: {
    eyebrow: 'Playdesc',
    title: 'Bygg själva. Börja inte från noll.',
    freeLabel: 'Gratis för alla',
    downloadLabel: 'Ladda ned Playdesc',
    installTitle: 'Så installerar ni Playdesc',
    installLead: 'Det tar bara några steg att komma igång i er egen miljö.',
    installSteps: [
      ['Ladda ned', 'Hämta Playdesc och ert GitHub-repository från playdesc.com.'],
      ['Koppla in', 'Anslut repositoryt till er egen driftmiljö och era verktyg, som Clay och ert CRM.'],
      ['Bygg vidare', 'Publicera och utveckla vidare med Claude Code eller egen kod.'],
    ],
    installNote: 'På playdesc.com hittar ni detaljerade instruktioner för varje steg.',
    priceLabel: 'kr — för vem som helst',
    freeNote: 'Ni behöver inte vara kund hos Mindwile. Plattformen och GitHub-repositoryt är gratis även för er som vill bygga helt själva.',
    developmentAlt: 'Från idé till publicerad ändring: Claude Code skriver och ändrar koden, GitHub sparar den i ert repository och Vercel driftar Playdesc. Signaler från Clay, CRM, webben och AI-agenter kommer in till er GTM-board. Ni testar live och beskriver nästa ändring via Claude Code.',
    lead: 'Playdesc kostar 0 kr. Vem som helst får vår plattform för Clay och GTM-processer gratis — en färdig grund att installera i egen miljö och bygga vidare på själv.',
    introTitle: 'Er egen startpunkt. Utan prislapp.',
    customerNote: 'Vill ni hellre att vi tar hand om det? För alla våra kunder konfigurerar och kör vi Playdesc åt er så länge ni vill. Ni behöver alltså inte bygga eller sköta plattformen själva.',
    intro: [
      'Vill ni bygga ert eget operativsystem för försäljning? Ni behöver inte börja med ett tomt projekt. Vi ger bort det vi redan har utvecklat för att köra Clay och GTM-processer, så att ni kan lägga tiden på era egna behov i stället för att bygga grunden.',
      'Ni får ett GitHub-repository med koden och tar utvecklingen vidare själva — med Claude Code eller genom att koda på egen hand. Plattformen är gratis för alla, inte bara för Mindwiles kunder. Ni får en cockpit där signaler, kundhistorik, prioriteringar och nästa steg samlas.',
    ],
    contentTitle: 'Vad finns i Playdesc?',
    qHead: 'Fråga',
    aHead: 'Vad arbetsytan ger',
    rows: [
      ['Vem ska jag bearbeta?', 'De mest aktuella affärsmöjligheterna, vem AI rekommenderar att du kontaktar och den kundhistorik som finns tillgänglig.'],
      ['Vad har hänt?', 'En konkret händelse, till exempel en rekrytering, ett rollbyte, en investering, ett upphandlingsunderlag eller ett kundmöte som behöver följas upp. Datum och källa hör till underlaget där de finns.'],
      ['Varför är det aktuellt nu?', 'En bedömning av vilket behov händelsen kan skapa och varför er kompetens eller ert erbjudande kan vara relevant i den situationen.'],
      ['Vad gör jag härnäst?', 'En föreslagen ingång till dialogen och möjlighet att med ett klick skapa ett mejlutkast eller en hel mejlsekvens som du granskar och godkänner före utskick.'],
    ],
    flowTitle: 'Från signal till kunddialog',
    steps: [
      ['Välj vad vi ska bevaka.', 'Er målmarknad och de problem ni kan lösa avgör vilka bolag, relationer och händelser som är relevanta.'],
      ['Koppla händelsen till rätt bolag eller person.', 'Clay och andra källor bidrar med research och omvärldssignaler. CRM ger relationer, tidigare kontakter och händelser som behöver följas upp. Underlagen skickas in till Playdesc.'],
      ['Prioritera och förklara varför det är läge att agera.', 'AI väger samman signaler, research och kundhistorik för att föreslå vilka affärsmöjligheter teamet ska prioritera, vem som är bäst att prata med och varför kontakten är aktuell just nu.'],
      ['Skapa, granska och skicka.', 'Den som äger kontakten tar med ett klick fram ett mejlutkast eller en hel mejlsekvens. Säljaren justerar formuleringarna och godkänner utskicket i Playdesc innan något går iväg. Det som kommer fram i dialogen förbättrar nästa prioritering.'],
    ],
    roleTitle: 'Ert repository. Er miljö. Er fortsättning.',
    role: [
      'Ni får Playdesc implementerat i er egen miljö, exempelvis på ert Vercel- eller Lovable-konto. Med ert GitHub-repository kan ni själva ändra, anpassa och bygga ut plattformen för era målmarknader, signaler och arbetssätt.',
      'Grunden kopplar samman Clay, CRM, Claude, OpenAI och andra verktyg. Playdesc kostar 0 kr; eventuell drift och användning av externa verktyg tillkommer enligt respektive tjänsts villkor.',
    ],
    integrationsLabel: 'Färdiga kopplingar',
    quote: 'Att köra Clay, CRM, Claude och ChatGPT helt fristående är som att stå med händerna i motorn och köra en bil.',
    quoteEnd: 'Med Playdesc får du en ratt på allt.',
  },
  en: {
    eyebrow: 'Playdesc',
    title: 'Build it yourself. Not from scratch.',
    freeLabel: 'Free for everyone',
    downloadLabel: 'Download Playdesc',
    installTitle: 'How to install Playdesc',
    installLead: 'Getting started in your own environment takes just a few steps.',
    installSteps: [
      ['Download', 'Get Playdesc and your GitHub repository from playdesc.com.'],
      ['Connect', 'Connect the repository to your own hosting and tools, such as Clay and your CRM.'],
      ['Build on it', 'Publish and keep developing with Claude Code or your own code.'],
    ],
    installNote: 'You will find detailed instructions for every step at playdesc.com.',
    priceLabel: 'SEK — for anyone',
    freeNote: 'You do not need to be a Mindwile customer. The platform and GitHub repository are free even if you want to build entirely on your own.',
    developmentAlt: 'From idea to published change: Claude Code writes and changes the code, GitHub stores it in your repository and Vercel hosts Playdesc. Signals from Clay, your CRM, the web and AI agents feed your GTM board. Test it live and describe the next change through Claude Code. Diagram in Swedish.',
    lead: "Playdesc costs SEK 0. Anyone can get our platform for Clay and GTM workflows for free — a ready-built foundation to install in your own environment and develop yourself.",
    introTitle: 'Your starting point. No price tag.',
    customerNote: 'Prefer us to take care of it? For all our customers, we configure and run Playdesc for you for as long as you want. You do not have to build or manage the platform yourself.',
    intro: [
      'Want to build your own sales operating system? You do not have to start with an empty project. We give you what we have already developed for Clay and GTM workflows, so you can focus on your needs rather than rebuilding the foundation.',
      'You get a GitHub repository with the code to develop yourself — with Claude Code or by writing your own code. The platform is free for everyone, not just Mindwile customers. It gives you a cockpit for signals, customer history, priorities and next steps.',
    ],
    contentTitle: "What's in Playdesc?",
    qHead: 'Question',
    aHead: 'What the workspace gives you',
    rows: [
      ['Who should I approach?', 'The most current opportunities, who AI recommends you contact and the customer history available.'],
      ['What happened?', 'A concrete event, such as a hire, a role change, an investment, a tender or a customer meeting that needs follow-up. Date and source are included where available.'],
      ['Why is it relevant now?', 'An assessment of what need the event may create and why your expertise or offering may be relevant in that situation.'],
      ['What do I do next?', 'A suggested opening for the conversation and one-click creation of an email draft or a full sequence that you review and approve before sending.'],
    ],
    flowTitle: 'From signal to customer conversation',
    steps: [
      ['Choose what to monitor.', 'Your target market and the problems you solve determine which companies, relationships and events matter.'],
      ['Connect the event to the right company or person.', 'Clay and other sources add research and market signals. Your CRM adds relationships, past contacts and events to follow up. Everything flows into Playdesc.'],
      ['Prioritise and explain why it is time to act.', 'AI combines signals, research and customer history to suggest which opportunities to prioritise, who is best to talk to and why the contact is timely right now.'],
      ['Create, review and send.', 'The contact owner creates an email draft or a full sequence in one click, adjusts the wording and approves the send in Playdesc before anything goes out. What comes out of the conversation improves the next prioritisation.'],
    ],
    roleTitle: 'Your repository. Your environment. Your next step.',
    role: [
      'You get Playdesc installed in your own environment, such as your Vercel or Lovable account. With your GitHub repository, you can change, adapt and extend the platform for your own markets, signals and workflows.',
      'The foundation connects Clay, your CRM, Claude, OpenAI and other tools. Playdesc costs SEK 0; hosting and third-party tool usage may incur costs under those services’ own terms.',
    ],
    integrationsLabel: 'Built-in integrations',
    quote: 'Running Clay, your CRM, Claude and ChatGPT completely standalone is like driving a car with your hands in the engine.',
    quoteEnd: 'With Playdesc you get a steering wheel for everything.',
  },
};

const integrations = ['Claude', 'OpenAI', 'ChatGPT', 'Clay', 'HubSpot', 'Attio', 'Salesforce', 'Slack', 'Microsoft'];

export function PlaydescPage({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const t = copy[lang];
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang={lang} overlay />
      <main lang={lang} className="!mt-0 flex-1">
        <section className="!mt-0 relative flex min-h-[60svh] items-center overflow-hidden bg-ink text-ink-foreground" aria-labelledby="playdesc-title">
          <div aria-hidden="true" className="hero-sway sample-hero-streak absolute -inset-[10%] blur-2xl" />
          <div aria-hidden="true" className="sample-hero-lines absolute inset-0 opacity-40" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16">
            <img src={lightLogo.url} alt="Playdesc" width={1744} height={480} className="h-auto w-56 max-w-full md:w-72" />
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] opacity-70">{playdescOffer.availableToEveryone ? t.freeLabel : t.eyebrow}</p>
            <h1 id="playdesc-title" className="mt-4 max-w-5xl text-3xl !font-normal leading-[1.02] sm:text-4xl md:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg opacity-80 md:text-xl">{t.lead}</p>
            <p className="mt-8 flex flex-wrap items-baseline gap-3"><span className="font-serif text-5xl md:text-6xl">{playdescOffer.platformPriceSek}</span><span className="text-lg">{t.priceLabel}</span></p>
            <p className="mt-4 max-w-2xl text-sm opacity-80">{t.freeNote}</p>
            <a href={playdescOffer.downloadUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink-foreground px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90">
              <Download aria-hidden="true" className="h-4 w-4" />{t.downloadLabel}
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <h2 className="text-3xl md:text-4xl">{t.introTitle}</h2>
            <div className="space-y-5 text-lg text-muted-foreground">
              {t.intro.map((p) => <p key={p}>{p}</p>)}
              {playdescOffer.managedForAllCustomers && playdescOffer.managedDuration === 'as-long-as-they-want' && <p>{t.customerNote}</p>}
            </div>
          </div>
        </section>

        <section className="bg-secondary py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl md:text-4xl">{t.contentTitle}</h2>
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {t.rows.map(([q, a]) => (
                <div key={q} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                  <dt className="font-serif text-xl">{q}</dt>
                  <dd className="text-muted-foreground">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <h2 className="text-3xl md:text-4xl">{t.flowTitle}</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {t.steps.map(([title, body], i) => (
              <li key={title} className="rounded-xl border border-border p-6">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-ink py-20 text-ink-foreground md:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="text-2xl leading-snug md:text-4xl">{t.quote}</p>
            <p className="mt-6 font-serif text-2xl md:text-4xl">{t.quoteEnd}</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <img src={darkLogo.url} alt="Playdesc" width={1744} height={480} className="mb-8 h-auto w-48 max-w-full" />
              <h2 className="text-3xl md:text-4xl">{t.roleTitle}</h2>
            </div>
            <div>
              <div className="space-y-5 text-lg text-muted-foreground">
                {t.role.map((p) => <p key={p}>{p}</p>)}
              </div>
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.integrationsLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {integrations.map((n) => (
                  <li key={n} className="rounded-full border border-border px-3 py-1 text-sm">{n}</li>
                ))}
              </ul>
            </div>
          </div>
          <figure className="mt-12">
            <img src={developmentFlow.url} alt={t.developmentAlt} width={1105} height={556} loading="lazy" className="h-auto w-full" />
          </figure>
        </section>

        <section className="border-t border-border py-20 md:py-24" aria-labelledby="playdesc-install">
          <div className="mx-auto max-w-6xl px-6">
            <h2 id="playdesc-install" className="text-3xl md:text-4xl">{t.installTitle}</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.installLead}</p>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {t.installSteps.map(([title, body], i) => (
                <li key={title} className="rounded-xl border border-border p-6">
                  <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-xl">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a href={playdescOffer.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90">
                <Download aria-hidden="true" className="h-4 w-4" />{t.downloadLabel}
              </a>
              <p className="text-sm text-muted-foreground">{t.installNote}</p>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
