import { SiteFooter, SiteHeader, Eyebrow } from '@/components/site';
import { SampleSignup } from '@/components/sample-signup';
import { sampleCompanyCount } from '@/lib/sample-schema';
import { Building2, Radar, MessageSquare } from 'lucide-react';

export function SamplePage({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const en = lang === 'en';
  const items = en ? [
    { icon: Building2, title: 'Relevant companies', text: 'Ten company examples that may match the services you sell.' },
    { icon: Radar, title: 'Intents and signals', text: 'Data that points to possible needs, with context explaining why a company may be relevant right now.' },
    { icon: MessageSquare, title: 'A starting point for a conversation', text: 'A basis for deciding whom to contact and what could be worth discussing.' },
  ] : [
    { icon: Building2, title: 'Relevanta företag', text: 'Tio exempel på bolag som kan matcha de tjänster ni säljer.' },
    { icon: Radar, title: 'Intents och signaler', text: 'Data som pekar på möjliga behov, med sammanhang som förklarar varför bolaget kan vara relevant just nu.' },
    { icon: MessageSquare, title: 'En ingång till kunddialogen', text: 'Ett underlag för att bedöma vem ni ska kontakta och vad som kan vara värt att prata om.' },
  ];
  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader lang={lang} overlay />
    <main className="!mt-0">
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway sample-hero-streak" />
        <div aria-hidden className="absolute inset-0 opacity-40 sample-hero-lines" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-14 pt-32 md:pb-16 md:pt-44">
          <p className="mono text-[11px] uppercase text-ink-foreground/80">{en ? 'A sample of your next business opportunities' : 'Ett smakprov på era nästa affärsmöjligheter'}</p>
          <h1 className="mt-8 max-w-4xl text-3xl leading-tight !font-normal sm:text-4xl md:text-6xl">{en ? <>Get {sampleCompanyCount} company examples with <em>intents and signals.</em></> : <>Få {sampleCompanyCount} exempel på bolag med <em>intents och signaler.</em></>}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">{en ? 'Which companies might need your services right now? Sign up for a sample of companies, possible needs and relevant signals — a starting point for your next client conversation.' : 'Vilka företag kan behöva era tjänster just nu? Anmäl dig för ett smakprov på bolag, möjliga behov och relevanta signaler — som en ingång till nästa kunddialog.'}</p>
          <SampleSignup lang={lang} />
        </div>
      </section>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <Eyebrow>{en ? 'What the sample shows' : 'Det här visar smakprovet'}</Eyebrow>
          <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-16">
            <h2 className="text-3xl leading-tight !font-normal md:text-4xl">{en ? 'Insights already — before we know your company fully.' : 'Insikter redan nu — innan vi känner er fullt ut.'}</h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>{en ? 'We do not yet know your company, your offering or your best customers fully. Even so, we can generate insights by combining company information, intents and signals to find companies that may be relevant to your services right now.' : 'Vi känner ännu inte ert bolag, ert erbjudande eller era bästa kunder fullt ut. Ändå kan vi generera insikter genom att sammanföra företagsinformation, intents och signaler och hitta bolag som kan vara relevanta för era tjänster just nu.'}</p>
              <p>{en ? 'The sample is a first taste. When we know your company fully and get access to more data about you — your customers, deals and what you deliver best — the research becomes far more precise and valuable.' : 'Smakprovet är en första försmak. När vi känner ert bolag fullt ut och får tillgång till mer data om er — era kunder, affärer och vad ni levererar bäst — blir researchen betydligt träffsäkrare och mer värdefull.'}</p>
            </div>
          </div>
          <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
            {items.map(({ icon: Icon, title, text }) => <div key={title}><Icon aria-hidden className="h-6 w-6 text-primary" /><h3 className="mt-4 text-xl !font-normal">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
          </div>
        </div>
      </section>
    </main>
    <SiteFooter lang={lang} />
  </div>;
}