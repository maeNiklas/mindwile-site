import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Eyebrow, type Lang } from '@/components/site';

const copy = {
  sv: {
    eyebrow: 'Separat tjänst · GTM Engineers',
    title: 'Vill ni hellre ha kompetensen i ert eget team?',
    lead: 'Då kan ni hyra en GTM Engineer som bygger tillsammans med ert team — på deltid, heltid eller i ett projekt. Kompetensen stannar hos er och Mindwile stöttar under uppdraget.',
    cta: 'Anlita en GTM Engineer',
  },
  en: {
    eyebrow: 'Separate service · GTM Engineers',
    title: 'Would you rather have the expertise in your own team?',
    lead: 'Then you can hire a GTM Engineer who builds alongside your team — part-time, full-time or on a project. The expertise stays with you, and Mindwile supports the assignment.',
    cta: 'Hire a GTM Engineer',
  },
};

export function HomeGtmEngineers({ lang = 'sv' }: { lang?: Lang }) {
  const t = copy[lang];
  return (
    <section aria-labelledby="home-gtm-engineers-heading" className="border-y border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8 px-6 py-14 md:py-16">
        <div className="min-w-0 max-w-2xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="home-gtm-engineers-heading" className="mt-5 text-3xl !font-normal md:text-4xl">{t.title}</h2>
          <p className="mt-5 text-lg leading-relaxed">{t.lead}</p>
        </div>
        <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-sm py-3 text-left">
          <Link to={lang === 'en' ? '/en/gtm-engineers' : '/gtm-engineers'}>{t.cta}<ArrowRight aria-hidden /></Link>
        </Button>
      </div>
    </section>
  );
}
