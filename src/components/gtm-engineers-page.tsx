import { Link } from '@tanstack/react-router';
import { ArrowRight, Check } from 'lucide-react';
import { gtmEngineerPaths } from '@/lib/gtm-engineer-schema';
import { SiteFooter, SiteHeader } from '@/components/site';


const copy = {
  sv: {
    eyebrow: 'Separat tjänst · GTM Engineers',
    title: 'Anlita en GTM Engineer',
    lead: 'Hyr in en erfaren GTM Engineer som bygger era säljflöden i Clay, kopplar dem till ert CRM och ser till att säljarna vet vilka företag de ska kontakta och varför just nu. Ni kan ta in konsulten på deltid, heltid eller för ett avgränsat projekt. Mindwile stöttar under uppdraget och ni äger det som byggs.',
    ctaCompany: 'Jag vill hyra en GTM Engineer',
    ctaConsultant: 'Jag vill bli konsult',
    whatTitle: 'Vad gör en GTM Engineer?',
    whatLead: 'En GTM Engineer bygger maskinen bakom försäljningen. Rollen sitter mellan sälj, marknad och teknik och gör att rätt säljare pratar med rätt bolag vid rätt tillfälle.',
    whatItems: [
      ['Målgrupp och data', 'Bygger listor över rätt bolag och personer och håller datan korrekt.'],
      ['Signaler', 'Bevakar rekryteringar, investeringar, rollbyten och besök som visar att det är läge att höra av sig.'],
      ['Automatisering', 'Kopplar ihop Clay, CRM och AI så att grovjobbet sker av sig självt.'],
      ['CRM i ordning', 'Ser till att CRM speglar verkligheten och att inget faller mellan stolarna.'],
      ['Utskick med kvalitet', 'Tar fram personliga underlag och sekvenser som säljarna granskar och skickar.'],
      ['Uppföljning', 'Mäter vad som fungerar och förbättrar flödena löpande.'],
    ],
    companyEyebrow: 'För bolag',
    companyTitle: 'Hyr en GTM Engineer – GTM-kompetens utan att rekrytera',
    companyLead: 'Att rekrytera rätt kompetens tar månader, och rollen är ny för de flesta. Med en konsult kommer ni igång direkt och kan skala upp eller ned när behoven ändras.',
    companyPoints: [
      'Igång på veckor, inte månader',
      'Heltid, deltid eller ett avgränsat projekt',
      'Erfarenhet från över 30 Clay-implementationer i ryggen',
      'Stöd från Mindwiles team och arbetssätt, inte en ensam konsult',
      'Allt byggs i er egen miljö och stannar hos er',
    ],
    companyCta: 'Berätta vad ni behöver',
    consultantEyebrow: 'För konsulter',
    consultantTitle: 'Bli GTM Engineer-konsult hos spännande bolag',
    consultantLead: 'Är du redan GTM Engineer, eller kommer du från sälj, marknad, RevOps eller data och vill ta nästa steg? Vi hjälper dig in på uppdrag där du får bygga på riktigt.',
    consultantPoints: [
      'Uppdrag hos bolag som vill växa',
      'Utbildning i Clay, Playdesc och våra beprövade flöden',
      'Ett nätverk av andra GTM Engineers att bolla med',
      'Vi sköter försäljningen av uppdragen, du fokuserar på jobbet',
      'Passar både frilansare och dig som vill bli anställd konsult',
    ],
    consultantCta: 'Anmäl ditt intresse',
    howTitle: 'Så går det till',
    howCompany: 'För bolag',
    howConsultant: 'För konsulter',
    stepsCompany: [
      ['Samtal', 'Vi går igenom era mål, verktyg och vad som behöver byggas.'],
      ['Matchning', 'Vi föreslår en GTM Engineer med rätt erfarenhet.'],
      ['Start', 'Konsulten kommer igång med stöd från Mindwile.'],
    ],
    stepsConsultant: [
      ['Intresse', 'Berätta om din bakgrund och vad du vill göra.'],
      ['Intro', 'Vi lär känna varandra och går igenom våra arbetssätt och verktyg.'],
      ['Uppdrag', 'Vi matchar dig med ett bolag som passar.'],
    ],
    finalTitle: 'Redo att ta in en GTM Engineer?',
    finalLead: 'Hör av dig så tar vi ett första samtal om vad ni behöver och hur en GTM Engineer kan hjälpa er.',
    subjectCompany: 'Hyra GTM Engineer',
    subjectConsultant: 'Bli GTM Engineer-konsult',
  },
  en: {
    eyebrow: 'Separate service · GTM Engineers',
    title: 'The right GTM Engineer. In place when you need one.',
    lead: 'We match companies that need to build or run their sales workflows with experienced GTM Engineers — consultants who know Clay, CRM, data and AI, trained in how we work at Mindwile.',
    ctaCompany: 'I want to hire a GTM Engineer',
    ctaConsultant: 'I want to become a consultant',
    whatTitle: 'What does a GTM Engineer do?',
    whatLead: 'A GTM Engineer builds the engine behind sales. The role sits between sales, marketing and technology and makes sure the right seller talks to the right company at the right moment.',
    whatItems: [
      ['Audience and data', 'Builds lists of the right companies and people and keeps the data accurate.'],
      ['Signals', 'Tracks hires, funding, role changes and visits that show it is time to reach out.'],
      ['Automation', 'Connects Clay, CRM and AI so the groundwork happens by itself.'],
      ['A tidy CRM', 'Makes sure the CRM reflects reality and nothing falls through the cracks.'],
      ['Quality outreach', 'Prepares personal briefs and sequences that sellers review and send.'],
      ['Follow-up', 'Measures what works and keeps improving the workflows.'],
    ],
    companyEyebrow: 'For companies',
    companyTitle: 'Hire a GTM Engineer – GTM expertise without recruiting',
    companyLead: 'Recruiting the right skills takes months, and the role is new to most. With a consultant you get started right away and can scale up or down as needs change.',
    companyPoints: [
      'Up and running in weeks, not months',
      'Full-time, part-time or a defined project',
      'Backed by experience from more than 30 Clay implementations',
      "Support from Mindwile's team and methods, not a lone consultant",
      'Everything is built in your own environment and stays with you',
    ],
    companyCta: 'Tell us what you need',
    consultantEyebrow: 'For consultants',
    consultantTitle: 'Become a GTM Engineer consultant at exciting companies',
    consultantLead: 'Already a GTM Engineer, or coming from sales, marketing, RevOps or data and ready for the next step? We help you into assignments where you get to build for real.',
    consultantPoints: [
      'Assignments at companies that want to grow',
      'Training in Clay, Playdesc and our proven workflows',
      'A network of other GTM Engineers to work things through with',
      'We sell the assignments, you focus on the work',
      'Suits both freelancers and those who want to be employed consultants',
    ],
    consultantCta: 'Register your interest',
    howTitle: 'How it works',
    howCompany: 'For companies',
    howConsultant: 'For consultants',
    stepsCompany: [
      ['Conversation', 'We go through your goals, tools and what needs to be built.'],
      ['Matching', 'We propose a GTM Engineer with the right experience.'],
      ['Start', 'The consultant gets going with support from Mindwile.'],
    ],
    stepsConsultant: [
      ['Interest', 'Tell us about your background and what you want to do.'],
      ['Intro', 'We get to know each other and walk through our methods and tools.'],
      ['Assignment', 'We match you with a company that fits.'],
    ],
    finalTitle: 'Ready to bring in a GTM Engineer?',
    finalLead: 'Get in touch for a first conversation about what you need and how a GTM Engineer can help.',
    subjectCompany: 'Hire a GTM Engineer',
    subjectConsultant: 'Become a GTM Engineer consultant',
  },
};


