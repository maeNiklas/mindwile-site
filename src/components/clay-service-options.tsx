import { Layers3, TrendingUp, Settings2 } from 'lucide-react';

const copy = {
  sv: {
    eyebrow: 'Clay med Mindwile',
    heading: 'Tre sätt att få hjälp med Clay.',
    intro: 'Kom igång, ta nästa steg eller låt oss sköta er GTM-maskin. Vi utgår från var ni står idag och hur ni vill arbeta framåt.',
    options: [
      { icon: Layers3, title: 'Onboarding', subtitle: 'För er som vill komma igång.', text: 'Vi hjälper er att välja de första användningsområdena, förbereda er data och koppla ihop Clay med ert CRM och era verktyg. En fungerande grund med tydliga mål och de första skarpa flödena.' },
      { icon: TrendingUp, title: 'Uppgradering', subtitle: 'Från listor och outreach till en GTM-motor.', text: 'Ni använder redan Clay. Vi går igenom er setup och lägger en plan för nästa steg: Claygents, Claude och ChatGPT, audiences och annonsering samt flöden som fångar behovssignaler och återkopplar vid rätt tillfälle.' },
      { icon: Settings2, title: 'Managed Service', subtitle: 'Er maskin. Vi sköter den.', text: 'Vi bygger, driver och utvecklar er GTM-maskin så länge ni vill. Ni äger den, sätter mål och prioriteringar med oss och tar hand om affärsmöjligheterna som den levererar — vi sköter det löpande arbetet.' },
    ],
  },
  en: {
    eyebrow: 'Clay with Mindwile',
    heading: 'Three ways to get help with Clay.',
    intro: 'Get started, take the next step or let us run your GTM machine. We start with where you are today and how you want to work going forward.',
    options: [
      { icon: Layers3, title: 'Onboarding', subtitle: 'For teams ready to get started.', text: 'We help you choose your first use cases, prepare your data and connect Clay with your CRM and tools. A working foundation with clear goals and your first live workflows.' },
      { icon: TrendingUp, title: 'Upgrading', subtitle: 'From lists and outreach to a GTM engine.', text: 'You already use Clay. We review your setup and plan the next steps: Claygents, Claude and ChatGPT, audiences and advertising, plus workflows that capture buying signals and reconnect at the right time.' },
      { icon: Settings2, title: 'Managed Service', subtitle: 'Your machine. We run it.', text: 'We build, run and develop your GTM machine for as long as you want. You own it, set goals and priorities with us and follow up on the opportunities it delivers — we handle the ongoing work.' },
    ],
  },
};

export function ClayServiceOptions({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const content = copy[lang];
  return (
    <section aria-labelledby="clay-service-options-heading" className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p className="font-mono text-xs uppercase text-muted-foreground">{content.eyebrow}</p>
        <h2 id="clay-service-options-heading" className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">{content.heading}</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{content.intro}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {content.options.map(({ icon: Icon, title, subtitle, text }) => (
            <div key={title} className="min-w-0 border-t border-border pt-6">
              <Icon aria-hidden className="h-6 w-6 text-primary" />
              <h3 className="mt-5 font-serif text-2xl !font-normal tracking-normal">{title}</h3>
              <p className="mt-3 text-sm font-medium">{subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}