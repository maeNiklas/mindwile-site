import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Check, Clock3, Layers3, MessageSquare, Settings2 } from 'lucide-react';
import { SiteHeader, SiteFooter, ClayWordmark } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { clayCourse } from '@/data/clay-course';
import clayArkitektur from '@/assets/clay-architecture-en.png.asset.json';
import claudeLogo from '@/assets/claude-logo.svg.asset.json';
import chatgptLogo from '@/assets/chatgpt-logo.svg.asset.json';
import { gtmStudioConsultationEn as gtmStudioConsultation, gtmStudioMonthlySessionHours } from '@/data/gtm-studio-consultation';

export const Route = createFileRoute('/en/gtm-studio')({
  head: () => ({
    meta: [
      { title: 'GTM Studio — What would you start with in Clay? | Mindwile' },
      { name: 'description', content: 'Book a free 30-minute consultation with Niklas. Choose a first use case in Clay and your next step with personal coaching in GTM Studio.' },
      { property: 'og:title', content: 'GTM Studio — What would you start with in Clay? | Mindwile' },
      { property: 'og:description', content: 'A free review of where you are today, a prioritised use case and a recommendation for your next step in Clay.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:url', content: 'https://mindwile.com/en/gtm-studio' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/en/gtm-studio' }],
  }),
  component: ClayPage,
});

const phaseTitles: Record<number, string> = { 7: 'Within one week', 30: 'Within one month', 60: 'Within two months' };
const itemText: Record<string, string> = {
  technology: 'Configuring the technology: Clay, Heyreach and any adjustments in your CRM.',
  tam: 'We define and source your entire total addressable market.',
  'crm-enrichment': 'We enrich new and existing CRM data with relevant information.',
  'crm-signals': 'We check which companies and contacts in your CRM are still current and whether new signals have appeared.',
  'job-changes': 'We check which contacts remain in the same job and who has moved to a new relevant company.',
  'weekly-agent': 'We set up an agent that every week finds new relevant companies to target, enriches them based on your ICP and problem statement, and identifies relevant decision-makers.',
  'relevance-agents': 'We set up an agent structure that determines whether a company is relevant to target.',
  'outreach-angle': 'We configure an agent structure that identifies which angle the outreach should take.',
  'communication-agents': 'We configure an agent structure that writes the messages to recipients.',
  'manual-ai': 'We configure your chosen AI model — Claude or OpenAI — for manual work.',
  monitoring: 'We configure workflows and agents that monitor companies and events at them for continued dialogue.',
  'inbound-routing': 'Enrichment, scoring and routing of people who fill in demo request forms and similar.',
  'activation-signals': 'Signal configuration: identifying and configuring relevant signals for activation.',
  notifications: 'Notifications: we configure how SDRs, reps and others are informed about events that need manual attention or continued monitoring.',
  audiences: 'We configure audiences so you can advertise more effectively.',
};
const detailText: Record<string, string> = {
  'Berika företag med ICP-fit, research och underlag för SDR.': 'Enrich companies with ICP fit, research and SDR briefs.',
  'Berika företag med relevanta kontaktpersoner och kontaktuppgifter.': 'Enrich companies with relevant contacts and contact details.',
  'Berika kontakter med företagsresearch, ICP-fit och kontaktuppgifter.': 'Enrich contacts with company research, ICP fit and contact details.',
};
const priceEn = new Intl.NumberFormat('en-US').format(clayCourse.monthlyPriceSek);


function ClayPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="GTM Studio" lang="en" overlay />
      <main className="!mt-0">
        <section className="bg-ink text-ink-foreground relative overflow-hidden">
          <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
          <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16">
            <div className="flex flex-wrap items-center gap-5">
              <span className="font-mono text-xs uppercase">GTM Studio · One2One with Mindwile</span>
            </div>
            <h1 className="mt-8 max-w-4xl font-serif !font-normal text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-normal">
              What would you start with in Clay?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">
              {gtmStudioConsultation.promise}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg" className="min-h-12 h-auto whitespace-normal rounded-sm bg-card py-3 text-foreground hover:bg-card/90">
                <a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">{gtmStudioConsultation.cta} <ArrowUpRight aria-hidden /></a>
              </Button>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-foreground/80">30 minutes with Niklas. You do not need Clay or any preparation. Afterwards, you decide whether to move forward.</p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-foreground/80">GTM Studio is personal coaching: you build in your own environment with our guidance. The consultation is free and separate from the subscription.</p>
          </div>
        </section>

        <section aria-label="What you take away from the consultation" className="border-b border-border">
          <ul className="mx-auto grid max-w-6xl gap-6 px-6 py-8 md:grid-cols-3">
            {gtmStudioConsultation.outcomes.map(outcome => <li key={outcome} className="flex gap-3 text-sm leading-relaxed"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{outcome}</li>)}
          </ul>
        </section>

        <section id="boka-genomgang" aria-labelledby="booking-heading" className="scroll-mt-28 border-b border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <div className="mb-8 grid gap-8 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs uppercase text-muted-foreground">Free consultation · {gtmStudioConsultation.minutes} minutes</p>
                <h2 id="booking-heading" className="mt-4 font-serif text-3xl !font-normal md:text-4xl">{gtmStudioConsultation.cta}</h2>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{gtmStudioConsultation.promise}</p>
              </div>
              <div>
                <ul className="space-y-4">{gtmStudioConsultation.outcomes.map(outcome => <li key={outcome} className="flex gap-3 text-sm leading-relaxed"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{outcome}</li>)}</ul>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">You do not need Clay or any preparation. Afterwards, you decide whether to move forward.</p>
              </div>
            </div>
            <Button asChild size="lg" className="min-h-12 h-auto whitespace-normal rounded-sm py-3">
              <a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">Open the booking calendar <ArrowUpRight aria-hidden /></a>
            </Button>
          </div>
        </section>

        <section className="border-b border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase text-muted-foreground">If you want to move forward · Coaching in GTM Studio</p>
              <h2 className="mt-5 font-serif !font-normal text-3xl md:text-4xl tracking-normal">Two ways forward.<br /><em>We start where you are.</em></h2>
            </div>
            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-2 md:gap-12">
              <div>
                <p className="font-mono text-xs uppercase text-muted-foreground">01 · Get started with Clay</p>
                <h3 className="mt-4 font-serif !font-normal text-3xl tracking-normal">Onboarding</h3>
                <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">For those who want to get started with Clay and lay a solid foundation. Together, we review your current setup, tools and GTM work. We look at what works, where you get stuck and what you need to start creating new business.</p>
              </div>
              <div className="border-t border-border pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
                <p className="font-mono text-xs uppercase text-muted-foreground">02 · Take the next step with Clay</p>
                <h3 className="mt-4 font-serif !font-normal text-3xl tracking-normal">Upgrading</h3>
                <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">For those already using Clay who want to move from lists and outreach to a full-scale GTM engine. We review your existing workflows and plan the next step — with Claygents, AI, audiences, advertising and signal-driven reconnects.</p>
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-5">
                <p className="shrink-0 font-serif !font-normal text-4xl">SEK {gtmStudioConsultation.priceSek}</p>
                <div className="border-l border-border pl-5"><p className="font-sans font-medium">The first consultation is free.</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">We choose the next step together before you decide on the subscription.</p></div>
              </div>
              <Button asChild size="lg" className="min-h-12 h-auto shrink-0 whitespace-normal rounded-sm py-3"><a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">{gtmStudioConsultation.cta} <ArrowUpRight aria-hidden className="shrink-0" /></a></Button>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-primary-foreground/10 bg-primary text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:40px_40px]" />
          <div className="relative mx-auto max-w-6xl px-6 py-14 md:py-16 grid gap-7 sm:grid-cols-3">
            <div><div className="font-serif !font-normal text-3xl">SEK {priceEn}</div><p className="mt-2 text-sm text-primary-foreground/70">Per month{clayCourse.priceExcludesVat ? ' · excl. VAT' : ''}</p></div>
            <div className="sm:border-l sm:border-primary-foreground/20 sm:pl-8"><div className="font-serif !font-normal text-3xl">{clayCourse.sessionsPerMonth} × {clayCourse.sessionMinutes} minutes</div><p className="mt-2 text-sm text-primary-foreground/70">Personal sessions every month</p></div>
            <div className="sm:border-l sm:border-primary-foreground/20 sm:pl-8"><div className="font-serif !font-normal text-3xl">Slack between sessions</div><p className="mt-2 text-sm text-primary-foreground/70">Access to us at all times</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl border-b border-border pb-10">
            <h2 className="font-serif text-3xl !font-normal md:text-4xl">What do you need to do yourselves?</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">You build yourselves with personal guidance, templates, joint work and help via Slack. Appoint someone on your team who can work on the setup between sessions.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{clayCourse.sessionsPerMonth} sessions of {clayCourse.sessionMinutes} minutes total {gtmStudioMonthlySessionHours.toLocaleString('en-GB')} hours per month together with us. Work beyond the sessions depends on your chosen workflows and current setup. We agree on it during the free consultation.</p>
          </div>
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">What is included</p><h2 className="mt-5 font-serif !font-normal text-3xl md:text-4xl leading-tight tracking-normal">Not just a course.<br />Help with what you actually build.</h2><p className="mt-5 text-muted-foreground leading-relaxed">You do not have to translate generic course modules into your day-to-day work on your own. We work together on your setup and the questions that arise along the way.</p></div>
            <div className="divide-y divide-border border-y border-border">
              {[
                { icon: Clock3, title: 'Three personal sessions per month', text: '90 minutes per session to go through questions, work together and take the next step in your Clay setup.' },
                { icon: MessageSquare, title: 'Slack — also between sessions', text: 'Access to us via Slack at all times. Ask questions and share what you are working on between sessions.' },
                { icon: Layers3, title: 'Templates to start from', text: 'You get templates to help you get started that we can adapt together to your GTM work.' },
                { icon: Settings2, title: 'Your setup, reviewed together', text: 'We review Clay and related tools in your environment so you understand how the pieces fit together.' },
                ...(clayCourse.communityIncluded ? [{ icon: Layers3, title: 'Community and Swedish use cases', text: 'Access to Mindwile’s Clay community and library of Swedish use cases as inspiration for your own work.' }] : []),
              ].map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-5 py-6"><Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden /><div><h3 className="font-sans !font-semibold text-base tracking-normal">{title}</h3><p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="font-mono text-xs uppercase text-muted-foreground">What you get — step by step</p>
            <Tabs defaultValue="onboarding" className="mt-7">
              <TabsList aria-label="Choose your path in GTM Studio" className="grid h-12 w-full max-w-sm grid-cols-2 rounded-sm bg-secondary p-1">
                <TabsTrigger value="onboarding" className="h-10 rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">Onboarding</TabsTrigger>
                <TabsTrigger value="upgrading" className="h-10 rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">Upgrading</TabsTrigger>
              </TabsList>
              <TabsContent value="onboarding" className="mt-8">
                <h2 className="max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">From configured technology to agents that drive the work forward.</h2>
                <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">For those who want to get started with Clay. We start with the technology, audience and your CRM data. Then we build agent structures for relevant outreach, signal monitoring and continued dialogue.</p>
                <div className="mt-10 grid gap-10 md:grid-cols-3">
                  {clayCourse.deliveryPlan.map(phase => <div key={phase.deadlineDays} className="border-t border-border pt-6">
                    <h3 className="font-serif !font-normal text-2xl tracking-normal">{phaseTitles[phase.deadlineDays] ?? phase.title}</h3>
                    <ul className="mt-6 space-y-5">{phase.items.map(item => <li key={item.id} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><div>{itemText[item.id] ?? item.text}{'details' in item && <ul className="mt-3 list-disc space-y-2 pl-4">{item.details.map(detail => <li key={detail}>{detailText[detail] ?? detail}</li>)}</ul>}</div></li>)}</ul>
                  </div>)}
                </div>
              </TabsContent>
              <TabsContent value="upgrading" className="mt-8">
                <h2 className="max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">From lists and outreach<br />to a <em>GTM engine.</em></h2>
                <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">For those who have used Clay for a while and want to take the next step. Together, we connect research, audiences, signals and activation into a way of working that creates new business opportunities — not just more lists.</p>
                <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
                  {[
                    { number: '01', title: 'Where are you today?', text: 'We review your Clay tables, outreach workflows, data sources and CRM. What already works, where do you get stuck and which opportunities are you not yet making the most of?' },
                    { number: '02', title: 'A plan for the next step', text: 'We create a joint plan based on your services, audiences and business goals. We prioritise what to build, in which order and how the pieces should fit together.' },
                    { number: '03', title: 'Claygents & AI across the organisation', text: 'We build Claygents for research and assessment and connect Claude and ChatGPT to your workflows. Company research, relevance assessment and sales briefs become available to more people across your organisation.' },
                    { number: '04', title: 'Audiences & ads', text: 'We build audiences based on the right companies, roles and needs. These audiences are used in advertising and updated as new data and signals change who you want to reach.' },
                    { number: '05', title: 'Reconnects at the right time', text: 'We build workflows that identify when to reconnect with previous contacts. Earlier conversations, changes and new signals determine when the next contact should happen and what it should be about.' },
                    { number: '06', title: 'Signals that reveal needs', text: 'We build workflows that listen for events that may trigger a need for your services — such as hiring, leadership changes, expansion or new initiatives. Relevant signals lead to research, a notification or the next step in the conversation.' },
                  ].map(step => <div key={step.number} className="border-t border-border pt-6">
                    <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
                    <h3 className="mt-4 font-serif !font-normal text-2xl tracking-normal md:min-h-16">{step.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>)}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="font-mono text-xs uppercase text-muted-foreground">Tools we use</p>
            <h2 className="mt-5 max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">Understand the tools. Connect the work.</h2>
            <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">We use Clay together with Claude or ChatGPT. Clay collects and enriches data and captures signals. Claude or ChatGPT helps with research, assessment and communication — based on your audience and GTM work.</p>
            <div className="mt-9 grid gap-8 sm:grid-cols-3 border-y border-border py-8">
              <div className="flex h-14 items-center"><ClayWordmark className="!h-10 max-w-full object-contain" /></div>
              <div className="flex h-14 items-center gap-4"><img src={claudeLogo.url} alt="Claude logo" className="h-10 w-10 shrink-0" /><span className="text-2xl font-medium">Claude</span></div>
              <div className="flex h-14 items-center gap-4"><img src={chatgptLogo.url} alt="ChatGPT logo" className="h-10 w-10 shrink-0" /><span className="text-2xl font-medium">ChatGPT</span></div>
            </div>
            <img src={clayArkitektur.url} alt="Clay connects market data, signals and CRM with enrichment, AI and activation in your channels." className="mt-9 w-full h-auto rounded-sm border border-border" loading="lazy" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase text-muted-foreground">After three months</p>
          <h2 className="mt-5 max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">Not just knowledge of Clay.<br />A GTM method to work by.</h2>
          <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">The goal is to know why every table and column exists, which companies are worth your time and what the next step is. When your boss asks what Clay delivers, you can show how signals lead to meetings and business opportunities.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ['01', 'The right companies, not more lists', 'A hand-picked top-20 list to work with next week, with clear reasons why each company is relevant.'],
              ['02', 'Signals you can act on', 'When a notification lands in Slack, it should mean something. You can explain why a company is relevant right now without talking about the number of data sources.'],
              ['03', 'A clear way forward', 'You know what you can do, where you need support and how to proceed in months 4–6. Mindwile remains available as a sparring partner.'],
            ].map(([number, title, text]) => <div key={number} className="border-t border-border pt-5"><span className="font-mono text-xs text-muted-foreground">{number}</span><h3 className="mt-4 font-serif !font-normal text-2xl tracking-normal">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
          </div>
        </section>

        <section className="border-t border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 grid gap-10 md:grid-cols-2">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">GTM Studio · The subscription</p><h2 className="mt-5 font-serif !font-normal text-3xl md:text-4xl tracking-normal">Start with a free consultation.</h2><p className="mt-5 max-w-md text-muted-foreground leading-relaxed">30 minutes with Niklas to choose a concrete use case and see what you need. Afterwards, you decide whether personal coaching in GTM Studio is the right next step.</p><Button asChild size="lg" className="mt-7 min-h-12 h-auto whitespace-normal rounded-sm py-3"><a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">{gtmStudioConsultation.cta} <ArrowUpRight aria-hidden /></a></Button></div>
            <div className="border-l border-border pl-6 md:pl-10"><p className="font-serif text-4xl !font-normal">SEK {priceEn} <span className="font-sans text-base text-muted-foreground">/ month</span></p><p className="mt-3 text-sm text-muted-foreground">{clayCourse.priceExcludesVat ? 'Excluding VAT. ' : ''}{clayCourse.commitmentMonths === 0 ? 'No commitment period.' : ''}</p><ul className="mt-7 space-y-4 text-sm">{[`${clayCourse.sessionsPerMonth} sessions of ${clayCourse.sessionMinutes} minutes per month`, 'Tillgång till oss via Slack hela tiden', 'Templates included', 'Joint review of your setup', ...(clayCourse.communityIncluded ? ['Clay community and Swedish use cases'] : [])].map(item => <li key={item} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />{item}</li>)}</ul>{clayCourse.customerOwnsClayLicense && <p className="mt-6 text-sm leading-relaxed text-muted-foreground">You own your Clay licence. The licence cost is charged separately.</p>}</div>
          </div>
        </section>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
