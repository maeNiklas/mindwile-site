import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, Database, Radar, Workflow, Users, BrainCircuit, RefreshCw } from 'lucide-react';
import { SiteHeader, SiteFooter, ClayWordmark } from '@/components/site';
import { ClayTalkForm } from '@/components/clay-talk-form';
import { Button } from '@/components/ui/button';
import { clayImplementation } from '@/data/clay-implementation';
import { ClayServiceOptions } from '@/components/clay-service-options';
import { ClayCustomerLogos } from '@/components/clay-customer-logos';
import { ClayPlaydesc } from '@/components/clay-playdesc';
import clayArchitecture from '@/assets/clay-architecture-en.png.asset.json';
import functionsIcon from '@/assets/clay-functions.png.asset.json';
import claygentIcon from '@/assets/claygent.png.asset.json';
import workflowsLogo from '@/assets/clay-workflows.png.asset.json';
import claudeIcon from '@/assets/claude-icon.webp.asset.json';
import openaiLogo from '@/assets/openai-logotype.png.asset.json';

export const Route = createFileRoute('/en/clay')({
  head: () => ({
    meta: [
      { title: 'Clay — GTM platform and implementation | Mindwile' },
      { name: 'description', content: 'From Clay onboarding to live GTM workflows in less than three weeks. Mindwile helps you with CRM data, integrations, AI, signals and activation.' },
      { property: 'og:title', content: 'Clay — From data to new business | Mindwile' },
      { property: 'og:description', content: 'More than 50 implementations and around three years of daily work in Clay. See how Mindwile builds your first live workflows.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/en/clay' }],
  }),
  component: ClayPage,
});

const preparation = [
  ['CRM data', 'We review the data structure and data quality in your CRM: what exists, what is missing and what needs to become reliable.'],
  ['Purpose, goals and resources', 'We define what Clay should achieve, how business value will be tracked and who is responsible for the work.'],
  ['Tech architecture', 'We map how Clay connects to your CRM, your AI models and the tools that activate your sales.'],
  ['TAM and ICP', 'We define your total addressable market and ideal customer profile, so the workflows find the right companies and the right people.'],
  ['Scoring', 'We decide how companies, contacts and signals are valued and prioritized based on your reality.'],
  ['Audiences', 'We define audiences for sales and advertising, with shared criteria and data that stays up to date.'],
];

const signalGroups: { title: string; items: [string, string][] }[] = [
  { title: 'External market signals', items: [
    ['Contact changes jobs', 'A former contact changes employer. Clay maps the new company against your ICP. On a match, outreach is activated — the relationship opens the door to a new account.'],
    ['Strategic hire at a TAM company', 'A company in your TAM hires a new CRO or Head of Sales. This person is by definition open to new solutions. Clay triggers personalized outreach.'],
    ['LinkedIn posts about relevant challenges', 'Someone posts about a challenge you solve. Clay captures the post and automatically creates outreach that references exactly what they wrote.'],
    ['Buying intent signals', 'Companies discussing problems you solve leave digital traces. With intent data you identify them before they contact vendors.'],
    ['Industry news and published content', 'A company publishes an article touching your area. Clay identifies it, finds the right decision-maker and creates outreach that links their content to your solution.'],
    ['Website visits', 'Companies visiting your website are identified, mapped against your ICP, and relevant contacts are sourced automatically for outreach.'],
  ] },
  { title: 'Internal CRM signals', items: [
    ['Inactive accounts', 'Accounts with no activity in the last X days trigger an automatic reactivation campaign with personalized content.'],
    ['Stalled deals', 'Deals that have not moved in the pipeline for P days are escalated to the responsible sales manager with a suggested next step.'],
    ['Unanswered proposals', 'Proposals with no reply after A days trigger a predefined follow-up sequence — not a manual email, but an automated workflow.'],
    ['Meetings without follow-up', 'Meetings that have not produced a follow-up activity within 24 hours are automatically flagged to the responsible rep.'],
  ] },
];

