import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site";
import { ReplayNotify } from "@/components/replay-notify";
import niklasPhoto from "@/assets/niklas.jpg.asset.json";

export const Route = createFileRoute("/live")({
  head: () => ({
    meta: [
      { title: "Mindwile Live — GTM-motorn med Niklas Gustavsson" },
      {
        name: "description",
        content:
          "30 minuter live, onsdagar 12:30 varannan vecka. Niklas Gustavsson om hur svenska B2B-bolag växer. En anmälan gäller hela höstsäsongens 10 sessioner.",
      },
      { property: "og:title", content: "Mindwile Live — GTM-motorn med Niklas Gustavsson" },
      {
        property: "og:description",
        content:
          "30 minuter live, onsdagar 12:30 varannan vecka. Tio sessioner i höst om signaldriven säljprocess, Clay, AI-agenter och GTM-stacken.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LivePage,
});




type Session = {
  date: string;
  iso: string;
  title: string;
  desc: string;
  replay?: string;
  youtubeId?: string;
};

const SESSIONS: Session[] = [
  {
    date: "Ons 12 aug",
    iso: "2026-08-12",
    title: "Bygg tillväxtkapacitet",
    desc: "Varför tillväxt handlar om kapacitet i systemet, inte fler aktiviteter — och hur du börjar bygga den.",
    replay: "/live/replay/tillvaxtkapacitet",
    youtubeId: "EuneioPPWeE",
  },
  {
    date: "Ons 26 aug",
    iso: "2026-08-26",
    title: "AI-agenter i säljprocessen",
    desc: "Vad AI faktiskt gör i en modern säljmotor, och vad den inte gör.",
  },
  {
    date: "Ons 9 sep",
    iso: "2026-09-09",
    title: "Signaldriven säljprocess",
    desc: "Hur ni identifierar vilka bolag som är redo att köpa av er just nu.",
  },
  {
    date: "Ons 23 sep",
    iso: "2026-09-23",
    title: "GTM-stacken",
    desc: "Vilka verktyg som faktiskt behövs, och vilka ni kan slänga.",
  },
  {
    date: "Ons 7 okt",
    iso: "2026-10-07",
    title: "Clay på 30 minuter",
    desc: "Vad Clay är, vad det gör, och varför Sveriges snabbast växande B2B-bolag använder det.",
  },
  {
    date: "Ons 21 okt",
    iso: "2026-10-21",
    title: "Från leadslista till autopilot",
    desc: "Hur ni går från manuell prospektering till en självgående maskin.",
  },
  {
    date: "Ons 4 nov",
    iso: "2026-11-04",
    title: "Reglaget på tillväxten",
    desc: "Vad krävs för att ni själva ska kunna styra hur många nya affärer som kommer in per månad?",
  },
  {
    date: "Ons 18 nov",
    iso: "2026-11-18",
    title: "Company Brain",
    desc: "Hur AI blir ert bolags kollektiva minne, och vad det gör med säljprocessen.",
  },
  {
    date: "Ons 2 dec",
    iso: "2026-12-02",
    title: "35 affärer på en månad",
    desc: "Anatomin av ett kundcase: vad som byggdes, hur det fungerar, vad ni kan ta med er.",
  },
  {
    date: "Ons 16 dec",
    iso: "2026-12-16",
    title: "Tillväxtplanen för 2027",
    desc: "De 3 tekniska investeringar som avgör om ni växer eller stagnerar nästa år.",
  },
];




function LivePage() {
  const reg = useRegistration();
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const now = new Date();
    setToday(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
        now.getDate(),
      ).padStart(2, "0")}`,
    );
  }, []);

  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const indexed = SESSIONS.map((s, i) => ({ s, i }));
  const pastList = indexed.filter(({ s }) => today !== null && s.iso < today);
  const upcomingList = indexed.filter(({ s }) => !(today !== null && s.iso < today));

  const renderSession = (s: Session, i: number, past: boolean) => {
    const [weekday, day, month] = s.date.split(" ");
    const checked = reg.all || reg.selected.includes(s.iso);
    return (
      <li
        key={s.date}
        className={
          "group flex items-start gap-5 py-6 md:gap-7 transition " +
          (past ? "opacity-70" : "")
        }
      >
        {!past && (
          <input
            type="checkbox"
            aria-label={`Anmäl mig till ${s.title}`}
            checked={checked}
            onChange={() => reg.toggle(s.iso)}
            className="mt-7 h-4.5 w-4.5 shrink-0 accent-[#e2542c]"
          />
        )}

        {/* Kalenderblad */}
        <div
          className={
            "shrink-0 w-[76px] overflow-hidden rounded-2xl border shadow-sm transition " +
            (past
              ? "border-ink/10 bg-ink/[0.03]"
              : "border-ink/10 bg-white group-hover:border-ember/50 group-hover:shadow-md")
          }
        >
          <div
            className={
              "py-1 text-center mono text-[9px] tracking-[0.22em] uppercase " +
              (past ? "bg-ink/40 text-white/70" : "bg-ink text-white/80")
            }
          >
            {weekday}
          </div>
          <div className="px-2 pt-2 pb-2.5 text-center">
            <div
              className={
                "text-3xl leading-none font-serif " + (past ? "text-ink/50" : "text-ink")
              }
            >
              {day}
            </div>
            <div
              className={
                "mt-1 mono text-[10px] tracking-[0.2em] uppercase " +
                (past ? "text-ink/40" : "text-ember")
              }
            >
              {month}
            </div>
          </div>
        </div>

        <div className="min-w-0 pt-1">
          <div className="mono text-[10px] tracking-[0.22em] uppercase text-ink/40">
            Session {String(i + 1).padStart(2, "0")} · 12:30
            {past && <span className="ml-2 text-ink/35">· Genomförd</span>}
          </div>
          <h3 className={"mt-1.5 text-xl font-medium " + (past ? "text-ink/70" : "")}>
            {s.title}
          </h3>
          <p
            className={
              "mt-1 text-sm leading-relaxed " + (past ? "text-ink/55" : "text-ink/70")
            }
          >
            {s.desc}
          </p>
          {past && s.replay ? (
            <a
              href={s.replay}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-1.5 text-xs font-medium text-ink hover:border-ember hover:text-ember transition"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              Se replay →
            </a>
          ) : (
            <div className="mt-0 flex flex-wrap items-center">
              <span
                aria-disabled="true"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-1.5 text-xs text-ink/35 cursor-not-allowed select-none"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                Se replay
              </span>
              <ReplayNotify
                sessionIso={s.iso}
                sessionTitle={s.title}
                allSessions={SESSIONS.map((x) => ({ iso: x.iso, title: x.title }))}
              />
            </div>
          )}
        </div>
      </li>
    );
  };

  return (

    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" />

      {/* Hero */}
      <section className="!mt-0">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 grid gap-12 md:grid-cols-[1.4fr_auto] md:items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs tracking-[0.18em] uppercase mono">
              <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
              Mindwile Live · GTM-motorn
            </div>

            <h1 className="mt-8 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
              <span className="italic-accent text-ember">30 minuter</span> om hur
              svenska B2B-bolag bygger{" "}
              <span className="relative inline-block">
                <span className="relative z-10">tillväxtkapacitet</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-ember-soft -z-0" />
              </span>{" "}
              istället för mer aktivitet.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">
              Onsdagar 12:30, varannan vecka. Inga slides om trender, bara det
              som faktiskt bygger en säljmotor just nu. Du anmäler dig en gång
              och får inbjudan till alla sessioner så länge du vill delta.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#sessioner"
                className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition shadow-lg shadow-ember/30"
              >
                Välj dina sessioner – anmäl dig nu →
              </a>
              <a
                href="#sessioner"
                className="rounded-full border-2 border-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-white transition"
              >
                Se alla 10 sessioner
              </a>
            </div>
          </div>

          {/* Niklas-kort */}
          <aside className="md:mt-4 md:sticky md:top-44">
            <div className="relative w-full md:w-[280px] rotate-2 rounded-3xl bg-ink text-white p-7 shadow-2xl shadow-ink/25 ring-1 ring-white/10">
              <div className="absolute -top-3 left-6 right-6 h-1.5 rounded-full bg-ember" />
              <div className="mono text-[10px] tracking-[0.28em] text-ember uppercase">
                Din värd
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-ember/20 ring-2 ring-ember">
                  <img
                    src={niklasPhoto.url}
                    alt="Niklas Gustavsson"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xl leading-tight">Niklas<br />Gustavsson</div>
                  <div className="mono text-[10px] tracking-[0.2em] uppercase text-white/50 mt-1">
                    Grundare, mindwile
                  </div>
                </div>
              </div>
              <div className="mt-6 h-px bg-white/15" />
              <ul className="mt-5 space-y-2 text-[13px] text-white/80">
                <li className="flex justify-between"><span className="text-white/50">Format</span><span>30 min live</span></li>
                <li className="flex justify-between"><span className="text-white/50">När</span><span>Ons 12:30</span></li>
                <li className="flex justify-between"><span className="text-white/50">Takt</span><span>Varannan vecka</span></li>
                <li className="flex justify-between"><span className="text-white/50">Pris</span><span>Kostnadsfritt</span></li>
              </ul>
              <div className="mt-6 flex items-center gap-2 mono text-[10px] tracking-[0.22em] uppercase text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
                10 sessioner i höst
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Vad det är */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1fr_1.6fr] items-start">
          <div className="md:sticky md:top-32">
            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Vad det är</div>
            <h2 className="mt-4 text-4xl leading-tight">
              GTM-motorn, <span className="italic-accent">live</span>.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              30 minuter live varannan onsdag klockan 12:30. Varje session har
              ett eget tema och tar upp en konkret del av hur en modern
              säljmotor byggs och drivs.
            </p>
            <p>
              Varje session inleds dessutom med{" "}
              <strong className="font-semibold text-ink">
                5 minuter nyheter i Clay
              </strong>{" "}
              — nya funktioner, uppdateringar och vad de faktiskt betyder i
              praktiken.
            </p>
            <p>
              Det är inget webinar med frågestund på slutet. Chatten är öppen
              hela tiden och vi tar era case direkt i sändningen.
            </p>

            <p>
              Du anmäler dig en enda gång. Sedan får du kalenderinbjudan och
              länk inför varje session automatiskt, så länge du vill delta, och
              kommer på de som är relevanta för dig.
            </p>
          </div>
        </div>
      </section>

      {/* Vem det är för */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Vem det är för</div>
        <h2 className="mt-4 text-4xl md:text-5xl leading-tight max-w-3xl">
          För er som växt på nätverket, och vet att det{" "}
          <span className="italic-accent">inte räcker framåt</span>.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-ink text-white p-8">
            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Rätt person</div>
            <ul className="mt-5 space-y-4 text-sm">
              {[
                "VD i svenskt B2B-bolag med 20 till 200 MSEK i omsättning",
                "Försäljningschef eller CRO som äger tillväxtmålet",
                "Head of Growth som ska koppla ihop signaler och bearbetning",
                "Tjänste-, SaaS- och konsultbolag som säljer till företag",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-ember shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-ink p-8">
            <div className="mono text-[11px] tracking-[0.22em] text-ink/50 uppercase">Inte för</div>
            <ul className="mt-5 space-y-4 text-sm text-ink/75">
              {[
                "Enskilda säljare som letar nya prospekteringstips",
                "Konsulter och byråer som vill sälja till oss",
                "Nyfikna som vill höra ännu ett AI-snack utan att göra något",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-ink/25 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink/55 leading-relaxed">
              Vi håller listan liten och relevant. Är du inte i målgruppen får du
              mer av vårt nyhetsbrev än av en halvtimme mitt i din arbetsdag.
            </p>
          </div>
        </div>
      </section>

      {/* Sessioner */}
      <section id="sessioner" className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Höstens säsong</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight max-w-3xl">
            10 sessioner, <span className="italic-accent">ett tema i taget</span>.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
            Du anmäler dig genom att kryssa i de sessioner du vill lyssna på.
            Vill du ha alla får du en stående inbjudan – och avregistrerar dig
            enkelt när du inte längre vill ha den.
          </p>

          {/* Tabbar */}
          <div className="mt-10 inline-flex rounded-full border border-ink/15 bg-white p-1">
            {[
              ["upcoming", `Kommande (${upcomingList.length})`],
              ["past", `Genomförda (${pastList.length})`],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key as "upcoming" | "past")}
                aria-pressed={tab === key}
                className={
                  "rounded-full px-5 py-2.5 text-sm font-medium transition " +
                  (tab === key
                    ? "bg-ink text-white shadow-sm"
                    : "text-ink/60 hover:text-ink")
                }
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "upcoming" ? (
            <>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-white cursor-pointer shadow-sm hover:bg-ink/90 transition">
                  <input
                    type="checkbox"
                    checked={reg.all}
                    onChange={reg.toggleAll}
                    className="h-4 w-4 accent-[#e2542c]"
                  />
                  <span className="text-sm font-semibold">
                    Anmäl mig till alla sessioner – stående inbjudan
                  </span>
                </label>

                <div className="relative group self-start sm:self-auto">
                  <button
                    type="button"
                    aria-label="Så funkar anmälan"
                    aria-describedby="anmalan-info"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink/50 cursor-help transition group-hover:border-ember group-hover:text-ember"
                  >
                    <span className="font-serif text-base leading-none">i</span>
                  </button>
                  <div
                    id="anmalan-info"
                    role="tooltip"
                    className="pointer-events-none absolute left-0 top-full z-30 mt-2 w-[min(28rem,90vw)] translate-y-1 rounded-2xl border border-ink/10 bg-white p-5 text-sm leading-relaxed text-ink/70 space-y-3 opacity-0 shadow-xl transition duration-150 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100"
                  >
                    <div className="mono text-[10px] tracking-[0.22em] uppercase text-ember">
                      Så funkar anmälan
                    </div>
                    <p>
                      Kryssa i en eller flera sessioner så öppnas en ruta där du fyller
                      i förnamn, efternamn, e-post och företag. Du får kalenderinbjudan
                      och länk till varje session du valt.
                    </p>
                    <p>
                      Väljer du <strong>”Anmäl mig till alla sessioner”</strong> får du en
                      stående inbjudan till hela säsongen – inget mer att göra, och du
                      avregistrerar dig när du inte längre vill ha inbjudan (länk finns i
                      varje mejl).
                    </p>
                    <p>Kostnadsfritt. Ingen inspelning delas utan din vetskap.</p>
                  </div>
                </div>
              </div>

              <ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {upcomingList.map(({ s, i }) => renderSession(s, i, false))}
              </ol>

              <p className="mt-10 text-sm text-ink/60 max-w-2xl">
                Kryssa i sessionerna ovan – dina uppgifter fyller du i rutan som dyker upp.
              </p>
            </>
          ) : (
            <>
              {pastList.length > 0 ? (
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  {pastList.map(({ s, i }) => (
                    <div
                      key={s.iso}
                      className="rounded-3xl border border-ink/10 bg-ink/[0.02] p-5"
                    >
                      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-ink shadow-sm">
                        <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
                          {s.youtubeId ? (
                            <a
                              href={s.replay ?? `https://youtu.be/${s.youtubeId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group absolute inset-0 block"
                              aria-label={`Spela upp replay: ${s.title}`}
                            >
                              <img
                                src={`https://img.youtube.com/vi/${s.youtubeId}/hqdefault.jpg`}
                                alt={`Replay: ${s.title}`}
                                className="absolute inset-0 h-full w-full object-cover"
                                loading="lazy"
                              />
                              <span className="absolute inset-0 flex items-center justify-center bg-ink/25 transition group-hover:bg-ink/35">
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition group-hover:scale-105">
                                  <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-ink" />
                                </span>
                              </span>
                            </a>
                          ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/[0.06] text-center">
                              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-white/80">
                                <span className="ml-0.5 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-ink/30" />
                              </span>
                              <span className="mono text-[10px] tracking-[0.22em] uppercase text-ink/45">
                                Inspelning kommer
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="mono text-[10px] tracking-[0.22em] uppercase text-ink/40">
                          Session {String(i + 1).padStart(2, "0")} · {s.date} · Genomförd
                        </div>
                        <h3 className="mt-1.5 text-xl font-medium text-ink/80">
                          {s.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink/60">
                          {s.desc}
                        </p>
                        {s.replay ? (
                          <a
                            href={s.replay}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-1.5 text-xs font-medium text-ink hover:border-ember hover:text-ember transition"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                            Öppna replay-sidan →
                          </a>
                        ) : (
                          <div className="flex flex-wrap items-center">
                            <span
                              aria-disabled="true"
                              className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-1.5 text-xs text-ink/35 cursor-not-allowed select-none"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                              Se replay
                            </span>
                            <ReplayNotify
                              sessionIso={s.iso}
                              sessionTitle={s.title}
                              allSessions={SESSIONS.map((x) => ({
                                iso: x.iso,
                                title: x.title,
                              }))}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-8 text-sm text-ink/60">
                  Inga genomförda sessioner ännu.
                </p>
              )}
            </>
          )}


        </div>
      </section>

      {/* Om Niklas */}
      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[auto_1fr] md:items-start">
        <div className="h-40 w-40 overflow-hidden rounded-3xl bg-ink shadow-xl shadow-ink/20">
          <img
            src={niklasPhoto.url}
            alt="Niklas Gustavsson, grundare av mindwile"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Om Niklas</div>
          <h2 className="mt-4 text-4xl leading-tight max-w-2xl">
            Niklas Gustavsson
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80 max-w-2xl">
            <p>
              Niklas är grundare av mindwile, Sveriges första Clay-fokuserade
              GTM- och RevOps-byrå. Han har byggt säljmotorer åt svenska
              B2B-bolag i över femton år, från manuell prospektering till
              signaldrivna system.
            </p>
            <p>
              Han jobbar varje dag i verktygen han pratar om. Det som visas live
              är sådant som körs i skarp drift hos kunder, inte teori från en
              rapport.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/niklas-gustavsson"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border-2 border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-white transition"
          >
            Följ Niklas på LinkedIn →
          </a>
        </div>
      </section>

      <RegistrationBanner reg={reg} />


      <SiteFooter />
    </div>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function useRegistration() {
  const [selected, setSelected] = useState<string[]>([]);
  const [all, setAll] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const upcoming = SESSIONS;
  const chosen = all ? upcoming.map((s) => s.iso) : selected;

  function toggle(iso: string) {
    if (all) {
      setAll(false);
      setSelected(upcoming.map((s) => s.iso).filter((x) => x !== iso));
      return;
    }
    setSelected((prev) =>
      prev.includes(iso) ? prev.filter((x) => x !== iso) : [...prev, iso],
    );
  }

  function toggleAll() {
    setAll((prev) => {
      if (!prev) setSelected([]);
      return !prev;
    });
  }

  function reset() {
    setState("idle");
    setSelected([]);
    setAll(false);
    setEmail("");
    setFirstName("");
    setLastName("");
    setCompany("");
    setMessage("");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value) || value.length > 254) {
      setState("error");
      setMessage("Ange en giltig e-postadress.");
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setState("error");
      setMessage("Fyll i förnamn och efternamn.");
      return;
    }
    if (chosen.length === 0) {
      setState("error");
      setMessage("Välj minst en session, eller kryssa i ”Anmäl mig till alla”.");
      return;
    }
    setState("saving");
    const { supabase } = await import("@/integrations/supabase/client");
    const rows = chosen.map((iso) => {
      const s = upcoming.find((x) => x.iso === iso)!;
      return {
        email: value,
        session_iso: iso,
        session_title: s.title.slice(0, 200),
        all_sessions: all,
        first_name: firstName.trim().slice(0, 100),
        last_name: lastName.trim().slice(0, 100),
        company: company.trim().slice(0, 150) || null,
      };
    });
    // Plain insert: upsert kräver UPDATE-rättigheter som publika besökare inte har.
    const { error } = await supabase.from("live_registrations").insert(rows);
    if (error) {
      if (error.code === "23505") {
        // Minst en dubblett – lägg in raderna en och en och hoppa över dubbletter.
        for (const row of rows) {
          const { error: rowError } = await supabase
            .from("live_registrations")
            .insert(row);
          if (rowError && rowError.code !== "23505") {
            setState("error");
            setMessage("Något gick fel. Försök igen om en stund.");
            return;
          }
        }
      } else {
        setState("error");
        setMessage("Något gick fel. Försök igen om en stund.");
        return;
      }
    }
    try {
      const { sendToClayWebhook } = await import("@/lib/clay-webhook.functions");
      await sendToClayWebhook({
        data: {
          type: "live_registration",
          email: value,
          first_name: firstName.trim().slice(0, 100),
          last_name: lastName.trim().slice(0, 100),
          company: company.trim().slice(0, 150) || null,
          all_sessions: all,
          sessions: chosen.map((iso) => ({
            iso,
            title: upcoming.find((x) => x.iso === iso)!.title.slice(0, 200),
          })),
        },
      });
    } catch {
      /* webhook får inte blockera anmälan */
    }
    try {
      const { identifyVisitor } = await import("@/lib/visitor-tracking");
      void identifyVisitor(value, {
        form: "live_registration",
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        company: company.trim() || null,
        all_sessions: all,
        sessions: chosen,
      });
    } catch {
      /* spårning får aldrig blockera anmälan */
    }
    setState("done");
    setMessage(
      all
        ? "Klart – du är anmäld till alla sessioner. Kalenderinbjudan kommer på mejl."
        : `Klart – du är anmäld till ${chosen.length} session${chosen.length > 1 ? "er" : ""}. Kalenderinbjudan kommer på mejl.`,
    );
  }

  return {
    selected, all, chosen, upcoming, toggle, toggleAll,
    email, setEmail, firstName, setFirstName, lastName, setLastName,
    company, setCompany, state, message, submit, reset,
  };
}

type Reg = ReturnType<typeof useRegistration>;

const fieldClass =
  "mt-1.5 w-full rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-ember";

function RegFields({ reg }: { reg: Reg }) {
  return (
    <form onSubmit={reg.submit}>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-ink/70">Förnamn</label>
          <input
            required
            maxLength={100}
            value={reg.firstName}
            onChange={(e) => reg.setFirstName(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink/70">Efternamn</label>
          <input
            required
            maxLength={100}
            value={reg.lastName}
            onChange={(e) => reg.setLastName(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="mt-3">
        <label className="block text-xs font-medium text-ink/70">E-postadress</label>
        <input
          type="email"
          required
          maxLength={254}
          value={reg.email}
          onChange={(e) => reg.setEmail(e.target.value)}
          placeholder="din@epost.se"
          className={fieldClass}
        />
      </div>
      <div className="mt-3">
        <label className="block text-xs font-medium text-ink/70">Företag</label>
        <input
          maxLength={150}
          value={reg.company}
          onChange={(e) => reg.setCompany(e.target.value)}
          className={fieldClass}
        />
      </div>

      {reg.state === "error" && (
        <p className="mt-3 text-sm text-ember">{reg.message}</p>
      )}

      <button
        type="submit"
        disabled={reg.state === "saving"}
        className="mt-4 w-full rounded-full bg-ember text-white px-6 py-3 text-sm font-medium hover:bg-ember/90 transition shadow-lg shadow-ember/30 disabled:opacity-50"
      >
        {reg.state === "saving"
          ? "Skickar…"
          : reg.all
            ? "Anmäl mig till alla →"
            : `Anmäl mig (${reg.chosen.length}) →`}
      </button>
    </form>
  );
}

function RegistrationBanner({ reg }: { reg: Reg }) {
  const open = reg.chosen.length > 0 || reg.state === "done";
  if (!open) return null;
  return (
    <div className="fixed z-40 inset-x-4 bottom-4 max-h-[70vh] overflow-y-auto lg:inset-x-auto lg:bottom-auto lg:right-6 lg:top-44 lg:w-[320px]">
      <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-2xl shadow-ink/15">
        {reg.state === "done" ? (
          <div>
            <div className="mono text-[10px] tracking-[0.22em] text-ember uppercase">
              Anmälan mottagen
            </div>
            <p className="mt-3 text-sm leading-relaxed">{reg.message}</p>
            <button
              type="button"
              onClick={reg.reset}
              className="mt-4 text-xs text-ink/60 underline underline-offset-4 hover:text-ember transition"
            >
              Anmäl en till adress
            </button>
          </div>
        ) : (
          <>
            <div className="mono text-[10px] tracking-[0.22em] text-ember uppercase">
              Din anmälan
            </div>
            <p className="mt-2 text-sm text-ink/70">
              {reg.all
                ? `Alla ${reg.upcoming.length} sessioner valda.`
                : `${reg.chosen.length} session${reg.chosen.length > 1 ? "er" : ""} vald${reg.chosen.length > 1 ? "a" : ""}.`}
            </p>
            <div className="mt-4">
              <RegFields reg={reg} />
            </div>
            <p className="mt-3 text-[11px] text-ink/50">
              Kostnadsfritt. Avanmäl när du vill.
            </p>
          </>
        )}
      </div>
    </div>
  );
}




