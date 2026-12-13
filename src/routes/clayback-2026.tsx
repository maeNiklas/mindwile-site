import type { ReactNode } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { ClayWordmark } from '@/components/site';
import introShot from '@/assets/clayback/intro.webp.asset.json';
import daysShot from '@/assets/clayback/days.webp.asset.json';
import datapointsShot from '@/assets/clayback/datapoints.webp.asset.json';
import functionsShot from '@/assets/clayback/functions.webp.asset.json';
import posterShot from '@/assets/clayback/poster.webp.asset.json';
import { DotBloom, DotRing, DotRobot, DotSpiral, DotTapestry, HalftoneNumber } from '@/components/clayback-graphics';

const title = 'Niklas 2026 Clayback — Mindwile';
const description = '328 aktiva dagar. 272 628 AI-datapunkter. Top 3 % av världens GTM Engineers på Clay Functions. Så såg Mindwiles första år som Sveriges Clay-byrå ut.';
const url = 'https://mindwile.com/clayback-2026';
const shareImage = 'https://mindwile.com/og-clayback-2026.png';

export const Route = createFileRoute('/clayback-2026')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: url },
      { property: 'og:image', content: shareImage },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: shareImage },
    ],
    links: [
      { rel: 'canonical', href: url },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@800;900&display=swap' },
    ],
  }),
  component: ClaybackPage,
});

const TOTAL = 6;
const heading = '!font-sans !font-black tracking-tight leading-[0.95]';

function Block({ index, className, chrome, darkGround = false, children }: { index: number; className: string; chrome: string; darkGround?: boolean; children: ReactNode }) {
  return (
    <section className={`relative flex min-h-dvh snap-start flex-col overflow-hidden font-sans ${className}`}>
      <div className={`grid grid-cols-3 items-center px-5 pt-5 text-sm font-black md:px-10 md:pt-7 md:text-base ${chrome}`}>
        <span>Clayback</span>
        <span className="flex justify-center gap-1.5" aria-label={`Del ${index} av ${TOTAL}`} role="img">
          {Array.from({ length: TOTAL }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full bg-current ${i + 1 === index ? 'w-6' : 'w-1.5 opacity-40'}`} />
          ))}
        </span>
        <span className="text-right">2026</span>
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-10 md:px-10 md:py-12">{children}</div>
      <div className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 pb-5 text-[10px] font-bold uppercase tracking-[0.18em] md:px-10 md:pb-7 ${chrome}`}>
        <span className="flex items-center gap-2 normal-case tracking-normal">
          <span className={darkGround ? 'rounded-md bg-white px-1.5 py-1 leading-none' : 'leading-none'}><ClayWordmark className="!h-5" /></span>
          <Link to="/" className="text-xs font-bold underline-offset-4 hover:underline">× Mindwile</Link>
        </span>
        <span className="text-center">{index < TOTAL ? 'Scroll to keep growing' : 'Clayback 2026'}</span>
        <span className="hidden justify-end gap-4 sm:flex" aria-hidden="true">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-current" />Motion on</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-current" />Sound on</span>
        </span>
      </div>
    </section>
  );
}

function Original({ src, height, label, eager = false, className = '' }: { src: string; height: number; label: string; eager?: boolean; className?: string }) {
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Öppna originalbilden från Clayback: ${label}`}
      className={`group mt-8 inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}
    >
      <img
        src={src}
        alt={`Originalbild från Clayback: ${label}`}
        width={1920}
        height={height}
        {...(eager ? {} : { loading: 'lazy' as const })}
        className="h-auto w-40 -rotate-2 rounded-lg border-2 border-white shadow-xl transition group-hover:rotate-0 group-hover:scale-105 sm:w-52"
      />
      <span className="text-[10px] font-black uppercase leading-tight tracking-[0.14em]">Original<br />från Clayback</span>
    </a>
  );
}

