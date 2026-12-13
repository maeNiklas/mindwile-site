import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight, Check, ClipboardList, Users, MessageSquare, CalendarCheck } from 'lucide-react';
import { Logo, SiteFooter } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { clayCourse, clayCoursePrice } from '@/data/clay-course';
import architecture from '@/assets/clay-arkitektur.png.asset.json';

const title = 'Nykundsarbetet, förberett för er vardag | Mindwile';
const description = 'Ett konkret operativsystem för försäljning för konsultbolag. Se vad ni får, vad ni själva gör och hur den första leveransen går till.';

export const Route = createFileRoute('/nya-affarer')({
  head: () => ({
    meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'robots', content: 'noindex, nofollow' },
      { property: 'og:image', content: architecture.url }, { name: 'twitter:image', content: architecture.url },
    ],
    links: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&family=Inter:wght@400;500;600&display=swap' }],
  }),
  component: NewBusinessPage,
});

const deliverables = [
  { icon: ClipboardList, title: 'Prioriterade företag', text: 'Relevanta företag, rangordnade utifrån ert erbjudande och överenskomna kriterier.', benefit: 'Välj vilka som ska få er säljtid.' },
  { icon: Users, title: 'Rätt person & research', text: 'Kontaktperson och underlag om företaget, samlat på ett ställe.', benefit: 'Ta kontakt utan att börja med research.' },
  { icon: MessageSquare, title: 'En relevant ingång', text: 'Ett motiverat skäl att inleda dialogen, kopplat till vad ni kan hjälpa till med.', benefit: 'Förklara varför ni hör av er.' },
  { icon: CalendarCheck, title: 'Nästa steg, redan planerat', text: 'Ansvarig, uppföljningsdatum och nästa aktivitet i ert arbetsflöde.', benefit: 'Håll dialogen igång efter första kontakten.' },
];

