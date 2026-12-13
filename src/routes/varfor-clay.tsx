import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { SiteHeader, SiteFooter, ClayWordmark } from '@/components/site';
import { Button } from '@/components/ui/button';
import claudeIcon from '@/assets/claude-icon.webp.asset.json';

const title = 'Varför Clay när jag kan Claude? | Mindwile';
const description = 'Anthropic själva använder Clay i sin go-to-market-stack. Så fungerar Clay och Claude tillsammans – data möter intelligens.';

export const Route = createFileRoute('/varfor-clay')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'article' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/varfor-clay' }],
  }),
  component: VarforClayPage,
});

const B = ({ children }: { children: React.ReactNode }) => <strong className="font-semibold text-foreground">{children}</strong>;
const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`font-mono text-xs uppercase tracking-normal ${light ? 'text-ink-foreground/70' : 'text-muted-foreground'}`}>{children}</p>
);

const reasons = [
  { t: 'Claude saknar egen B2B-databas', p: 'En AI-modell kan bara söka på det öppna internet — det räcker inte för seriös B2B-försäljning. Verifierade jobbmejl, direktnummer, exakta intäkter och tech-stacks ligger bakom betalväggar hos specialiserade datamäklare.', k: 'Vattenfallsberikning:', n: 'Via Clay får Anthropic tillgång till 100+ dataleverantörer i ett enda avtal — Clay testar leverantör efter leverantör tills rätt uppgift hittas.' },
  { t: '"Köp före bygg" sparar ingenjörstid', p: 'För ett AI-bolag i extrem tillväxt är ingenjörstid den dyraste resursen. Anthropic vill att utvecklarna bygger bättre AI-modeller — inte underhåller integrationsskript mot Salesforce, LinkedIn och databas-API:er.', k: 'Drift och underhåll:', n: 'API:er ändras ständigt och pipelines går sönder. Med Clay outsourcas hela det tekniska underhållet till en färdig plattform.' },
  { t: 'Visuell överblick och samarbete', p: 'Kod som körs i en terminal av en enskild utvecklare skapar flaskhalsar i en säljorganisation. I Clays kalkylbladsliknande gränssnitt ser hela GTM-teamet exakt varför ett lead fått en viss poäng och vilka regler som styr flödet.', k: 'Snabba justeringar:', n: 'Teamet ändrar urvalskriterier eller lägger till en ny datakälla på några minuter — utan att be en utvecklare skriva om kod.' },
];

const stack = [
  ['LeanData', 'Routing'], ['Gong', 'Samtal'], ['Jira', 'Ärenden'], ['Fin by Intercom', 'Support'], ['Clay', 'Berikning'],
  ['Ironclad', 'Avtal'], ['Gmail', 'Mail'], ['Snowflake', 'Datalager'],
];

const journey = [
  ['Clay', 'Lead berikat'], ['LeanData', 'Routat'], ['Salesforce', 'Opps skapade & flyttade framåt'],
  ['Gong', 'Samtalscoaching'], ['Ironclad', 'Avtalshantering'], ['Slack', 'Closed-won delat'],
];

const together = [
  { e: 'Arbetsfördelning', t: 'Data möter intelligens', b: <><B>Clay</B> är dammsugaren och rörmokeriet — kopplar 100+ datakällor, tvättar dubbletter, synkar CRM. <B>Claude</B> är analytikern och skribenten — läser texter, drar slutsatser och formulerar budskap.</> },
  { e: 'Skala', t: 'Djupare analys på tusentals bolag', b: <>Istället för att filtrera på branschkoder kan Claude läsa ett företags hemsida och svara på <B>komplexa frågor</B> — "säljer bolaget mjukvara till sjukvården och expanderar utomlands?" — på tusentals bolag parallellt.</> },
  { e: 'Ton', t: 'Personligt — utan AI-klyschor', b: <>Clay matar Claude med <B>färska datapunkter</B> — som att bolaget precis anställt en säljchef. Claude har då konkreta krokar att bygga budskapet kring, och skriver som en påläst kollega snarare än en säljrobot.</> },
  { e: 'Integration', t: 'Samarbete åt båda hållen (MCP)', b: <><B>Claude inuti Clay</B> driver massflöden där tusentals leads berikas. <B>Clay inuti Claude (via MCP)</B> låter en säljare hämta färsk bolagsdata inför ett möte — på några sekunder.</> },
];

