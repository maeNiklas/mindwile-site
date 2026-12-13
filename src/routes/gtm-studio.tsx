import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight, Check, Clock3, Layers3, MessageSquare, Settings2 } from 'lucide-react';
import { SiteHeader, SiteFooter, ClayWordmark } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { clayCourse, clayCoursePrice } from '@/data/clay-course';
import clayArkitektur from '@/assets/clay-arkitektur.png.asset.json';
import claudeLogo from '@/assets/claude-logo.svg.asset.json';
import chatgptLogo from '@/assets/chatgpt-logo.svg.asset.json';
import { gtmStudioConsultation, gtmStudioMonthlySessionHours } from '@/data/gtm-studio-consultation';

export const Route = createFileRoute('/gtm-studio')({
  head: () => ({
    meta: [
      { title: 'GTM Studio — Vad skulle ni börja med i Clay? | Mindwile' },
      { name: 'description', content: 'Boka en kostnadsfri 30-minutersgenomgång med Niklas. Välj ett första användningsområde i Clay och nästa steg med personlig coaching i GTM Studio.' },
      { property: 'og:title', content: 'GTM Studio — Vad skulle ni börja med i Clay? | Mindwile' },
      { property: 'og:description', content: 'En kostnadsfri genomgång av ert nuläge, ett prioriterat användningsområde och en rekommendation för nästa steg i Clay.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:url', content: 'https://mindwile.com/gtm-studio' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/gtm-studio' }],
  }),
  component: ClayPage,
});

function ClayPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="GTM Studio" overlay />
      <main className="!mt-0">
        <section className="bg-ink text-ink-foreground relative overflow-hidden">
          <div aria-hidden className="absolute -inset-[10%] blur-2xl hero-sway" style={{ background: "var(--hero-streak)" }} />
          <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 md:pt-44 md:pb-16">
            <div className="flex flex-wrap items-center gap-5">
              <span className="font-mono text-xs uppercase">GTM Studio · One2One med Mindwile</span>
            </div>
            <h1 className="mt-8 max-w-4xl font-serif !font-normal text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-normal">
              Vad skulle ni börja med i Clay?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/85">
              {gtmStudioConsultation.promise}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg" className="min-h-12 h-auto whitespace-normal rounded-sm bg-card py-3 text-foreground hover:bg-card/90">
                <a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">{gtmStudioConsultation.cta} <ArrowUpRight aria-hidden /></a>
              </Button>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-foreground/80">30 minuter med Niklas. Ni behöver varken ha Clay eller förbereda något. Därefter väljer ni om ni vill gå vidare.</p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-foreground/80">GTM Studio är personlig coaching: ni bygger i er egen miljö med vår vägledning. Genomgången är kostnadsfri och separat från abonnemanget.</p>
          </div>
        </section>

        <section aria-label="Det här får ni med er från genomgången" className="border-b border-border">
          <ul className="mx-auto grid max-w-6xl gap-6 px-6 py-8 md:grid-cols-3">
            {gtmStudioConsultation.outcomes.map(outcome => <li key={outcome} className="flex gap-3 text-sm leading-relaxed"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{outcome}</li>)}
          </ul>
        </section>

        <section id="kickstart-i-clay" aria-labelledby="kickstart-heading" className="scroll-mt-28 border-b border-border bg-secondary">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1fr_2fr] md:gap-12 md:py-16">
            <div>
              <span className="inline-flex rounded-sm bg-card px-4 py-3"><ClayWordmark className="!h-9 md:!h-11" /></span>
              <h2 id="kickstart-heading" className="mt-5 font-serif text-3xl !font-normal md:text-4xl">Kickstart i Clay</h2>
            </div>
            <div>
              <p className="leading-relaxed text-muted-foreground">Vi tar er från grunderna i Clay med ert GTM-arbete som utgångspunkt. Ni lär er hur ni hittar rätt företag, fångar säljsignaler och kopplar arbetsflödena till ert CRM. Målet är att ni kan bygga, driva och vidareutveckla en fullskalig säljmotor själva i er egen miljö.</p>
              <p className="mt-5 text-sm font-medium leading-relaxed">Tre års erfarenhet och över 30 Clay-implementationer, paketerat i {clayCourse.sessionsPerMonth} × {clayCourse.sessionMinutes} minuter personlig coaching i GTM Studio.</p>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-12 md:pb-16">
            <ol className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Hitta rätt företag", body: "Vi bygger er målgrupp i Clay utifrån era bästa kunder, med filter, datakällor och listor som går att återanvända.", gain: "En levande lista över bolag som faktiskt passar er." },
                { title: "Berika med rätt data", body: "Ni sätter upp kedjor som hämtar kontaktpersoner, roller och företagsfakta från flera källor i rätt ordning.", gain: "Kompletta konton utan manuellt letande." },
                { title: "Fånga säljsignaler", body: "Vi kopplar in signaler som rekryteringar, nya beslutsfattare och tillväxt så att ni ser när ett bolag blir aktuellt.", gain: "Konkreta skäl att ta kontakt — vid rätt tillfälle." },
                { title: "Låt AI göra grovjobbet", body: "Ni använder AI i Clay för att sammanfatta, kvalificera och formulera personliga inledningar i skala.", gain: "Relevanta budskap utan att skriva varje rad själva." },
                { title: "Koppla till ert CRM", body: "Arbetsflödena synkas mot ert CRM och körs automatiskt, så att säljarna får färdiga uppgifter där de redan arbetar.", gain: "En säljmotor som ni driver och bygger vidare själva." },
                { title: "Implementera i organisationen", body: "Vi går igenom roller, rutiner och uppföljning så att arbetssättet tas i bruk av teamet — inte bara av den som byggt det.", gain: "Ett arbetssätt som lever kvar i vardagen." },
              ].map((step, i) => (
                <li key={step.title} className="flex flex-col bg-background p-6">
                  <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-serif text-xl !font-normal">{step.title}</h3>
                  <p className="mb-5 mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  <p className="mt-auto flex gap-2 border-t border-border pt-4 text-sm font-medium leading-relaxed"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{step.gain}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="boka-genomgang" aria-labelledby="booking-heading" className="scroll-mt-28 border-b border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <div className="mb-8 grid gap-8 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs uppercase text-muted-foreground">Kostnadsfri genomgång · {gtmStudioConsultation.minutes} minuter</p>
                <h2 id="booking-heading" className="mt-4 font-serif text-3xl !font-normal md:text-4xl">{gtmStudioConsultation.cta}</h2>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{gtmStudioConsultation.promise}</p>
              </div>
              <div>
                <ul className="space-y-4">{gtmStudioConsultation.outcomes.map(outcome => <li key={outcome} className="flex gap-3 text-sm leading-relaxed"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{outcome}</li>)}</ul>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Ni behöver varken ha Clay eller förbereda något. Därefter väljer ni om ni vill gå vidare.</p>
              </div>
            </div>
            <Button asChild size="lg" className="min-h-12 h-auto whitespace-normal rounded-sm py-3">
              <a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">Öppna bokningskalendern <ArrowUpRight aria-hidden /></a>
            </Button>
          </div>
        </section>

        <section className="border-b border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase text-muted-foreground">Om ni vill gå vidare · Coaching i GTM Studio</p>
              <h2 className="mt-5 font-serif !font-normal text-3xl md:text-4xl tracking-normal">Två vägar framåt.<br /><em>Vi börjar där ni står.</em></h2>
            </div>
            <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-2 md:gap-12">
              <div>
                <p className="font-mono text-xs uppercase text-muted-foreground">01 · Kom igång med Clay</p>
                <h3 className="mt-4 font-serif !font-normal text-3xl tracking-normal">Onboarding</h3>
                <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">För er som vill komma igång med Clay och lägga en bra grund. Tillsammans går vi igenom er nuvarande setup, era verktyg och ert GTM-arbete. Vi ser vad som fungerar, var ni fastnar och vad ni behöver för att börja skapa nya affärer.</p>
              </div>
              <div className="border-t border-border pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
                <p className="font-mono text-xs uppercase text-muted-foreground">02 · Ta nästa steg med Clay</p>
                <h3 className="mt-4 font-serif !font-normal text-3xl tracking-normal">Upgrading</h3>
                <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">För er som redan har kommit igång med Clay och vill gå från listor och outreach till en fullskalig GTM-motor. Vi går igenom era befintliga flöden och lägger en plan för nästa steg — med Claygents, AI, audiences, annonsering och signaldrivna reconnects.</p>
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-5">
                <p className="shrink-0 font-serif !font-normal text-4xl">{clayCourse.firstSession.priceSek} kr</p>
                <div className="border-l border-border pl-5"><p className="font-sans font-medium">Den första genomgången är kostnadsfri.</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Vi väljer nästa steg tillsammans, innan ni tar ställning till abonnemanget.</p></div>
              </div>
              <Button asChild size="lg" className="min-h-12 h-auto shrink-0 whitespace-normal rounded-sm py-3"><a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">{gtmStudioConsultation.cta} <ArrowUpRight aria-hidden className="shrink-0" /></a></Button>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-primary-foreground/10 bg-primary text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:40px_40px]" />
          <div className="relative mx-auto max-w-6xl px-6 py-14 md:py-16 grid gap-7 sm:grid-cols-3">
            <div><div className="font-serif !font-normal text-3xl">{clayCoursePrice} kr</div><p className="mt-2 text-sm text-primary-foreground/70">Per månad{clayCourse.priceExcludesVat ? ' · exkl. moms' : ''}</p></div>
            <div className="sm:border-l sm:border-primary-foreground/20 sm:pl-8"><div className="font-serif !font-normal text-3xl">{clayCourse.sessionsPerMonth} × {clayCourse.sessionMinutes} minuter</div><p className="mt-2 text-sm text-primary-foreground/70">Personliga sessioner varje månad</p></div>
            <div className="sm:border-l sm:border-primary-foreground/20 sm:pl-8"><div className="font-serif !font-normal text-3xl">Slack mellan passen</div><p className="mt-2 text-sm text-primary-foreground/70">Tillgång till oss hela tiden</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="mb-12 max-w-3xl border-b border-border pb-10">
            <h2 className="font-serif text-3xl !font-normal md:text-4xl">Vad behöver ni göra själva?</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Ni bygger själva med personlig vägledning, templates, gemensamt arbete och hjälp via Slack. Utse någon hos er som kan arbeta med setupen mellan sessionerna.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{clayCourse.sessionsPerMonth} sessioner à {clayCourse.sessionMinutes} minuter är {gtmStudioMonthlySessionHours.toLocaleString('sv-SE')} timmar per månad tillsammans med oss. Arbetet utöver passen beror på vilka flöden ni väljer och er nuvarande setup. Vi kommer överens om det under den kostnadsfria genomgången.</p>
          </div>
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">Det här ingår</p><h2 className="mt-5 font-serif !font-normal text-3xl md:text-4xl leading-tight tracking-normal">Inte bara en kurs.<br />Hjälp med det ni faktiskt bygger.</h2><p className="mt-5 text-muted-foreground leading-relaxed">Ni behöver inte översätta generella kursavsnitt till er egen vardag på egen hand. Vi arbetar tillsammans med er setup och de frågor som uppstår längs vägen.</p></div>
            <div className="divide-y divide-border border-y border-border">
              {[
                { icon: Clock3, title: 'Tre personliga sessioner per månad', text: '90 minuter per tillfälle för att gå igenom frågor, arbeta tillsammans och ta nästa steg i er Clay-setup.' },
                { icon: MessageSquare, title: 'Slack — även mellan sessionerna', text: 'Tillgång till oss via Slack hela tiden. Ställ frågor och dela det ni arbetar med mellan passen.' },
                { icon: Layers3, title: 'Templates att utgå från', text: 'Ni får templates som hjälper er komma igång och som vi kan anpassa tillsammans till ert GTM-arbete.' },
                { icon: Settings2, title: 'Er setup, genomgången tillsammans', text: 'Vi går igenom Clay och tillhörande verktyg i er miljö, så att ni förstår hur delarna hänger ihop.' },
                ...(clayCourse.communityIncluded ? [{ icon: Layers3, title: 'Community och svenska use cases', text: 'Tillgång till Mindwiles Clay-community och bibliotek av svenska use cases att använda som inspiration i ert eget arbete.' }] : []),
              ].map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-5 py-6"><Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden /><div><h3 className="font-sans !font-semibold text-base tracking-normal">{title}</h3><p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="font-mono text-xs uppercase text-muted-foreground">Vad ni får — steg för steg</p>
            <Tabs defaultValue="onboarding" className="mt-7">
              <TabsList aria-label="Välj väg i GTM Studio" className="grid h-12 w-full max-w-sm grid-cols-2 rounded-sm bg-secondary p-1">
                <TabsTrigger value="onboarding" className="h-10 rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">Onboarding</TabsTrigger>
                <TabsTrigger value="upgrading" className="h-10 rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">Upgrading</TabsTrigger>
              </TabsList>
              <TabsContent value="onboarding" className="mt-8">
                <h2 className="max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">Från konfigurerad teknologi till agenter som driver arbetet framåt.</h2>
                <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">För er som vill komma igång med Clay. Vi börjar med teknologin, målgruppen och er CRM-data. Därefter bygger vi agentstrukturer för relevant outreach, signalbevakning och fortsatt dialog.</p>
                <div className="mt-10 grid gap-10 md:grid-cols-3">
                  {clayCourse.deliveryPlan.map(phase => <div key={phase.deadlineDays} className="border-t border-border pt-6">
                    <h3 className="font-serif !font-normal text-2xl tracking-normal">{phase.title}</h3>
                    <ul className="mt-6 space-y-5">{phase.items.map(item => <li key={item.id} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><div>{item.text}{'details' in item && <ul className="mt-3 list-disc space-y-2 pl-4">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}</div></li>)}</ul>
                  </div>)}
                </div>
              </TabsContent>
              <TabsContent value="upgrading" className="mt-8">
                <h2 className="max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">Från listor och outreach<br />till en <em>GTM-motor.</em></h2>
                <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">För er som har jobbat med Clay ett tag och vill ta nästa steg. Tillsammans kopplar vi ihop research, målgrupper, signaler och aktivering till ett arbetssätt som skapar nya affärsmöjligheter — inte bara fler listor.</p>
                <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
                  {[
                    { number: '01', title: 'Var står ni idag?', text: 'Vi går igenom era Clay-tabeller, outreach-flöden, datakällor och CRM. Vad fungerar redan, var fastnar ni och vilka möjligheter tar ni ännu inte vara på?' },
                    { number: '02', title: 'En plan för nästa steg', text: 'Vi lägger en gemensam plan utifrån era tjänster, målgrupper och affärsmål. Vi prioriterar vad som ska byggas, i vilken ordning och hur delarna ska hänga ihop.' },
                    { number: '03', title: 'Claygents & AI i organisationen', text: 'Vi bygger Claygents för research och bedömning och kopplar Claude och ChatGPT till era flöden. Funktioner för att undersöka bolag, bedöma relevans och ta fram säljunderlag blir tillgängliga för fler i organisationen.' },
                    { number: '04', title: 'Audiences & ads', text: 'Vi bygger audiences utifrån rätt bolag, roller och behov. Målgrupperna används i annonseringen och uppdateras när ny data och nya signaler förändrar vilka ni vill nå.' },
                    { number: '05', title: 'Reconnects vid rätt tillfälle', text: 'Vi bygger workflows som fångar när det är läge att återuppta dialogen med tidigare kontakter. Tidigare samtal, förändringar och nya signaler styr när nästa kontakt ska ske och vad den ska handla om.' },
                    { number: '06', title: 'Signaler som visar behov', text: 'Vi bygger flöden som lyssnar efter sådant som kan trigga behov av era tjänster — exempelvis rekryteringar, ledningsbyten, expansion eller nya initiativ. Relevanta signaler leder vidare till research, en notifiering eller nästa steg i dialogen.' },
                  ].map(step => <div key={step.number} className="border-t border-border pt-6">
                    <span className="font-mono text-xs text-muted-foreground">{step.number}</span>
                    <h3 className="mt-4 font-serif !font-normal text-2xl tracking-normal md:min-h-16">{step.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>)}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="font-mono text-xs uppercase text-muted-foreground">Verktyg vi använder</p>
            <h2 className="mt-5 max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">Förstå verktygen. Koppla ihop arbetet.</h2>
            <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">Vi använder Clay tillsammans med Claude eller ChatGPT. Clay samlar in och berikar data och fångar signaler. Claude eller ChatGPT hjälper er med research, bedömning och kommunikation — utifrån er målgrupp och ert GTM-arbete.</p>
            <div className="mt-9 grid gap-8 sm:grid-cols-3 border-y border-border py-8">
              <div className="flex h-14 items-center"><ClayWordmark className="!h-10 max-w-full object-contain" /></div>
              <div className="flex h-14 items-center gap-4"><img src={claudeLogo.url} alt="Claude-logotyp" className="h-10 w-10 shrink-0" /><span className="text-2xl font-medium">Claude</span></div>
              <div className="flex h-14 items-center gap-4"><img src={chatgptLogo.url} alt="ChatGPT-logotyp" className="h-10 w-10 shrink-0" /><span className="text-2xl font-medium">ChatGPT</span></div>
            </div>
            <img src={clayArkitektur.url} alt="Clay kopplar samman marknadsdata, signaler och CRM med berikning, AI och aktivering i era kanaler." className="mt-9 w-full h-auto rounded-sm border border-border" loading="lazy" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <p className="font-mono text-xs uppercase text-muted-foreground">Efter tre månader</p>
          <h2 className="mt-5 max-w-3xl font-serif !font-normal text-3xl md:text-4xl tracking-normal">Inte bara kunskap om Clay.<br />En GTM-metod att arbeta efter.</h2>
          <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">Målet är att ni vet varför varje tabell och kolumn finns, vilka bolag som är värda er tid och vad nästa steg är. När chefen frågar vad Clay ger er kan ni visa hur signalerna leder vidare till möten och affärsmöjligheter.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ['01', 'Rätt bolag, inte fler listor', 'En handplockad topp-20-lista att arbeta med nästa vecka, med tydliga skäl till varför bolagen är relevanta.'],
              ['02', 'Signaler som går att agera på', 'När en notis landar i Slack ska den betyda något. Ni kan förklara varför ett bolag är hett just nu, utan att prata om antalet datakällor.'],
              ['03', 'En tydlig väg framåt', 'Ni vet vad ni kan, var ni behöver stöd och hur ni går vidare under månad 4–6. Mindwile finns kvar som sparring.'],
            ].map(([number, title, text]) => <div key={number} className="border-t border-border pt-5"><span className="font-mono text-xs text-muted-foreground">{number}</span><h3 className="mt-4 font-serif !font-normal text-2xl tracking-normal">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
          </div>
        </section>

        <section className="border-t border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 grid gap-10 md:grid-cols-2">
            <div><p className="font-mono text-xs uppercase text-muted-foreground">GTM Studio · Abonnemanget</p><h2 className="mt-5 font-serif !font-normal text-3xl md:text-4xl tracking-normal">Börja med en kostnadsfri genomgång.</h2><p className="mt-5 max-w-md text-muted-foreground leading-relaxed">30 minuter med Niklas för att välja ett konkret användningsområde och se vad ni behöver. Därefter väljer ni om personlig coaching i GTM Studio är rätt nästa steg.</p><Button asChild size="lg" className="mt-7 min-h-12 h-auto whitespace-normal rounded-sm py-3"><a href={gtmStudioConsultation.contactUrl} target="_blank" rel="noopener noreferrer">{gtmStudioConsultation.cta} <ArrowUpRight aria-hidden /></a></Button></div>
            <div className="border-l border-border pl-6 md:pl-10"><p className="font-serif text-4xl !font-normal">{clayCoursePrice} kr <span className="font-sans text-base text-muted-foreground">/ månad</span></p><p className="mt-3 text-sm text-muted-foreground">{clayCourse.priceExcludesVat ? 'Exklusive moms. ' : ''}{clayCourse.commitmentMonths === 0 ? 'Ingen bindningstid.' : ''}</p><ul className="mt-7 space-y-4 text-sm">{[`${clayCourse.sessionsPerMonth} sessioner à ${clayCourse.sessionMinutes} minuter per månad`, 'Tillgång till oss via Slack hela tiden', 'Templates ingår', 'Gemensam genomgång av er setup', ...(clayCourse.communityIncluded ? ['Clay-community och svenska use cases'] : [])].map(item => <li key={item} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />{item}</li>)}</ul>{clayCourse.customerOwnsClayLicense && <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Ni äger er egen Clay-licens. Licenskostnaden tillkommer separat.</p>}</div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
