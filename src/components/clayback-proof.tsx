import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const copy = {
  sv: {
    eyebrow: "Clayback 2026 · Bevis på erfarenhet",
    title: "Bland de mest erfarna Clay-byggarna i världen.",
    body: "Clay sammanfattar varje år hur mycket användarna faktiskt bygger. Niklas, grundare av Mindwile, har byggt i Clay sedan oktober 2024 — och 2026 hamnade han i toppskiktet globalt. Det är den erfarenheten ni får när vi bygger ert system.",
    stats: [
      { value: "Topp 3 %", label: "av världens GTM Engineers som bygger med Clay Functions" },
      { value: "328", label: "aktiva dagar i Clay 2026 — fler än 97 % av alla användare" },
      { value: "272 628", label: "AI-datapunkter körda genom Clay under året" },
      { value: "350 333", label: "rader med bolag och personer i Clay under året" },
    ],
    cta: "Se hela Clayback 2026",
  },
  en: {
    eyebrow: "Clayback 2026 · Proof of experience",
    title: "Among the most experienced Clay builders in the world.",
    body: "Every year Clay sums up how much its users actually build. Niklas, founder of Mindwile, has been building in Clay since October 2024 — and in 2026 he landed in the global top tier. That is the experience you get when we build your system.",
    stats: [
      { value: "Top 3%", label: "of GTM Engineers worldwide building with Clay Functions" },
      { value: "328", label: "active days in Clay in 2026 — more than 97% of all users" },
      { value: "272,628", label: "AI data points run through Clay during the year" },
      { value: "350,333", label: "company and person rows in Clay during the year" },
    ],
    cta: "See the full Clayback 2026",
  },
} as const;

export function ClaybackProof({ lang = "sv" }: { lang?: "sv" | "en" }) {
  const t = copy[lang];
  return (
    <section aria-labelledby="clayback-proof-heading" className="!mt-0 bg-cb-magenta text-white">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cb-lime">{t.eyebrow}</p>
            <h2 id="clayback-proof-heading" className="mt-4 !font-sans text-3xl !font-black leading-[1.02] tracking-tight md:text-5xl">
              {t.title}
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-white/85">{t.body}</p>
            <Link
              to="/clayback-2026"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-cb-lime px-6 py-3 text-sm font-bold text-cb-dark transition hover:gap-3 hover:brightness-105"
            >
              {t.cta} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/20">
            {t.stats.map((s) => (
              <li key={s.value} className="flex flex-col bg-cb-magenta p-5 md:p-6">
                <span className="!font-sans text-3xl font-black leading-none tracking-tight text-cb-lime md:text-4xl">{s.value}</span>
                <span className="mt-3 text-sm leading-snug text-white/85">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
