import { ArrowUpRight, Check, Network, Radar, Users } from 'lucide-react';
import { SiteFooter, SiteHeader, Eyebrow, type Lang } from '@/components/site';
import { Button } from '@/components/ui/button';
import { pxllink } from '@/data/pxllink';
import chatgpt from '@/assets/chatgpt-logo.svg.asset.json';
import claude from '@/assets/claude-logo.svg.asset.json';
import { PxllinkAnimation } from '@/components/pxllink-animation';
import flowSv from '@/assets/pxllink/pxllink-flow-sv-v3.gif.asset.json';
import flowEn from '@/assets/pxllink/pxllink-flow-en-v3.gif.asset.json';
import posterSv from '@/assets/pxllink/pxllink-flow-sv-v3-poster.png.asset.json';
import posterEn from '@/assets/pxllink/pxllink-flow-en-v3-poster.png.asset.json';

export function PxllinkPage({ lang = 'sv' }: { lang?: Lang }) {
  const en = lang === 'en';
  const cta = en ? 'Sign up for pxllink' : 'Skaffa pxllink';
  const steps = en
    ? ['Find relevant people in your LinkedIn network.', 'Check who is already in your CRM — and who is missing.', 'Get missing contact details through Clay.']
    : ['Hitta relevanta personer i ert LinkedIn-nätverk.', 'Se vilka som redan finns i ert CRM — och vilka som saknas.', 'Hämta kontaktuppgifter som saknas via Clay.'];
  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader lang={lang} overlay />
    <main className="!mt-0">
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-32 md:pb-16 md:pt-44">
          <p className="mono text-xs uppercase text-ink-foreground/70">{en ? 'A SaaS service by Mindwile' : 'En SaaS-tjänst från Mindwile'}</p>
          <h1 className="mt-6 text-6xl !font-normal leading-none md:text-8xl">pxllink</h1>
          <h2 className="mt-6 max-w-3xl text-3xl !font-normal leading-tight md:text-4xl">{en ? 'Turn your LinkedIn network into your next business conversation.' : 'Gör ert LinkedIn-nätverk till nästa affärsdialog.'}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/80">{en ? 'Connect your LinkedIn data to ChatGPT or Claude. Find relevant contacts, check your CRM and discover which seller already has a connection at the right company.' : 'Koppla er LinkedIn-data till ChatGPT eller Claude. Hitta relevanta kontakter, stäm av mot ert CRM och se vilken säljare som redan har en ingång på rätt bolag.'}</p>
          <Button asChild size="lg" variant="secondary" className="mt-8 h-12 px-6 text-base"><a href={pxllink.signupUrl} target="_blank" rel="noopener noreferrer">{cta}<ArrowUpRight aria-hidden /></a></Button>
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-ink-foreground/20 pt-6 text-sm text-ink-foreground/80">
            <span>LinkedIn</span><span aria-hidden>→</span><span>pxllink</span><span aria-hidden>→</span><span>ChatGPT / Claude</span>
          </div>
        </div>
      </section>

      <section className="border-b border-border" aria-label={en ? 'pxllink flow' : 'pxllink-flödet'}>
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <PxllinkAnimation lang={lang} src={en ? flowEn.url : flowSv.url} poster={en ? posterEn.url : posterSv.url} />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <Eyebrow>{en ? 'See pxllink in action' : 'Se pxllink i praktiken'}</Eyebrow>
          <h2 className="mt-4 text-3xl !font-normal leading-tight md:text-4xl">{en ? 'From a question to a relevant contact.' : 'Från en fråga till en relevant kontakt.'}</h2>
          <div className="mt-8 aspect-video w-full overflow-hidden rounded-lg bg-muted">
            <iframe className="h-full w-full border-0" src={pxllink.videoUrl} title={en ? 'How to use pxllink' : 'Så använder du pxllink'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" />
          </div>
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{en ? 'See how pxllink connects your LinkedIn data to your AI assistant, helping you explore your network and find a way into your next conversation.' : 'Se hur pxllink kopplar er LinkedIn-data till er AI-assistent så att ni kan utforska nätverket och hitta en väg in till nästa dialog.'}</p>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <Eyebrow>{en ? 'Two ways to use pxllink' : 'Två sätt att använda pxllink'}</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl !font-normal leading-tight md:text-4xl">{en ? 'The right person. The right timing. A way in.' : 'Rätt person. Rätt tillfälle. En väg in.'}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <article className="border-t border-primary/25 pt-6">
              <Users aria-hidden className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-2xl !font-normal">{en ? 'Who should we reach out to now?' : 'Vilka ska vi bearbeta just nu?'}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{en ? 'Ask ChatGPT or Claude which people on LinkedIn are most relevant to reach out to right now. Then connect that answer to the contacts you already have.' : 'Fråga ChatGPT eller Claude vilka personer på LinkedIn som är mest relevanta att bearbeta just nu. Koppla sedan svaret till de kontakter ni redan har.'}</p>
              <ol className="mt-6 space-y-4">{steps.map(step => <li key={step} className="flex items-start gap-3 text-sm leading-relaxed"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{step}</li>)}</ol>
              <blockquote className="mt-7 border-l-2 border-primary pl-4 text-lg italic leading-relaxed">{en ? '“Which of these contacts are missing from our CRM, and can we get their contact details through Clay?”' : '”Vilka av de här kontakterna saknas i vårt CRM, och kan vi få deras kontaktuppgifter från Clay?”'}</blockquote>
            </article>
            <article className="border-t border-primary/25 pt-6">
              <Radar aria-hidden className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-2xl !font-normal">{en ? 'A company sends a signal. Who has a way in?' : 'Ett bolag visar en signal. Vem har en ingång?'}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{en ? 'When a company in your target market (TAM) shows an event that makes it relevant to approach, use pxllink to explore your sales team’s LinkedIn connections.' : 'När ett företag i er målmarknad (TAM) visar en händelse som gör det relevant att bearbeta dem, använd pxllink för att utforska säljteamets LinkedIn-kontakter.'}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{en ? 'Find out which seller has connections at the company. Use that seller’s network to start a dialogue, rather than reaching out without knowing who already knows whom.' : 'Se vilken säljare som har ingångar på företaget. Använd den säljarens nätverk för att få igång en dialog, i stället för att kontakta bolaget utan att veta vem som redan känner vem.'}</p>
              <blockquote className="mt-7 border-l-2 border-primary pl-4 text-lg italic leading-relaxed">{en ? '“This company is showing a relevant signal. Which of our sellers has LinkedIn connections there?”' : '”Det här bolaget visar en relevant signal. Vem av våra säljare har kontakter där på LinkedIn?”'}</blockquote>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="flex flex-wrap items-center gap-6">
            <Network aria-hidden className="h-8 w-8 text-primary" />
            <img src={chatgpt.url} alt="ChatGPT" className="h-8 w-auto max-w-32" />
            <img src={claude.url} alt="Claude" className="h-8 w-auto max-w-32" />
          </div>
          <h2 className="mt-6 max-w-3xl text-3xl !font-normal leading-tight md:text-4xl">{en ? 'Bring your network into the conversation.' : 'Ta med ert nätverk in i samtalet.'}</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{en ? 'pxllink brings your LinkedIn data into ChatGPT or Claude, so your questions can lead to more relevant contacts and business conversations.' : 'pxllink gör er LinkedIn-data tillgänglig i ChatGPT eller Claude, så att era frågor kan leda vidare till mer relevanta kontakter och affärsdialoger.'}</p>
          <Button asChild size="lg" className="mt-7 h-12 px-6 text-base"><a href={pxllink.signupUrl} target="_blank" rel="noopener noreferrer">{cta}<ArrowUpRight aria-hidden /></a></Button>
        </div>
      </section>
    </main>
    <SiteFooter lang={lang} />
  </div>;
}