const stats = [
  ['Clay-användare sedan', 'Oct 2024'],
  ['Största dagen', 'Jan 22'],
  ['Aktiva dagar', '328'],
  ['Rader (företag + personer)', '350 333'],
  ['AI-datapunkter (workspace)', '272 628'],
  ['Power user', 'Functions'],
] as const;

function ClaybackPage() {
  return (
    <main className="h-dvh snap-y snap-proximity md:snap-mandatory overflow-y-auto overflow-x-hidden">
      {/* 1 — Intro */}
      <Block index={1} className="bg-cb-magenta text-white" chrome="text-cb-lime">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_1fr_0.7fr] lg:gap-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cb-lime">Mindwile · Sveriges första Clay-byrå</p>
            <h1 className={`${heading} mt-5 text-6xl sm:text-7xl xl:text-8xl`}>Niklas 2026 Clayback</h1>
            <p className="mt-6 max-w-lg text-lg font-semibold leading-snug md:text-xl">
              Så såg Mindwiles första år som Sveriges Clay-byrå ut. Ett år byggt på signaler, system och Clay.
            </p>
            <Original src={introShot.url} height={992} label="Niklas's 2026 Clayback" eager className="text-cb-lime" />
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[26rem] text-cb-lime">
            <div className="cb-spin h-full w-full"><DotSpiral className="h-full w-full" /></div>
            <div className="absolute inset-0 grid place-items-center">
              <span className="rounded-full bg-cb-lime px-3 py-1.5 text-center text-[10px] font-black uppercase leading-tight tracking-[0.12em] text-cb-dark">
                GTME<br />Specimen N° 146405
              </span>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-1">
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-cb-lime">{label}</dt>
                <dd className="mt-1 text-2xl font-black leading-none md:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Block>

      {/* 2 — 328 days */}
      <Block index={2} className="bg-cb-rust text-cb-blush" chrome="text-cb-blush">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          <div>
            <HalftoneNumber text="328" backdrop className="w-full max-w-md" />
            <h2 className={`${heading} mt-8 text-5xl text-white md:text-7xl`}>Dagar i Clay</h2>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-snug md:text-xl">
              328 aktiva dagar under 2026 — mer än 97 % av alla Clay-användare globalt. Varje signal, varje tabell, varje workflow byggdes manuellt. Det här är inte tur. Det är hantverk.
            </p>
            <Original src={daysShot.url} height={992} label="328 Days of Clay" />
          </div>
          <div className="flex flex-col items-center">
            <div className="cb-pulse relative aspect-square w-full max-w-[22rem]" aria-hidden="true">
              <div className="cb-spin-fast absolute inset-0"><DotRing count={44} radius={45} size={2.1} className="h-full w-full" /></div>
              <div className="cb-spin-reverse absolute inset-0"><DotRing count={30} radius={32} size={2.7} className="h-full w-full text-white" /></div>
              <div className="cb-spin-fast absolute inset-0"><DotRing count={16} radius={18} size={3.3} className="h-full w-full" /></div>
            </div>
            <p className="mt-8 max-w-sm text-center text-base font-black leading-snug text-white md:text-lg">
              Planterat i oktober 2024 — det här är Niklas tredje säsong av tillväxt i Clay.
            </p>
          </div>
        </div>
      </Block>

      {/* 3 — AI data points */}
      <Block index={3} className="bg-cb-dark text-cb-sky" chrome="text-cb-sky" darkGround>
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <DotRobot className="mx-auto w-full max-w-[26rem]" />
          </div>
          <div className="order-1 lg:order-2">
            <HalftoneNumber text="272 628" className="w-full max-w-xl" />
            <h2 className={`${heading} mt-8 text-3xl text-white md:text-5xl`}>AI-datapunkter som Niklas körde genom Clay under 2026</h2>
            <p className="mt-6 max-w-xl text-base font-semibold leading-relaxed md:text-lg">
              Över 13 workspace. Clay Neon var den mest använda modellen. Det här är omfattningen på ett riktigt GTM-system — inte en handfull leads i veckan utan ett maskineri som genererar hypotetiserade, verifierade insikter i industriell skala.
            </p>
            <Original src={datapointsShot.url} height={993} label="272,628 AI datapoints found" />
          </div>
        </div>
      </Block>

      {/* 4 — Functions power user */}
      <Block index={4} className="bg-cb-orange text-cb-dark" chrome="text-cb-lilac">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 text-cb-lilac lg:order-1">
            <div className="cb-spin mx-auto aspect-square w-full max-w-[27rem]"><DotBloom className="h-full w-full" /></div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cb-lilac">Top 3 % · GTM Engineers</p>
            <h2 className={`${heading} mt-4 text-5xl text-cb-lilac md:text-7xl`}>Functions power user</h2>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-snug md:text-xl">
              Niklas tillhör de översta 3 procenten GTM Engineers i världen som faktiskt bygger med Clay Functions — den avancerade primitiven som skiljer en konfigurator från en ingenjör. Det är inte en genväg. Det är ett system, en kompositionsmodell, en metod. Det är så Mindwile levererar.
            </p>
            <Original src={functionsShot.url} height={993} label="Functions power user" />
          </div>
        </div>
      </Block>

      {/* 5 — Craft */}
      <Block index={5} className="bg-cb-magenta text-white" chrome="text-cb-lime">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className={`${heading} text-4xl md:text-6xl`}>Det är därför Mindwile finns</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base font-semibold leading-relaxed md:text-lg">
              <p>Mindwile byggdes för att Sveriges säljorganisationer ska få tillgång till den nya generationens GTM-infrastruktur. Clay är hjärtat. Signaler, data och automatisering ersätter spam och gissningar. Under 2026 byggde vi säljsystem åt kunder inom SaaS, konsult och fintech — alla med en gemensam nämnare: de vill ha ett system som levererar oavsett vem som jobbar den dagen.</p>
              <p>328 dagar, 272 628 datapunkter och 350 333 företags-/personrader senare är Mindwile Sveriges mest erfarna Clay-partner. Och vi är precis i början.</p>
              <p>Letar du efter någon som kan designa, bygga och underhålla ett Clay-drivet säljsystem — från signaler och sekvenser till rapportering — så är det precis det här vi gör varje dag.</p>
            </div>
            <Original src={posterShot.url} height={991} label="Share your growth story" className="text-cb-lime" />
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm rotate-2 overflow-hidden rounded-3xl bg-cb-dark p-6 text-cb-lime shadow-2xl">
            <DotTapestry cols={32} rows={40} className="absolute inset-0 h-full w-full text-cb-magenta opacity-70" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between text-xs font-black uppercase tracking-[0.14em]">
                <span>Clayback 2026</span>
                <span>GTME 146405</span>
              </div>
              <HalftoneNumber text="328" className="w-full" />
              <div className="flex items-end justify-between gap-3">
                <span className="text-2xl font-black leading-none text-white">Niklas<br />Gustavsson</span>
                <span className="text-[10px] font-bold tracking-wide text-cb-blush">clayback.clay.com</span>
              </div>
            </div>
          </div>
        </div>
      </Block>

      {/* 6 — CTA */}
      <Block index={6} className="bg-cb-lime text-cb-dark" chrome="text-cb-dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={`${heading} text-5xl md:text-7xl`}>Vill du ha ditt eget Clay-år 2027?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold leading-snug md:text-xl">
            Mindwile hjälper svenska B2B-bolag att designa, bygga och drifta Clay- och HubSpot-drivna säljsystem. Boka ett samtal så visar vi hur vi tänker — och hur ett riktigt GTM-maskineri ser ut byggt i Clay.
          </p>
          <div className="mt-10 flex flex-col items-center gap-5">
            <Link to="/boka" className="inline-flex items-center gap-2 rounded-full bg-cb-dark px-8 py-4 text-lg font-black text-white transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cb-dark">
              Boka ett samtal <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link to="/clay" className="text-base font-bold underline underline-offset-4 hover:no-underline">Läs mer om Shape Clay-paketet</Link>
          </div>
        </div>
      </Block>
    </main>
  );
}