function NewBusinessPage() {
  return (
    <div className="offer-presentation min-h-screen bg-background text-foreground [--font-serif:'Playfair_Display',Georgia,serif] [--font-sans:Inter,system-ui,sans-serif] font-sans">
      <header className="border-b border-border"><div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"><Logo height={72} /><span className="font-mono text-xs text-muted-foreground">MINDWILE · FÖR KONSULTBOLAG</span></div></header>
      <main className="!mt-0">
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-14 md:pt-20 md:pb-20">
          <p className="font-mono text-xs text-muted-foreground">OPERATIVSYSTEM FÖR FÖRSÄLJNING</p>
          <h1 className="mt-6 max-w-4xl font-serif !font-normal text-4xl leading-tight tracking-normal sm:text-5xl md:text-6xl">Nya affärer.<br /><em>Även när dagens uppdrag tar tiden.</em></h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">Ni behöver bygga nästa affär innan uppdragen tar slut. Men tiden går till dagens kunder, konsulter och leveranser.</p>
          <p className="mt-4 max-w-2xl leading-relaxed">Vi förbereder vilka företag ni ska kontakta, varför de är relevanta och hur ni kan inleda dialogen. Ni tar samtalen. Vi ser till att underlaget finns.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5"><Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-sm py-3"><Link to="/boka-mote">Prata om ert nykundsarbete <ArrowUpRight className="shrink-0" /></Link></Button><Button variant="ghost" className="rounded-sm" onClick={() => document.getElementById('leverans')?.scrollIntoView({ behavior: 'smooth' })}>Se vad ni får <ArrowDown /></Button></div>
        </section>

        <section id="leverans" className="scroll-mt-6 border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
            <p className="font-mono text-xs text-muted-foreground">01 · DET HÄR LIGGER FRAMFÖR ER</p>
            <h2 className="mt-5 font-serif !font-normal text-3xl tracking-normal md:text-4xl">Inte mer data. Underlag att agera på.</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{deliverables.map(({ icon: Icon, title: heading, text, benefit }) => <div key={heading} className="border-t border-border pt-6"><Icon aria-hidden className="h-6 w-6 text-primary" /><h3 className="mt-5 font-serif !font-normal text-2xl tracking-normal">{heading}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p><p className="mt-5 text-sm font-medium">{benefit}</p></div>)}</div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="font-mono text-xs text-muted-foreground">02 · EN BILD AV ER ARBETSVECKA</p><h2 className="mt-5 font-serif !font-normal text-3xl tracking-normal md:text-4xl">Från företagsnamn till nästa samtal.</h2></div><span className="text-xs text-muted-foreground">Illustrativt exempel · fiktiva företag och signaler</span></div>
          <div className="mt-8 overflow-x-auto rounded-sm border border-border" role="region" aria-label="Exempel på förberett kontaktunderlag" tabIndex={0}><table className="w-full min-w-[740px] text-left text-sm"><thead className="bg-secondary"><tr>{['Företag / erbjudande', 'Varför nu?', 'Kontakt & ingång', 'Nästa steg'].map(label => <th key={label} scope="col" className="px-5 py-4 font-medium">{label}</th>)}</tr></thead><tbody className="divide-y divide-border">{[
            ['Exempelbolag A', 'IT-konsulter', 'Rekryterar inför ett nytt teknikprojekt.', 'Teknikchef', 'Behöver ni tillfällig kapacitet under uppstarten?', 'Ansvarig: er säljare', 'Första kontakt · måndag'],
            ['Exempelbolag B', 'Förändringsledning', 'Ny ledning med ett uttalat förändringsinitiativ.', 'VD', 'Hur bemannar ni genomförandet?', 'Ansvarig: er VD', 'Första kontakt · tisdag'],
            ['Exempelbolag C', 'Projektledning', 'Tidigare dialog; ett nytt projekt har annonserats.', 'Projektchef', 'Är det rätt läge att återuppta vårt samtal?', 'Ansvarig: kundansvarig', 'Återkontakt · torsdag'],
          ].map(([company, offer, signal, contact, angle, owner, next]) => <tr key={company}><td className="px-5 py-5 align-top"><span className="font-medium">{company}</span><p className="mt-2 text-muted-foreground">{offer}</p></td><td className="max-w-56 px-5 py-5 align-top leading-relaxed text-muted-foreground">{signal}</td><td className="max-w-72 px-5 py-5 align-top"><span className="font-medium">{contact}</span><p className="mt-2 leading-relaxed text-muted-foreground">{angle}</p></td><td className="px-5 py-5 align-top"><span>{next}</span><p className="mt-2 text-xs text-muted-foreground">{owner}</p></td></tr>)}</tbody></table></div>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">Inför ett beslut kan vi visa ett begränsat exempel med några tänkbara kunder till er. Det ger er möjlighet att bedöma kvaliteten — utan att hela lösningen behöver byggas före köp.</p>
        </section>

        <section className="border-y border-border bg-secondary"><div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="font-mono text-xs text-muted-foreground">03 · RÄTT GENOMFÖRANDE FÖR ER</p><h2 className="mt-5 max-w-3xl font-serif !font-normal text-3xl tracking-normal md:text-4xl">Vill ni få avlastning — eller bygga själva?</h2><p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Vi rekommenderar en väg efter att vi förstått ert behov. Den som behöver avlastning ska inte behöva lära sig Clay för att få sin leverans.</p>
          <Tabs defaultValue="implementation" className="mt-8"><TabsList aria-label="Välj genomförande" className="grid h-auto min-h-12 w-full max-w-md grid-cols-2 rounded-sm p-1"><TabsTrigger value="implementation" className="min-h-10 rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Vi bygger åt er</TabsTrigger><TabsTrigger value="studio" className="min-h-10 rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Ni bygger med oss</TabsTrigger></TabsList>
            <TabsContent value="implementation" className="mt-8"><div className="grid gap-8 md:grid-cols-2"><div><h3 className="font-serif !font-normal text-3xl tracking-normal">Genomförande med Mindwile</h3><p className="mt-4 leading-relaxed text-muted-foreground">För er som vill frigöra tid. Vi bygger och förbereder ett avgränsat flöde i er miljö. Vad vi underhåller och hur länge bestäms i förslaget.</p><p className="mt-5 font-medium">Arvode enligt offert för överenskommen omfattning.</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Licenser, data och löpande underhåll specificeras separat. Coachingpriset gäller inte denna leveransform.</p></div><div className="border-t border-border pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0"><p className="font-medium">Er insats</p><ul className="mt-4 space-y-3 text-sm leading-relaxed">{['Bidra med kundkunskap och tillgång till överenskomna verktyg.', 'Granska underlaget och ge återkoppling på kvaliteten.', 'Genomföra kontakterna och ta ansvaret för affärsdialogen.'].map(item => <li key={item} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{item}</li>)}</ul><p className="mt-5 text-sm text-muted-foreground">Vi uppskattar er tidsinsats tillsammans före offert.</p></div></div></TabsContent>
            <TabsContent value="studio" className="mt-8"><div className="grid gap-8 md:grid-cols-2"><div><h3 className="font-serif !font-normal text-3xl tracking-normal">GTM Studio · One2One-coaching</h3><p className="mt-4 leading-relaxed text-muted-foreground">För er som har någon som vill och kan bygga i Clay. Ni bygger; vi styr metoden och hjälper er vidare i er egen setup.</p><p className="mt-5 text-2xl">{clayCoursePrice} kr <span className="text-base text-muted-foreground">/ månad, exkl. moms</span></p><p className="mt-2 text-sm text-muted-foreground">Ingen bindningstid. Egen Clay-licens och datakostnader tillkommer.</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{clayCourse.sessionsPerMonth} × {clayCourse.sessionMinutes} minuter per månad, Slack mellan passen, templates, genomgång av er setup samt community och svenska use cases. Första Auditen bjuder vi på.</p></div><div className="border-t border-border pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0"><p className="font-medium">Er insats</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">En utsedd person deltar i sessionerna och avsätter tid för att bygga, testa och arbeta med uppgifterna mellan passen. Tidsbehovet bestäms utifrån er ambitionsnivå före start.</p><Button asChild variant="outline" className="mt-6 rounded-sm"><Link to="/gtm-studio">Se GTM Studio <ArrowUpRight /></Link></Button></div></div></TabsContent>
          </Tabs>
        </div></section>

        <section className="mx-auto max-w-6xl px-6 py-14 md:py-20"><p className="font-mono text-xs text-muted-foreground">04 · EN AVGRÄNSAD FÖRSTA LEVERANS</p><h2 className="mt-5 font-serif !font-normal text-3xl tracking-normal md:text-4xl">Börja med ett erbjudande. Ett segment. Ett flöde.</h2><div className="mt-9 divide-y divide-border border-y border-border">{[
          ['Inriktning', 'Ett av era befintliga konsulterbjudanden mot ett valt kundsegment.'],
          ['Det vi bygger först', 'Ett flöde från företagsurval till förberedd kontakt och uppföljning i överenskommen miljö.'],
          ['Första nyttan', 'Målet är ett första kontaktunderlag inom tre veckor. Tidplan och förutsättningar bekräftas i förslaget.'],
          ['Er medverkan', 'Kundkunskap, granskning och kontakter. Ansvariga och uppskattad tidsinsats bestäms före offert.'],
          ['Godkänd leverans', 'Underlaget håller den kvalitet vi kommit överens om och arbetsflödet fungerar i er valda miljö.'],
        ].map(([heading, text]) => <div key={heading} className="grid gap-3 py-5 md:grid-cols-[240px_1fr]"><h3 className="font-sans !font-medium text-base tracking-normal">{heading}</h3><p className="max-w-2xl leading-relaxed text-muted-foreground">{text}</p></div>)}</div></section>

        <section className="bg-primary text-primary-foreground"><div className="mx-auto max-w-6xl px-6 py-14 md:py-20"><p className="font-mono text-xs text-primary-foreground/70">05 · TEKNIKEN BAKOM ARBETET</p><h2 className="mt-5 font-serif !font-normal text-3xl tracking-normal md:text-4xl">Clay och CRM gör arbetssättet möjligt.</h2><p className="mt-5 max-w-2xl leading-relaxed text-primary-foreground/80">Clay samlar och berikar information, AI hjälper till med research och bedömning, och ert CRM håller ihop ansvar och nästa steg. Vi väljer tekniken efter vad ni behöver få gjort.</p><img src={architecture.url} alt="Clay kopplar samman marknadsdata, research, AI, signaler och CRM med aktivering i era kanaler." className="mt-9 h-auto w-full rounded-sm bg-card" loading="lazy" /></div></section>

        <section className="mx-auto max-w-6xl px-6 py-14 md:py-20"><div className="grid gap-10 md:grid-cols-2"><div><p className="font-mono text-xs text-muted-foreground">06 · VAD HÄNDER EFTER ETT JA?</p><h2 className="mt-5 font-serif !font-normal text-3xl tracking-normal md:text-4xl">Ett tydligt förslag.<br /><em>Ett konkret nästa steg.</em></h2><p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">Efter behovssamtalet får ni en rekommendation som går att ta ställning till. Vi stämmer av prioritet och investering, och bokar ett datum för beslut.</p><Button asChild size="lg" className="mt-7 h-auto min-h-12 whitespace-normal rounded-sm py-3"><Link to="/boka-mote">Boka ett behovssamtal <ArrowUpRight className="shrink-0" /></Link></Button></div><ol className="divide-y divide-border border-y border-border">{[
          ['Ert bekräftade problem', 'Vilken del av nykundsarbetet ni vill förändra.'],
          ['Leverans och ansvar', 'Vad vi levererar, vad ni gör och hur mycket tid ni behöver avsätta.'],
          ['Hela investeringen', 'Arvode, licenser och datakostnader — tydligt kopplade till vald leveransform.'],
          ['Start och godkännande', 'Startdatum, första arbetsmöte, tidplan och kriterier för en godkänd leverans.'],
        ].map(([heading, text], index) => <li key={heading} className="flex gap-5 py-5"><span className="pt-1 font-mono text-xs text-muted-foreground">0{index + 1}</span><div><h3 className="font-sans !font-medium text-base tracking-normal">{heading}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></li>)}</ol></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}