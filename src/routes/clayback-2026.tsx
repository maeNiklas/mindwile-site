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
const description = '328 active days. 272,628 AI data points. Top 3% of GTM Engineers worldwide on Clay Functions. This was 2026 for Mindwile, Sweden\'s first Clay agency, building in Clay since 2024.';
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
        <span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-current px-3 py-1 text-xs font-black transition hover:scale-[1.03] md:px-4 md:py-1.5 md:text-sm"
          >
            <span aria-hidden>←</span> mindwile.com
          </Link>
        </span>
        <span className="flex justify-center gap-1.5" aria-label={`Part ${index} of ${TOTAL}`} role="img">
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
          <Link to="/en" className="text-xs font-bold underline-offset-4 hover:underline">× Mindwile</Link>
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
      aria-label={`Open the original Clayback image: ${label}`}
      className={`group mt-8 inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}
    >
      <img
        src={src}
        alt={`Original Clayback image: ${label}`}
        width={1920}
        height={height}
        {...(eager ? {} : { loading: 'lazy' as const })}
        className="h-auto w-40 -rotate-2 rounded-lg border-2 border-white shadow-xl transition group-hover:rotate-0 group-hover:scale-105 sm:w-52"
      />
      <span className="text-[10px] font-black uppercase leading-tight tracking-[0.14em]">Original<br />from Clayback</span>
    </a>
  );
}

const stats = [
  ['Clay user since', 'Oct 2024'],
  ['Biggest day', 'Jan 22'],
  ['Active days', '328'],
  ['Rows (companies + people)', '350,333'],
  ['AI data points (workspace)', '272,628'],
  ['Power user', 'Functions'],
] as const;

function ClaybackPage() {
  return (
    <main className="h-dvh snap-y snap-proximity md:snap-mandatory overflow-y-auto overflow-x-hidden">
      {/* 1 — Intro */}
      <Block index={1} className="bg-cb-magenta text-white" chrome="text-cb-lime">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_1fr_0.7fr] lg:gap-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cb-lime">Mindwile · Sweden's first Clay agency</p>
            <h1 className={`${heading} mt-5 text-6xl sm:text-7xl xl:text-8xl`}>Niklas 2026 Clayback</h1>
            <p className="mt-6 max-w-lg text-lg font-semibold leading-snug md:text-xl">
              Niklas 2026 in Clay: the third season of building with Clay since October 2024. A year built on signals, systems and Clay.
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
            <h2 className={`${heading} mt-8 text-5xl text-white md:text-7xl`}>Days in Clay</h2>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-snug md:text-xl">
              328 active days in 2026 — more than 97% of all Clay users worldwide. Every signal, every table, every workflow was built by hand. This isn't luck. It's craft.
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
              Planted in October 2024 — this is Niklas's third season of growth in Clay.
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
            <HalftoneNumber text="272,628" className="w-full max-w-xl" />
            <h2 className={`${heading} mt-8 text-3xl text-white md:text-5xl`}>AI data points Niklas ran through Clay in 2026</h2>
            <p className="mt-6 max-w-xl text-base font-semibold leading-relaxed md:text-lg">
              Across 13 workspaces. Clay Neon was the most used model. This is the scale of a real GTM system — not a handful of leads a week, but a machine that generates hypothesis-driven, verified insights at industrial scale.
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
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cb-lilac">Top 3% · GTM Engineers</p>
            <h2 className={`${heading} mt-4 text-5xl text-cb-lilac md:text-7xl`}>Functions power user</h2>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-snug md:text-xl">
              Niklas is among the top 3 percent of GTM Engineers worldwide who actually build with Clay Functions — the advanced primitive that separates a configurator from an engineer. It's not a shortcut. It's a system, a composition model, a method. That's how Mindwile delivers.
            </p>
            <Original src={functionsShot.url} height={993} label="Functions power user" />
          </div>
        </div>
      </Block>

      {/* 5 — Craft */}
      <Block index={5} className="bg-cb-magenta text-white" chrome="text-cb-lime">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className={`${heading} text-4xl md:text-6xl`}>This is why Mindwile exists</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base font-semibold leading-relaxed md:text-lg">
              <p>Mindwile was built to give Swedish sales organisations access to the new generation of GTM infrastructure. Clay is the heart of it. Signals, data and automation replace spam and guesswork. In 2026 we built sales systems for clients in SaaS, consulting and fintech — all with one thing in common: they want a system that delivers no matter who is working that day.</p>
              <p>Three seasons in Clay, and this year alone 328 days, 272,628 data points and 350,333 company and person rows: Mindwile is Sweden's most experienced Clay partner. And we keep building.</p>
              <p>If you're looking for someone who can design, build and maintain a Clay-powered sales system — from signals and sequences to reporting — this is exactly what we do every day.</p>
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
          <h2 className={`${heading} text-5xl md:text-7xl`}>Want your own Clay year in 2027?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold leading-snug md:text-xl">
            Mindwile helps B2B companies design, build and run Clay-powered sales systems. Book a call and we'll show you how we think — and what a real GTM machine built in Clay looks like.
          </p>
          <div className="mt-10 flex flex-col items-center gap-5">
            <Link to="/en/contact" className="inline-flex items-center gap-2 rounded-full bg-cb-dark px-8 py-4 text-lg font-black text-white transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cb-dark">
              Book a call <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link to="/en/clay" className="text-base font-bold underline underline-offset-4 hover:no-underline">Read more about working with us in Clay</Link>
          </div>
        </div>
      </Block>
    </main>
  );
}
