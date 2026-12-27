import { Link } from '@tanstack/react-router';
import { ArrowRight, Database, Radar, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Eyebrow, type Lang } from '@/components/site';

const copy = {
  sv: {
    eyebrow: 'Separat tjänst · GTM Engineers',
    title: 'Vill ni hellre ha kompetensen i ert eget team?',
    lead: 'Då kan ni hyra en GTM Engineer genom oss i stället för att vi bygger åt er. En GTM Engineer omsätter teknologi, AI och data till smartare arbetssätt för försäljning och marknad — från att identifiera affärsmöjligheter till att automatisera förarbete och få nya initiativ att fungera i praktiken.',
    knowledge: 'Det blir också en boost för att sprida kunskapen i er organisation. Genom att bygga tillsammans med ert team och dela metoder och arbetssätt hjälper en GTM Engineer fler att förstå, använda och utveckla det som byggs — så att kompetensen stannar hos er.',
    scope: 'På deltid, heltid eller för ett avgränsat projekt. Mindwile stöttar under uppdraget och ni äger det som byggs.',
    cta: 'Anlita en GTM Engineer',
    consultant: 'Vill du själv arbeta som GTM Engineer?',
    points: [
      { icon: Database, title: 'Teknologi och AI som gör nytta', text: 'Omsätt nya möjligheter i praktiska lösningar som minskar manuellt arbete och stärker försäljning och marknad.' },
      { icon: Radar, title: 'Signaler som ger skäl att ta kontakt', text: 'Fånga relevanta förändringar och prioritera företag med en tydlig ingång till dialog.' },
      { icon: Workflow, title: 'Säljflöden som används i vardagen', text: 'Bygg ihop research, prioritering och uppföljning till ett arbetssätt som avlastar ert team.' },
    ],
  },
  en: {
    eyebrow: 'Separate service · GTM Engineers',
    title: 'Would you rather have the expertise in your own team?',
    lead: 'Then you can hire a GTM Engineer through us instead of having us build for you. A GTM Engineer turns technology, AI and data into smarter ways of working across sales and marketing — from identifying business opportunities to automating groundwork and making new initiatives work in practice.',
    knowledge: 'It also gives knowledge sharing across your organisation a boost. By building alongside your team and sharing methods and ways of working, a GTM Engineer helps more people understand, use and develop what gets built — so the expertise stays with you.',
    scope: 'Part-time, full-time or for a defined project. Mindwile supports the assignment and you own what gets built.',
    cta: 'Hire a GTM Engineer',
    consultant: 'Want to work as a GTM Engineer yourself?',
    points: [
      { icon: Database, title: 'Technology and AI that make a difference', text: 'Turn new possibilities into practical solutions that reduce manual work and strengthen sales and marketing.' },
      { icon: Radar, title: 'Signals that give you a reason to reach out', text: 'Spot relevant changes and prioritise companies with a clear conversation starter.' },
      { icon: Workflow, title: 'Sales workflows your team uses every day', text: 'Connect research, prioritisation and follow-up into a way of working that supports your team.' },
    ],
  },
};

export function HomeGtmEngineers({ lang = 'sv' }: { lang?: Lang }) {
  const t = copy[lang];
  return (
    <section aria-labelledby="home-gtm-engineers-heading" className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr] md:items-center md:py-20">
        <div className="min-w-0">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="home-gtm-engineers-heading" className="mt-5 text-3xl !font-normal md:text-4xl">{t.title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">{t.lead}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{t.knowledge}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{t.scope}</p>
          <Button asChild size="lg" className="mt-8 h-auto min-h-12 whitespace-normal rounded-sm py-3 text-left">
            <Link to={lang === 'en' ? '/en/gtm-engineers' : '/gtm-engineers'}>{t.cta}<ArrowRight aria-hidden /></Link>
          </Button>
          <div className="mt-4">
            <Button asChild variant="link" className="h-auto max-w-full whitespace-normal p-0 text-left">
              <Link to={lang === 'en' ? '/en/gtm-engineers/consultant' : '/gtm-engineers/konsult'}>{t.consultant}<ArrowRight aria-hidden /></Link>
            </Button>
          </div>
        </div>
        <div className="min-w-0 divide-y divide-border border-y border-border md:border-l md:pl-10">
          {t.points.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 py-6">
              <Icon aria-hidden className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-sans text-base !font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}