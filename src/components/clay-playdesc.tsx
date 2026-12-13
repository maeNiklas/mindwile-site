import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import playdescLogo from '@/assets/playdesc/playdesc-logo-vit.png.asset.json';
import { playdescOffer } from '@/data/playdesc-offer';

const copy = {
  sv: {
    eyebrow: 'Arkitekturen bakom arbetssättet',
    title: 'Mer än Clay.',
    accent: 'En helhet som ni styr.',
    lead: 'Clay är en av byggstenarna. Det verkliga värdet ligger i arkitekturen som kopplar ihop data, signaler, AI och CRM till en sammanhängande process — där ni bestämmer vad som ska hända och följer arbetet hela vägen.',
    included: 'Playdesc ingår utan extra kostnad',
    description: 'Funderar ni på att bygga själva? Börja med det vi redan har utvecklat för att köra Clay och GTM-processer. Vi ger er Playdesc och implementerar plattformen i er egen miljö — en cockpit för hela setupen som ni sedan kan utveckla vidare själva.',
    steps: [
      ['En färdig grund i er egen miljö', 'Ni får vår utvecklade plattform implementerad hos er, med kopplingar till Clay, ert CRM, Claude, OpenAI och andra verktyg. Ni behöver inte börja från noll.'],
      ['Ni håller i styrningen', 'Playdesc samlar underlaget och ger er struktur för prioriteringar, ansvar och uppföljning. Ni väljer nästa steg.'],
      ['Ert GitHub-repository. Er fortsättning.', 'Ni får ett GitHub-repository med koden och tar utvecklingen vidare själva — med exempelvis Claude Code eller genom att koda på egen hand. Anpassa och bygg ut i er egen miljö.'],
    ],
    cta: 'Prata om er setup',
  },
  en: {
    eyebrow: 'The architecture behind the way you work',
    title: 'More than Clay.',
    accent: 'A connected system you control.',
    lead: 'Clay is one of the building blocks. The real value lies in the architecture that connects data, signals, AI and your CRM into one coherent process — where you decide what happens and keep track of the work from start to finish.',
    included: 'Playdesc is included at no extra charge',
    description: 'Thinking about building it yourselves? Start with what we have already developed to run Clay and GTM processes. We give you Playdesc and implement it in your own environment — a cockpit for your entire setup that you can keep developing yourselves.',
    steps: [
      ['A ready-built foundation in your environment', 'You get our platform implemented in your own environment, connected to Clay, your CRM, Claude, OpenAI and other tools. No need to start from scratch.'],
      ['You stay in control', 'Playdesc brings the context together and adds structure for priorities, ownership and follow-up. You choose the next step.'],
      ['Your GitHub repository. Your next chapter.', 'You receive a GitHub repository with the code and take development forward yourselves — with tools such as Claude Code or by writing your own code. Adapt and extend it in your own environment.'],
    ],
    cta: 'Talk about your setup',
  },
};

export function ClayPlaydesc({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const t = copy[lang];
  return (
    <section id="playdesc" aria-labelledby="playdesc-architecture-title" className="border-y border-border bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p className="font-mono text-xs uppercase text-ink-foreground/70">{t.eyebrow}</p>
        <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-12">
          <h2 id="playdesc-architecture-title" className="font-serif text-3xl !font-normal leading-tight tracking-normal md:text-4xl">{t.title}<br /><em>{t.accent}</em></h2>
          <p className="leading-relaxed text-ink-foreground/80">{t.lead}</p>
        </div>
        <div className="mt-10 grid gap-6 border-t border-ink-foreground/20 pt-8 md:grid-cols-2 md:gap-12">
          <div>
            <img src={playdescLogo.url} alt="Playdesc" width={260} height={71} className="h-auto w-64 max-w-full" loading="lazy" />
            <p className="mt-4 text-sm text-ink-foreground/80">{playdescOffer.platformPriceSek === 0 ? t.included : `${playdescOffer.platformPriceSek} SEK`}</p>
          </div>
          <p className="leading-relaxed text-ink-foreground/80">{t.description}</p>
        </div>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {t.steps.map(([title, text], index) => (
            <li key={title} className="border-t border-ink-foreground/20 pt-5">
              <span className="font-mono text-xs text-ink-foreground/60">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-serif text-xl !font-normal tracking-normal">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-foreground/80">{text}</p>
            </li>
          ))}
        </ol>
        <Button asChild size="lg" className="mt-10 h-12 rounded-sm bg-card text-card-foreground hover:bg-card/90"><a href="#prata">{t.cta}<ArrowUpRight /></a></Button>
      </div>
    </section>
  );
}