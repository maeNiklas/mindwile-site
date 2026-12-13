import { useId, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import retendo from '@/assets/clay-customers/retendo.png.asset.json';
import netigate from '@/assets/clay-customers/netigate-logo-new.svg.asset.json';
import traventus from '@/assets/clay-customers/traventus_loggo.png.asset.json';
import univrses from '@/assets/clay-customers/univrses.png.asset.json';
import qliro from '@/assets/clay-customers/qliro.png.asset.json';
import indivd from '@/assets/clay-customers/indivd-logo.png.asset.json';
import blipp from '@/assets/clay-customers/blipp-logo.png.asset.json';
import crmBadge from '@/assets/clay-customers/clay-crm-badge.png.asset.json';
import outboundBadge from '@/assets/clay-customers/clay-outbound-badge.png.asset.json';

const customers = [
  { name: 'Retendo', image: retendo },
  { name: 'Netigate', image: netigate },
  { name: 'Traventus', image: traventus },
  { name: 'Univrses', image: univrses },
  { name: 'Qliro', image: qliro },
  { name: 'Indivd', image: indivd },
  { name: 'Blipp', image: blipp },
];

export function ClayCustomerLogos({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const headingId = useId();
  const [paused, setPaused] = useState(false);
  const label = lang === 'en'
    ? (paused ? 'Resume logo scroll' : 'Pause logo scroll')
    : (paused ? 'Starta logoraden' : 'Pausa logoraden');

  return (
    <section aria-labelledby={headingId} className="!mt-0 border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-7 md:py-9">
        <div className="mb-8 flex flex-col gap-5 rounded-xl border border-border bg-secondary p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Clay University</p>
            <p className="mt-1 font-serif text-2xl text-foreground">{lang === 'en' ? 'Certified since 2024' : 'Certifierad sedan 2024'}</p>
          </div>
          <ul className="flex flex-wrap gap-4">
            {[{ img: crmBadge, name: 'CRM Enrichment Certification' }, { img: outboundBadge, name: 'Outbound Automation Certification' }].map(({ img, name }) => (
              <li key={name} className="flex items-center gap-3 rounded-lg border border-border bg-background py-2 pl-2 pr-4">
                <img src={img.url} alt={name} className="h-14 w-auto" height={56} />
                <span className="max-w-[11rem] text-sm leading-snug text-foreground">{name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p id={headingId} className="text-sm text-muted-foreground">
            {lang === 'en' ? 'A few of the companies we’ve implemented Clay for' : 'Några av bolagen vi har implementerat Clay hos'}
          </p>
          <Button variant="ghost" size="icon" className="customer-logo-control h-8 w-8 shrink-0" aria-label={label} title={label} onClick={() => setPaused(!paused)}>
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </Button>
        </div>
        <div className="customer-logo-window overflow-hidden">
          <div className={`customer-logo-track flex w-max ${paused ? 'customer-logo-paused' : ''}`}>
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="customer-logo-group flex shrink-0 items-center gap-12 pr-12">
                {customers.map(({ name, image }) => (
                  <div key={name} className="flex h-16 w-44 shrink-0 items-center justify-center">
                    <img src={image.url} alt={copy === 0 ? name : ''} className="max-h-11 w-full object-contain" width={176} height={44} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}