const flows = [
  { icon: Users, title: 'Find the next customer', text: 'Find companies in your TAM, assess them against your ICP and identify relevant decision-makers. Give reps a prioritized audience instead of yet another unsorted list.', chain: 'TAM → ICP fit → Decision-makers' },
  { icon: RefreshCw, title: 'A CRM that stays current', text: 'Enrich existing companies and contacts, fill in missing details and capture changes. Write relevant data back to your CRM.', chain: 'CRM → Enrichment → Updated CRM' },
  { icon: Radar, title: 'Signals that become next steps', text: 'Monitor job changes, hiring and relevant company events. Assess each signal against your ICP and notify the right rep when it is time to act.', chain: 'Event → Relevance → Rep' },
  { icon: BrainCircuit, title: 'Research and relevant outreach', text: 'Use Claude or OpenAI for company research, ICP assessment and talking points for a relevant conversation. Connect the output to your LinkedIn automation tool.', chain: 'Research → Message → Activation' },
  { icon: Workflow, title: 'Prioritize inbound leads', text: 'Enrich a demo form or a new contact, assess relevance and route it to the right person with useful context.', chain: 'Form → Scoring → Routing' },
  { icon: Database, title: 'Audiences that follow the market', text: 'Build and update audiences from your ICP, current signals and CRM data. Let sales and marketing work the same prioritized accounts.', chain: 'ICP + Signals → Audience → Channel' },
];

function ClayPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="Clay" lang="en" overlay />
      <main className="!mt-0">
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-32 md:pb-16 md:pt-40">
            <div className="flex flex-wrap items-center gap-5">
              <span className="rounded-sm bg-card px-4 py-3"><ClayWordmark className="!h-9 md:!h-11" /></span>
              <p className="font-mono text-xs uppercase tracking-normal text-ink-foreground/75">Onboarding · Upgrading · Managed Service</p>
            </div>
            <h1 className="mt-8 max-w-4xl font-serif text-4xl !font-normal leading-tight tracking-normal sm:text-5xl md:text-6xl">Clay.<br /><em>The right customers. The right timing. More sales opportunities.</em></h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">You get a GTM engine that finds relevant companies, captures signals of need and prepares you for your next customer conversation — with less manual research and a CRM that stays current.</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink-foreground/75">We deliver workflows, integrations and AI support tailored to your sales process. We help you get started, upgrade what you have or run your engine for as long as you want.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-12 rounded-sm bg-card text-card-foreground hover:bg-card/90"><a href="#prata">Talk to us about Clay <ArrowUpRight /></a></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-sm border-ink-foreground/40 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"><a href="#floden">See workflows we can build <ArrowRight /></a></Button>
            </div>
          </div>
        </section>

        <ClayCustomerLogos lang="en" />

        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
            <div><p className="font-serif text-4xl !font-normal tracking-normal">≈ {clayImplementation.experienceYearsApprox} years</p><p className="mt-3 text-sm text-muted-foreground">We have worked in Clay every day.</p></div>
            <div className="border-border sm:border-l sm:pl-8"><p className="font-serif text-4xl !font-normal tracking-normal">More than {clayImplementation.implementationsMoreThan}</p><p className="mt-3 text-sm text-muted-foreground">Implementations for different companies.</p></div>
            {clayImplementation.officialStockholmHost && <div className="border-border sm:border-l sm:pl-8"><p className="font-serif text-2xl !font-normal tracking-normal">Clay Club Stockholm</p><p className="mt-3 text-sm text-muted-foreground">We run the official club as host for Clay.com.</p><Link to="/en/clay-club-stockholm" className="mt-3 inline-flex items-center gap-2 text-sm underline underline-offset-4">Meet us at Clay Club <ArrowUpRight className="h-4 w-4" /></Link></div>}
          </div>
        </section>

        <ClayServiceOptions lang="en" />

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <h2 className="font-serif text-3xl !font-normal leading-tight tracking-normal md:text-4xl">Not another tool.<br /><em>The hub of your GTM work.</em></h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground"><p>Clay connects data collection, enrichment, AI and signal monitoring. The platform helps you understand which companies to target, why they are relevant and when it is the right moment to reach out.</p><p>We turn the possibilities into working workflows in your environment. Your CRM stays — Clay makes the information more useful and connects it to action.</p></div>
          </div>
          <img src={clayArchitecture.url} alt="Clay as the hub between market data, signals, CRM, AI and activation in sales and marketing channels." className="mt-10 h-auto w-full rounded-sm border border-border" loading="lazy" />
        </section>

        <ClayPlaydesc lang="en" />

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1fr_2fr] md:items-center">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">From decision to live</p><p className="mt-4 font-serif text-4xl !font-normal tracking-normal">Less than {clayImplementation.firstLiveFlowsWeeksLessThan} weeks.</p></div>
            <div><h2 className="font-serif text-3xl !font-normal tracking-normal">The first live workflows that generate ROI.</h2><p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">With our help on the implementation, you go from decision to up and running in less than three weeks. We start with the workflows that create business value for you and build from there.</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase text-muted-foreground">01 · Preparation</p>
          <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">The right foundation before we build.</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Good workflows don't start with a table. They start with clear goals, usable data and a shared picture of which customers you want to win.</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{preparation.map(([title, text]) => <div key={title} className="border-t border-border pt-5"><h3 className="font-serif text-2xl !font-normal tracking-normal">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}</div>
        </section>

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">02 · Onboarding in Clay</p><h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">We connect<br /><em>your setup.</em></h2><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">We configure Clay and the integrations around it, so data can be collected, assessed and used in your daily sales work.</p></div>
            <ul className="divide-y divide-border border-y border-border">{[
              ['Data collection in Clay', 'Configuration of tables, data sources and enrichment based on your prioritized workflows.'],
              ['CRM integration', 'Connections to pull existing data and write relevant details back.'],
              ['Claude and OpenAI', 'Connecting AI models for research, assessment, scoring and messaging.'],
              ['LinkedIn automation', 'Connection to your LinkedIn automation tool to activate selected audiences.'],
            ].map(([title, text]) => <li key={title} className="flex gap-4 py-5"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden /><div><h3 className="font-sans text-base !font-semibold tracking-normal">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></li>)}</ul>
          </div>
        </section>

        <section id="floden" className="mx-auto max-w-6xl scroll-mt-32 px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase text-muted-foreground">03 · Workflows and signal detection</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal tracking-normal md:text-4xl">What should Clay do for you?</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Here are examples of workflows we can set up. Together we choose where to start based on your goals, your data and where the business value is greatest.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{flows.map(({ icon: Icon, title, text, chain }) => <article key={title} className="flex flex-col rounded-sm border border-border p-6"><Icon className="h-6 w-6 text-primary" aria-hidden /><h3 className="mt-5 font-serif text-2xl !font-normal leading-tight tracking-normal">{title}</h3><p className="mb-6 mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p><p className="mt-auto border-t border-border pt-4 font-mono text-xs leading-relaxed text-primary">{chain}</p></article>)}</div>
        </section>

        <section id="crm-washing-machine" className="border-t border-border bg-secondary/40">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">04 · First in place</p><h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">CRM Washing Machine</h2></div>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>One of the first and most important things we set up is cleaning the data in your CRM. We check which people still hold the same job and who has moved to a new company, and assess whether they are in your TAM and relevant to contact.</p>
              <p>We also set up enrichment of companies and contacts. It runs first in bulk on existing data and then continuously, so CRM quality holds over time.</p>
            </div>
          </div>
        </section>

        <section id="signaler" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase text-muted-foreground">05 · Signal detection</p>
          <h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal tracking-normal md:text-4xl">Signals that become business</h2>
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
            <p className="font-mono text-xs uppercase text-muted-foreground">06 · Functions & Claygents</p>
            <h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal italic tracking-normal md:text-5xl">Reusable building blocks for your entire GTM</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">Build once – use everywhere. Functions and Claygents become your own routines that both workflows and AI models can call.</p>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <article className="group rounded-sm border border-border bg-background shadow-sm p-8 transition-colors hover:border-primary">
                <div className="flex items-center justify-between"><img src={functionsIcon.url} alt="Clay Functions icon" className="h-12 w-12 object-contain" /><span className="font-mono text-xs text-muted-foreground">A</span></div>
                <h3 className="mt-6 font-serif text-2xl !font-normal tracking-normal md:text-3xl">Building functions</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">A function is a task performed in a predefined way, for example reviewing a company's attributes and status to determine whether it is the right company to target. The function is then called from different workflows and can also be called from any AI model such as ChatGPT or Claude.</p>
                <div className="mt-6 flex flex-wrap gap-2">{['Qualification', 'Scoring', 'ICP match'].map((t) => <span key={t} className="rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] uppercase text-muted-foreground">{t}</span>)}</div>
              </article>
              <article className="group rounded-sm border border-border bg-background shadow-sm p-8 transition-colors hover:border-primary">
                <div className="flex items-center justify-between"><img src={claygentIcon.url} alt="Claygent icon" className="h-12 w-12 object-contain" /><span className="font-mono text-xs text-muted-foreground">B</span></div>
                <h3 className="mt-6 font-serif text-2xl !font-normal tracking-normal md:text-3xl">Building Claygents</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">A Claygent is Clay's built-in agent. Agents can do everything from searching the web for information about a company to creating outreach based on the recipient's company and its attributes – matched against the sender's offer and values – and writing tailored messages.</p>
                <div className="mt-6 flex flex-wrap gap-2">{['Web research', 'LinkedIn', 'Email', 'Call prep'].map((t) => <span key={t} className="rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] uppercase text-muted-foreground">{t}</span>)}</div>
              </article>
            </div>

            <div className="mt-16">
              <h3 className="text-center font-mono text-xs uppercase tracking-wide text-muted-foreground">Called as routines, skills or predefined workflows from</h3>
              <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
                <div aria-hidden className="absolute left-[16%] right-[16%] top-1/2 hidden h-px bg-border sm:block" />
                {[
                  { name: 'Clay Workflows', icon: <img src={workflowsLogo.url} alt="Clay Workflows logo" className="h-12 w-12 object-contain" /> },
                  { name: 'Claude', icon: <img src={claudeIcon.url} alt="Claude logo" className="h-12 w-12 object-contain" /> },
                  { name: 'OpenAI', icon: <img src={openaiLogo.url} alt="OpenAI logo" className="h-12 w-12 object-contain" /> },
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
          <div id="prata" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-6 py-16 md:py-20 lg:grid-cols-2"><div><p className="font-mono text-xs uppercase text-ink-foreground/70">Clay with Mindwile</p><h2 className="mt-4 max-w-3xl font-serif text-3xl !font-normal tracking-normal md:text-4xl">From curious about Clay<br /><em>to creating new business.</em></h2><p className="mt-5 max-w-2xl leading-relaxed text-ink-foreground/80">Tell us about your sales process and what you want to achieve. We'll discuss which workflows are most relevant and what it takes to get started.</p></div><ClayTalkForm lang="en" /></div>
        </section>
        <section className="relative overflow-hidden border-t border-primary-foreground/10 bg-primary text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:40px_40px]" />
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary-foreground/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 md:grid-cols-[1fr_auto] md:py-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-primary-foreground/60">GTM Studio · One2One</p>
              <h2 className="mt-3 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Want to build it <em>yourselves?</em></h2>
              <p className="mt-4 max-w-xl text-lg font-medium text-primary-foreground md:text-xl">Get a kickstart with our guidance – join our GTM Studio.</p>
            </div>
            <Link to="/en/gtm-studio" className="group inline-flex items-center gap-4 rounded-sm bg-primary-foreground py-2 pl-6 pr-2 text-sm font-medium text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">Read more about GTM Studio<span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-transform group-hover:translate-x-1"><ArrowRight className="h-4 w-4" /></span></Link>
          </div>
        </section>
      </main>
      <SiteFooter lang="en" />
    </div>
  );
}
