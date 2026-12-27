import { Link } from '@tanstack/react-router';
import { Eyebrow } from '@/components/site';
import lightLogo from '@/assets/playdesc/playdesc-logo-light.png.asset.json';

const copy = {
  sv: {
    eyebrow: 'Ingår i leveransen',
    title: 'Ni följer allt i',
    body: 'Playdesc är översikten där ni ser resultatet av det vi bygger. Här samlas signaler, kundhistorik, prioriteringar och nästa steg, så att säljarbetet blir tydligt och går att styra. Vi sätter upp och sköter Playdesc åt er som en del av tjänsten.',
    link: 'Läs mer om Playdesc',
    to: '/playdesc',
  },
  en: {
    eyebrow: 'Included in the service',
    title: 'You follow everything in',
    body: 'Playdesc is the overview where you see the results of what we build. Signals, customer history, priorities and next steps come together in one place, so sales work becomes clear and easy to steer. We set up and run Playdesc for you as part of the service.',
    link: 'Read more about Playdesc',
    to: '/en/playdesc',
  },
} as const;

export function HomePlaydesc({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const t = copy[lang];
  return (
    <section className="bg-ink text-ink-foreground" aria-labelledby="home-playdesc-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <div className="opacity-80 [&_.eyebrow]:!text-ink-foreground [&_.eyebrow]:before:!bg-ink-foreground"><Eyebrow>{t.eyebrow}</Eyebrow></div>
          <h2 id="home-playdesc-heading" className="mt-5 text-4xl">
            {t.title} <span className="sr-only">Playdesc</span>
            <img src={lightLogo.url} alt="" width={1744} height={480} className="ml-1 inline-block h-[1.15em] w-auto align-[-0.25em]" />
          </h2>
          <p className="mt-5 leading-relaxed opacity-80">{t.body}</p>
          <Link to={t.to} className="mt-6 inline-flex items-center gap-2 font-medium text-ink-foreground underline-offset-4 transition-all hover:underline hover:gap-3">
            {t.link} <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="flex items-center justify-center rounded-2xl border border-ink-foreground/20 bg-white/5 p-10">
          <img src={lightLogo.url} alt="Playdesc" width={1744} height={480} loading="lazy" className="h-auto w-64 max-w-full" />
        </div>
      </div>
    </section>
  );
}