function Points({ items, iconClass = 'text-primary' }: { items: string[]; iconClass?: string }) {
  return (
    <ul className="mt-8 space-y-3">
      {items.map((p) => (
        <li key={p} className="flex gap-3"><Check aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${iconClass}`} /><span>{p}</span></li>
      ))}
    </ul>
  );
}

function Steps({ label, steps }: { label: string; steps: string[][] }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <ol className="mt-6 space-y-6">
        {steps.map(([h, b], i) => (
          <li key={h} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
            <span className="font-mono text-sm text-primary">0{i + 1}</span>
            <div><p className="font-medium">{h}</p><p className="mt-1 text-muted-foreground">{b}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function GtmEngineersPage({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const t = copy[lang];
  const btn = 'inline-flex items-center gap-2 rounded-md px-6 py-3 font-medium transition-opacity hover:opacity-90';
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang={lang} overlay />
      <main lang={lang} className="!mt-0 flex-1">
        <section className="!mt-0 relative flex min-h-[60svh] items-center overflow-hidden bg-ink text-ink-foreground" aria-labelledby="gtm-engineers-title">
          <div aria-hidden="true" className="hero-sway sample-hero-streak absolute -inset-[10%] blur-2xl" />
          <div aria-hidden="true" className="sample-hero-lines absolute inset-0 opacity-40" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">{t.eyebrow}</p>
            <h1 id="gtm-engineers-title" className="mt-4 max-w-5xl text-3xl !font-normal leading-[1.02] sm:text-4xl md:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg opacity-80 md:text-xl">{t.lead}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to={gtmEngineerPaths.company[lang]} className={`${btn} bg-ink-foreground text-ink`}>{t.ctaCompany}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <h2 className="text-3xl md:text-4xl">{t.whatTitle}</h2>
            <p className="text-lg text-muted-foreground">{t.whatLead}</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {t.whatItems.map(([h, b]) => (
              <div key={h} className="bg-background p-6"><p className="font-medium">{h}</p><p className="mt-2 text-muted-foreground">{b}</p></div>
            ))}
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-24">
            <article id="for-bolag" className="scroll-mt-24 flex flex-col rounded-xl bg-ink p-8 text-ink-foreground md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">{t.companyEyebrow}</p>
              <h2 className="mt-4 text-2xl md:text-3xl">{t.companyTitle}</h2>
              <p className="mt-4 opacity-80">{t.companyLead}</p>
              <Points items={t.companyPoints} iconClass="text-ink-foreground" />
              <Link to={gtmEngineerPaths.company[lang]} className={`${btn} mt-10 self-start bg-ink-foreground text-ink`}>{t.companyCta}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </article>
            <div className="md:pt-4">
              <h2 className="text-3xl md:text-4xl">{t.howTitle}</h2>
              <div className="mt-8"><Steps label={t.howCompany} steps={t.stepsCompany} /></div>
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
            <h2 className="text-3xl md:text-4xl">{t.finalTitle}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.finalLead}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to={gtmEngineerPaths.company[lang]} className={`${btn} bg-primary text-primary-foreground`}>{t.ctaCompany}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

export function GtmConsultantPage({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const t = copy[lang];
  const btn = 'inline-flex items-center gap-2 rounded-md px-6 py-3 font-medium transition-opacity hover:opacity-90';
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang={lang} overlay />
      <main lang={lang} className="!mt-0 flex-1">
        <section className="!mt-0 relative flex min-h-[50svh] items-center overflow-hidden bg-ink text-ink-foreground" aria-labelledby="gtm-consultant-title">
          <div aria-hidden="true" className="hero-sway sample-hero-streak absolute -inset-[10%] blur-2xl" />
          <div aria-hidden="true" className="sample-hero-lines absolute inset-0 opacity-40" />
          <div className="relative mx-auto w-full max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">{t.consultantEyebrow}</p>
            <h1 id="gtm-consultant-title" className="mt-4 max-w-4xl text-3xl !font-normal leading-[1.05] sm:text-4xl md:text-6xl">{t.consultantTitle}</h1>
            <p className="mt-6 max-w-2xl text-lg opacity-80 md:text-xl">{t.consultantLead}</p>
            <div className="mt-10">
              <Link to={gtmEngineerPaths.consultant[lang]} className={`${btn} bg-ink-foreground text-ink`}>{t.consultantCta}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="text-3xl md:text-4xl">{lang === 'en' ? 'What you get' : 'Det här får du'}</h2>
            <Points items={t.consultantPoints} />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">{t.howTitle}</h2>
            <div className="mt-8"><Steps label={t.howConsultant} steps={t.stepsConsultant} /></div>
            <Link to={gtmEngineerPaths.consultant[lang]} className={`${btn} mt-10 bg-primary text-primary-foreground`}>{t.consultantCta}<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
