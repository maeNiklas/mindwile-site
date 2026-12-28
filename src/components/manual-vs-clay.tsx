import { useState } from "react";
import { Button } from '@/components/ui/button';
import { Link } from "@tanstack/react-router";
import clayInverted from "@/assets/clay-logo-inverted.png.asset.json";

const rows = [
  {
    task: "Hitta rätt företag",
    hand: "Ni letar efter möjliga kunder — när det finns tid mellan era andra ansvarsområden.",
    auto: "Clay-flöden samlar relevanta företag utifrån ert erbjudande och vilka kunder ni vill arbeta med.",
  },
  {
    task: "Fånga rätt tillfälle",
    hand: "Ni håller själva koll på rekryteringar, förändringar och andra tecken på att ett företag kan behöva hjälp.",
    auto: "Flöden bevakar utvalda signaler som kan tyda på behov av ert erbjudande och lyfter företag att följa upp.",
  },
  {
    task: "Förbereda kunddialogen",
    hand: "Inför varje kontakt letar ni beslutsfattare, läser på om företaget och försöker hitta en relevant ingång.",
    auto: "Research och kontaktuppgifter samlas i ett underlag med möjliga ingångar — ni bedömer relevansen och tar dialogen.",
  },
  {
    task: "Hålla kontakten",
    hand: "Tidigare kunder och intressanta kontakter blir liggande när era huvuduppgifter tar all uppmärksamhet.",
    auto: "Flöden hjälper er att fånga upp när det är läge att återknyta kontakten och samlar nästa steg i ert CRM.",
  },
  {
    task: "Skapa nästa affär",
    hand: "Nykundsarbetet tar fart först när behovet blir akut — och ni behöver börja om med researchen.",
    auto: "Ett återkommande flöde håller relevanta företag och uppföljningar aktuella medan ni sköter ert övriga ansvar. Ni prioriterar och utvecklar relationerna.",
  },
];

const rowsEn = [
  { task: 'Find the right companies', hand: 'You look for potential clients — when there is time between your other responsibilities.', auto: 'Clay workflows gather relevant companies based on your offering and the clients you want to work with.' },
  { task: 'Spot the right moment', hand: 'You keep track of hiring, changes and other signs that a company may need help yourselves.', auto: 'Workflows monitor selected signals that may indicate a need for your offering and highlight companies to follow up with.' },
  { task: 'Prepare client conversations', hand: 'Before each contact, you find decision-makers, research the company and try to identify a relevant opening.', auto: 'Research and contact details are gathered into a brief with possible openings — you assess relevance and lead the conversation.' },
  { task: 'Stay in touch', hand: 'Past clients and promising contacts get put on hold when your main responsibilities take all your attention.', auto: 'Workflows help you spot when to reconnect and keep next steps together in your CRM.' },
  { task: 'Create the next opportunity', hand: 'New business only picks up when the need becomes urgent — and you need to start the research again.', auto: 'A recurring workflow keeps relevant companies and follow-ups up to date while you handle your other responsibilities. You set priorities and develop the relationships.' },
];

export function ManualVsClay({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const [auto, setAuto] = useState(false);
  const en = lang === 'en';

  return (
    <section className="bg-ink text-ink-foreground relative overflow-hidden">
      <div aria-hidden className="absolute -inset-[10%] blur-3xl opacity-40" style={{ background: "var(--hero-streak)" }} />
      <div className="relative mx-auto max-w-5xl px-6 py-24">
        <div className="mono text-[11px] tracking-[0.2em] uppercase text-ink-foreground/70">{en ? 'How it works' : 'Så fungerar det'}</div>
        <h2 className="mt-5 text-3xl md:text-5xl !font-normal leading-tight max-w-3xl">
          {en ? 'Let the groundwork run automatically with' : 'Låt förarbetet skötas automatiskt med'}{" "}
          <img src={clayInverted.url} alt="Clay" className="inline-block h-[1.3em] w-auto align-middle" />
        </h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-ink-foreground/70">
          {en ? 'Keep new business moving alongside your main responsibilities. Automate research, monitoring and follow-up preparation — you bring the expertise, build trust and lead the client conversations.' : 'Håll nykundsarbetet igång vid sidan av era huvuduppgifter. Automatisera research, bevakning och uppföljningsunderlag — ni står för kompetensen, förtroendet och kunddialogerna.'}
        </p>

        <div role="tablist" aria-label={en ? 'Ways of working' : 'Arbetssätt'} className="mt-10 relative inline-grid grid-cols-2 rounded-full border border-ink-foreground/20 bg-ink-foreground/5 p-1">
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card transition-transform duration-300 ease-out"
            style={{ transform: auto ? "translateX(100%)" : "translateX(0)" }}
          />
          {[
            { label: en ? 'Manual' : "Manuellt", on: !auto, set: false },
            { label: en ? 'Automated' : "Automatiserat", on: auto, set: true },
          ].map((b) => (
            <Button
              variant="ghost"
              key={b.label}
              role="tab"
              aria-selected={b.on}
              onClick={() => setAuto(b.set)}
              className={
                "relative z-10 h-auto px-6 py-2.5 text-sm font-medium rounded-full transition-colors hover:bg-transparent " +
                (b.on ? "text-foreground" : "text-ink-foreground/80 hover:text-ink-foreground")
              }
            >
              {b.label}
            </Button>
          ))}
        </div>

        <div className="mt-10 border-t border-ink-foreground/30">
          {(en ? rowsEn : rows).map((r, i) => (
            <div key={r.task} className="grid gap-2 md:gap-8 md:grid-cols-[220px_1fr] py-6 border-b border-ink-foreground/10 items-baseline">
              <div className="flex items-baseline gap-3">
                <span className="mono text-xs text-ink-foreground/50">0{i + 1}</span>
                <span className="font-medium">{r.task}</span>
              </div>
              <p
                key={auto ? "a" : "h"}
                className={
                  "leading-relaxed animate-in fade-in slide-in-from-bottom-1 duration-500 " +
                  (auto ? "text-ink-foreground" : "text-ink-foreground/70")
                }
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
              >
                {auto ? r.auto : r.hand}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <p className="max-w-2xl leading-relaxed text-ink-foreground/80">
            {en
              ? 'Clay is the platform under the system. There we gather and complete data on companies and people, let AI do the research and monitor what happens in your market. As Sweden’s first Clay Agency we build the workflows — you take the conversations.'
              : 'Clay är plattformen under systemet. Där hämtar och kompletterar vi data om bolag och personer, låter AI göra researchen och bevakar vad som händer i er marknad. Som Sveriges första Clay Agency bygger vi flödena — ni tar dialogerna.'}
          </p>
          <Link to={en ? '/en/clay' : '/clay'} className="inline-flex items-center gap-2 self-start rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-card/90 md:self-center">
            {en ? 'How we work in Clay' : 'Så jobbar vi i Clay'} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
