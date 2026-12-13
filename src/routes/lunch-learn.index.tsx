import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site";

export const Route = createFileRoute("/lunch-learn/")({
  head: () => ({
    meta: [
      { title: "Lunch & Learn — mindwile" },
      {
        name: "description",
        content:
          "Bjud in ledningsgruppen till en Lunch & Learn med mindwile. 60 minuter om hur AI förändrar vem som får sälja och vilket bolag som får tillväxt.",
      },
      { property: "og:title", content: "Lunch & Learn — mindwile" },
      {
        property: "og:description",
        content:
          "60 minuter för ledningsgruppen: AI förändrar inte hur vi säljer, AI förändrar vem som får sälja och vilket bolag som får tillväxt.",
      },
    ],
  }),
  component: LunchLearnPage,
});

function LunchLearnPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" />

      {/* Hero — white canvas */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-20 grid gap-12 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs tracking-[0.18em] uppercase mono">
              <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
              Lunch &amp; Learn
            </div>
            <h1 className="mt-8 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
              <span className="italic-accent text-ember">Teknologi och AI</span>
              <br />
              förändrar vem som får{" "}
              <span className="relative inline-block">
                <span className="relative z-10">sälja</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-ember-soft -z-0" />
              </span>
              ,
              <br />
              och <strong className="underline decoration-ember decoration-4 underline-offset-4">vilket bolag</strong> som får tillväxt.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">
              Det här är inte något som kommer om något år. Det händer nu, och
              det händer kontinuerligt. Varje vecka flyttar sig ribban för vad
              som är möjligt i B2B-försäljning, och gapet mellan de som bygger
              om sin säljmotor och de som väntar växer hela tiden.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="/boka"
                className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition shadow-lg shadow-ember/30"
              >
                Boka ett samtal med Niklas →
              </a>
              <a
                href="mailto:info@mindwile.com?subject=Lunch%20%26%20Learn"
                className="rounded-full border-2 border-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-white transition"
              >
                info@mindwile.com
              </a>
            </div>

          </div>

          {/* Banner card */}
          <aside className="hidden md:block md:mt-4 md:sticky md:top-44">
            <div className="relative w-[280px] rotate-2 rounded-3xl bg-ink text-white p-7 shadow-2xl shadow-ink/25 ring-1 ring-white/10">
              <div className="absolute -top-3 left-6 right-6 h-1.5 rounded-full bg-ember" />
              <div className="mono text-[10px] tracking-[0.28em] text-ember uppercase">
                Mindwile presenterar
              </div>
              <div className="mt-4 text-4xl leading-[0.95] font-serif">
                Lunch
                <br />
                <span className="italic-accent text-ember">&amp;</span> Learn
              </div>
              <div className="mt-5 h-px bg-white/15" />
              <ul className="mt-5 space-y-2 text-[13px] text-white/80">
                <li className="flex justify-between"><span className="text-white/50">Format</span><span>60 min</span></li>
                <li className="flex justify-between"><span className="text-white/50">Plats</span><span>Hos er</span></li>
                <li className="flex justify-between"><span className="text-white/50">Pris</span><span>Kostnadsfritt</span></li>
                <li className="flex justify-between"><span className="text-white/50">Antal</span><span>2 / månad</span></li>
              </ul>
              <div className="mt-6 flex items-center gap-2 mono text-[10px] tracking-[0.22em] uppercase text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
                Ansökan krävs, urval sker löpande
              </div>

            </div>
          </aside>
        </div>
      </section>



      {/* Vad är det — playful two column */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] items-start">
          <div className="md:sticky md:top-32">
            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Vad är det</div>
            <h2 className="mt-4 text-4xl leading-tight">
              En Lunch &amp; Learn för <span className="italic-accent">ledningsgruppen</span>.
            </h2>
            <div className="mt-6 flex items-center gap-3 text-sm text-ink/60">
              <span className="inline-block h-px w-10 bg-ember" />
              Kostnadsfritt, två tillfällen per månad
            </div>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              Vi brinner för att hjälpa bolag att skapa tillväxt genom att minska
              gapet mellan möjligheterna som finns och de beteenden som organisationer
              har. Därför bjuder vi utvalda företag på en Lunch &amp; Learn,
              kostnadsfritt. Eftersom vi vill göra det ordentligt tar vi bara
              emot <strong>två tillfällen per månad</strong>.
            </p>
            <p>
              Genom vårt dagliga arbete med de processer och den teknologi som
              företag använder, och som leverantörer utvecklar, får vi insikter
              kring hur bolag arbetar idag och vilka möjligheter som faktiskt
              finns. Det vill vi gärna dela med oss av, med er som vi tror kan
              göra något av det.
            </p>
          </div>

        </div>
      </section>

      {/* Vad det ger er — colorful numbered cards */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Vad det ger er</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight max-w-3xl">
            En timme som förändrar hur ni ser på{" "}
            <span className="italic-accent">er egen tillväxtkapacitet</span>.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              {
                h: "En Nulägesbild",
                p: "Vi tar utgångspunkt i hur ni jobbar idag och vi presenterar vilka möjligheter som finns och hur ni med små insatser kan ta stora steg och få bra utväxling.",
                c: "bg-ember text-white",
              },
              {
                h: "Insikter från frontlinjen",
                p: "Vi har förmånen att få ägna hela dagarna åt att implementera ny teknologi och optimera processer utifrån det, vilket gör att vi kan ge insikter kring vilka möjligheter som faktiskt finns idag.",
                c: "bg-white text-ink border-2 border-ink",
              },
              {
                h: "En gemensam utgångspunkt och riktning",
                p: "Se denna Lunch & Learn som ett sätt att lyfta diskussionerna kring var ni står och vad ni behöver göra för att bli det bolag, av er och era konkurrenter, som får affärerna och därmed får tillväxt.",
                c: "bg-white text-ink border-2 border-ink",
              },
              {
                h: "Konkreta hävstänger, inte teori",
                p: "Vi pekar ut de två till tre områden där ni har mest att vinna de kommande 90 dagarna. Inga säljslides, inga generella trendspaningar.",
                c: "bg-ember-soft text-ink",
              },
              {
                h: "En boost för tillväxtresan",
                p: "Att förstå skiftet från aktivitetskrävande till ett operativsystem för försäljning är i sig ett försprång. Vi vinklar det från CRM som system till CRM som strategi, där även andra system än kunddatabasen ingår och tillsammans skapar försprång.",
                c: "bg-ink text-white",
              },
              {
                h: "Inget säljsnack",
                p: "Vi är där för att dela och lära, inte för att pitcha. Vill ni sedan jobba vidare med oss så pratar vi om det. Vill ni inte, så har ni ändå fått en värdefull timme.",
                c: "bg-white text-ink border-2 border-ink",
              },
            ].map((row, i) => (
              <div key={row.h} className={`rounded-3xl p-7 ${row.c}`}>
                <div className="mono text-xs opacity-70">0{i + 1}</div>
                <h3 className="mt-3 text-xl font-medium">{row.h}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-90">{row.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Varför nu — bold banner style */}
      <section className="mx-auto max-w-6xl px-6 py-24 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Varför nu</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight">
            Skiftet sker <span className="italic-accent">hela tiden</span>, inte vid en enskild tidpunkt.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80 max-w-xl">
            <p>
              Teknologin, processerna och köpbeteendena förändras kontinuerligt.
              De bolag som löpande bygger om sin säljmotor från manuellt arbete
              till system dubblar sin träffyta utan att växa säljorganisationen,
              medan de som avvaktar konkurrerar mot bolag som prospekterar,
              kvalificerar och svarar snabbare på köpsignaler.
            </p>
            <p>
              Det här är inte en teknisk fråga. Det är en fråga om vilken sorts
              bolag ni väljer att vara, nu och framåt.
            </p>
          </div>
        </div>
        <div className="rounded-3xl bg-ink text-white p-8 relative overflow-hidden">
          <div className="relative">

            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">För vem</div>
            <ul className="mt-5 space-y-4 text-sm">
              {[
                "VD som vill förstå vad AI faktiskt gör med säljorganisationen",
                "Säljchef som vill mäta tillväxtkapacitet, inte bara pipeline",
                "Marknadschef som vill koppla signaler till bearbetning",
                "Ledningsgrupper i B2B-bolag som säljer till företag",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-ember shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Praktiskt — three big colorful blocks */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { k: "Format", v: "60 minuter hos er. Vi tar med presentationen och samtalet. Ni bjuder på lunch och ledningsgruppen.", bg: "bg-ember-soft" },
            { k: "Kostnad", v: "Kostnadsfritt. Vi gör det för att lära känna er marknad, och för att ni ska lära känna oss.", bg: "bg-ember/15" },
            { k: "Förberedelse", v: "Ingen. Skicka en kalenderinvit så förbereder vi resten baserat på er hemsida och er marknad.", bg: "bg-cream" },
          ].map((b) => (
            <div key={b.k} className={`rounded-3xl p-8 ${b.bg}`}>
              <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">{b.k}</div>
              <p className="mt-4 text-base leading-relaxed text-ink/85">{b.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA — big color band */}
      <section className="bg-ember text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mono text-[11px] tracking-[0.22em] uppercase opacity-80">Nästa steg</div>
          <h2 className="mt-4 text-4xl md:text-6xl leading-[1.05] max-w-3xl mx-auto">
            Ansök om att få oss till er nästa <span className="italic font-medium text-ink">ledningslunch</span>.
          </h2>
          <p className="mt-6 text-lg opacity-90 max-w-xl mx-auto">
            Endast två tillfällen per månad. Berätta kort om er, så återkommer
            vi med besked.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <a
              href="/boka"
              className="rounded-full bg-white text-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-white transition"
            >
              Boka ett samtal med Niklas →
            </a>
          </div>

        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
