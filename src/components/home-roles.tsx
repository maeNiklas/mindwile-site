import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/site";
import { roles, roleOrder, type RoleLang } from "@/data/roles";

const copy = {
  sv: {
    eyebrow: "För vem",
    title: "Nya affärer behöver bli av — även när annat är din huvuduppgift.",
    lead: "Vi hjälper dig som ska skapa nya affärer vid sidan av allt annat. Vi tar hand om research, kontaktförberedelser och uppföljning, och du använder din erfarenhet där den gör mest nytta: i kunddialogen. Välj den roll som passar dig bäst.",
    situation: "Läget",
    help: "Så hjälper vi",
    more: "Så hjälper vi dig",
  },
  en: {
    eyebrow: "Who we help",
    title: "New business has to happen — even when something else is your main job.",
    lead: "We help people who need to create new business alongside everything else. We take care of research, outreach preparation and follow-up, and you use your experience where it matters most: in the conversation with the customer. Pick the role that fits you best.",
    situation: "The situation",
    help: "How we help",
    more: "How we help you",
  },
} as const;

export function HomeRoles({ lang = "sv" }: { lang?: RoleLang }) {
  const t = copy[lang];
  return (
    <section aria-labelledby="home-roles-heading" className="!mt-0 bg-secondary text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 id="home-roles-heading" className="mt-5 max-w-4xl text-4xl font-normal leading-tight md:text-5xl">{t.title}</h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{t.lead}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roleOrder.map((key) => {
            const r = roles[lang][key];
            return (
              <Link
                key={key}
                to={r.path}
                className="group flex flex-col rounded-2xl border border-border bg-background p-6 transition hover:-translate-y-0.5 hover:border-ember/50 hover:shadow-md"
              >
                <h3 className="text-xl">{r.name}</h3>
                <p className="mt-4 text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">{t.situation}</p>
                <p className="mt-1.5 text-sm leading-relaxed">{r.situation}</p>
                <p className="mt-4 text-[11px] font-mono uppercase tracking-[0.14em] text-ember">{t.help}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.help}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary transition-all group-hover:gap-2.5">
                  {t.more} <ArrowRight aria-hidden className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