const process = [
  ['1. Hitta målgrupp', 'Hämtar bolag och beslutsfattare från 100+ källor.', 'Tolkar hemsidor och avgör om bolaget passar er profil.', 'En träffsäker lista utan manuellt letande.'],
  ['2. Research', 'Skrapar nyheter, jobbannonser och tech-stack.', 'Sammanfattar insikter och identifierar köpsignaler.', 'Djup kundförståelse på några sekunder.'],
  ['3. Kontakt', 'Håller koll på mejladresser och synkar CRM.', 'Skriver personliga utkast baserat på insikterna.', 'Högre svarsfrekvens, mindre handpåläggning.'],
];

function VarforClayPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader overlay />
      <main className="!mt-0">
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 pb-14 pt-32 md:pb-20 md:pt-40">
            <Eyebrow light>Det vanligaste motargumentet</Eyebrow>
            <h1 className="mt-6 max-w-4xl font-serif text-4xl !font-normal leading-tight tracking-normal sm:text-5xl md:text-6xl">Varför behöver jag Clay<br /><em>när jag kan göra allt i Claude?</em></h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">Ett av de kortaste svaren: <strong className="font-semibold text-ink-foreground">Anthropic själva använder Clay</strong> i sin go-to-market-stack. Inte ens de bygger allt med Claude Code — de köper Clay, Salesforce, Gong och Intercom.</p>
            <div className="mt-10 max-w-2xl border-l-2 border-signal pl-5">
              <Eyebrow light>Verklighetscheck</Eyebrow>
              <p className="mt-2 font-serif text-xl !font-normal leading-snug md:text-2xl">Om världens främsta AI-bolag inte bygger sin säljdata med Claude Code — varför ska du?</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2 md:py-20">
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-8 shadow-xs">
            <div className="flex h-14 items-center"><ClayWordmark className="!h-10" /></div>
            <Eyebrow>Vad är Clay?</Eyebrow>
            <p className="leading-relaxed text-muted-foreground">En plattform som på bara några år förändrat marknads- och säljprocesser för B2B-företag. Clay används främst av <B>GTM- och RevOps-team</B> för att hitta data om företag och beslutsfattare.</p>
            <p className="leading-relaxed text-muted-foreground">Med integrationer mot <B>150+ datakällor</B>, normalisering och inbyggd kvalitetskontroll är Clay det marknadsledande verktyget för data sourcing och enrichment i B2B.</p>
            <p className="mt-auto rounded-md bg-secondary px-4 py-3 text-sm font-medium">Fungerar som ett <strong>intelligent datalager</strong> mellan datakällor, AI-modeller och ditt CRM.</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-8 shadow-xs">
            <div className="flex h-14 items-center gap-3"><img src={claudeIcon.url} alt="" className="h-10 w-10" /><span className="font-serif text-3xl !font-normal">Claude</span></div>
            <Eyebrow>Vad är Claude?</Eyebrow>
            <p className="leading-relaxed text-muted-foreground">En AI-assistent och en serie stora språkmodeller från <B>Anthropic</B>. Claude kan användas för en mängd saker — från att generera text och analysera innehåll till att bygga avancerade system i Claude Code.</p>
            <p className="leading-relaxed text-muted-foreground">I Clay finns de ledande AI-modellerna — Claude, ChatGPT m.fl. — <B>inbyggda</B>. Du väljer modell baserat på vilken uppgift som ska utföras.</p>
            <p className="mt-auto rounded-md bg-signal/10 px-4 py-3 text-sm font-medium">Fantastisk på <strong>språk, resonemang och kod</strong> — men har ingen egen B2B-databas.</p>
          </div>
        </section>

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <Eyebrow>Så här tänker Anthropic</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Varför använder Anthropic Clay?</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Claude är <B>hjärnan</B> — en språkmodell utan tillgång till stängd företagsdata. Clay är <B>rörmokeriet</B> — infrastrukturen som köper in och synkar den datan. Även om Anthropics ingenjörer enkelt kunde koda egna verktyg med Claude Code, väljer de bort det.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {reasons.map((r, i) => (
                <div key={r.t} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-mono text-sm text-primary-foreground">{i + 1}</span>
                  <h3 className="font-serif text-xl !font-normal">{r.t}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{r.p}</p>
                  <p className="mt-auto border-t border-border pt-4 text-sm leading-relaxed"><strong>{r.k}</strong> {r.n}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <Eyebrow>Anthropics säljstack</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Vi byggde på det som <em>redan fungerar</em>.</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Så här ser Anthropics faktiska GTM-stack ut — <B>Salesforce</B> som source of truth, <B>Claude</B> som arbetar mellan verktygen, och <B>Clay</B> som berikningslager.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1.2fr_1fr] md:items-center">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1">{stack.slice(0, 4).map(([n, r]) => <StackTile key={n} n={n} r={r} />)}</div>
            <div className="grid gap-3">
              <div className="rounded-lg bg-ink p-6 text-center text-ink-foreground"><p className="font-serif text-2xl !font-normal">Salesforce</p><p className="mt-1 font-mono text-xs uppercase text-ink-foreground/70">System of record</p></div>
              <div className="rounded-lg border-2 border-signal bg-card p-6 text-center"><p className="font-serif text-2xl !font-normal">Claude</p><p className="mt-1 text-sm text-muted-foreground">Gör arbetet mellan verktygen</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1">{stack.slice(4).map(([n, r]) => <StackTile key={n} n={n} r={r} highlight={n === 'Clay'} />)}</div>
          </div>
        </section>

        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <Eyebrow light>Ett lead genom stacken</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Ett lead. Sex verktyg. <em>Claude</em> bär det hela vägen.</h2>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {journey.map(([n, s], i) => (
                <li key={n} className="rounded-lg border border-ink-foreground/15 p-4">
                  <p className="font-mono text-xs text-ink-foreground/60">0{i + 1}</p>
                  <p className="mt-2 font-serif text-lg !font-normal">{n}</p>
                  <p className="mt-1 text-sm text-ink-foreground/75">{s}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-ink-foreground/15 pt-5 text-sm text-ink-foreground/80"><strong className="text-ink-foreground">Claude</strong> läser, skriver och överlämnar i varje steg via connectors</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div className="rounded-lg border border-border bg-card p-6 shadow-xs">
            <p className="font-mono text-xs uppercase text-muted-foreground">AI MODEL</p>
            <div className="mt-3 rounded-md border-2 border-primary px-4 py-3 font-medium">Claude Opus 4.7</div>
            <ul className="mt-2 divide-y divide-border rounded-md border border-border text-sm">
              {['Claude Opus 4.7', 'GPT-5', 'Gemini 2.5 Pro'].map((m, i) => <li key={m} className={`px-4 py-2.5 ${i === 0 ? 'bg-secondary font-medium' : 'text-muted-foreground'}`}>{m}</li>)}
            </ul>
          </div>
          <div>
            <Eyebrow>Inbyggd i Clay</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Claude är en av modellerna du väljer <em>direkt i Clay</em>.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">I varje AI-cell i Clay väljer du vilken modell som ska göra jobbet — Claude, GPT och Gemini finns inbyggda. Du byter modell efter uppgiften, utan att lämna Clay.</p>
          </div>
        </section>

        <section className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <Eyebrow>Så bygger du rätt</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl !font-normal tracking-normal md:text-4xl">Clay och Claude är <em>starkare tillsammans</em></h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">De löser två helt olika delar av samma problem. Clay sköter datainsamlingen och infrastrukturen, Claude står för analysen och kommunikationen. Tillsammans slipper du välja mellan rå datakraft och mänsklig intelligens.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {together.map((c) => (
                <div key={c.t} className="rounded-lg border border-border bg-card p-6">
                  <Eyebrow>{c.e}</Eyebrow>
                  <h3 className="mt-3 font-serif text-xl !font-normal">{c.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="font-serif text-3xl !font-normal tracking-normal md:text-4xl">Så ser det ut i säljprocessen</h2>
          <div className="mt-8 hidden overflow-hidden rounded-lg border border-border md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-ink text-ink-foreground"><tr>{['Steg', 'Clays roll', 'Claudes roll', 'Tillsammans'].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-border">
                {process.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`px-5 py-4 align-top ${i === 0 ? 'font-semibold' : i === 3 ? 'font-medium' : 'text-muted-foreground'}`}>{c}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-4 md:hidden">
            {process.map((r) => (
              <div key={r[0]} className="rounded-lg border border-border p-5 text-sm">
                <p className="font-semibold">{r[0]}</p>
                <p className="mt-3 text-muted-foreground"><strong className="text-foreground">Clays roll:</strong> {r[1]}</p>
                <p className="mt-2 text-muted-foreground"><strong className="text-foreground">Claudes roll:</strong> {r[2]}</p>
                <p className="mt-2"><strong>Tillsammans:</strong> {r[3]}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs uppercase text-muted-foreground">Sveriges första Clay-byrå</p>
            <Button asChild size="lg" className="h-12 rounded-sm"><Link to="/clay">Läs om Clay hos Mindwile <ArrowUpRight /></Link></Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function StackTile({ n, r, highlight }: { n: string; r: string; highlight?: boolean }) {
  return (
    <div className={`rounded-lg border bg-card p-4 ${highlight ? 'border-primary border-2' : 'border-border'}`}>
      <p className="font-medium">{n}</p>
      <p className="text-xs text-muted-foreground">{r}</p>
    </div>
  );
}
