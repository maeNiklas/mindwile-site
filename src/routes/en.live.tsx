import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site";
import { ReplayNotify } from "@/components/replay-notify";
import niklasPhoto from "@/assets/niklas.jpg.asset.json";

export const Route = createFileRoute("/en/live")({
  head: () => ({
    meta: [
      { title: "Mindwile Live — The GTM engine with Niklas Gustavsson" },
      {
        name: "description",
        content:
          "30 minutes live every other Wednesday at 12:30. Niklas Gustavsson on how Swedish B2B companies grow. One registration covers all 10 autumn sessions.",
      },
      { property: "og:title", content: "Mindwile Live — The GTM engine with Niklas Gustavsson" },
      {
        property: "og:description",
        content:
          "30 minutes live every other Wednesday at 12:30. Ten autumn sessions on signal-driven sales, Clay, AI agents and the GTM stack.",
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
  originalTitle: string;
  desc: string;
  replay?: string;
  youtubeId?: string;
};

const SESSIONS: Session[] = [
  {
    date: "Wed 12 Aug",
    iso: "2026-08-12",
    title: "Build capacity for growth",
    originalTitle: "Bygg tillväxtkapacitet",
    desc: "Why growth is about capacity in the system, not more activities — and how to start building it.",
    replay: "/en/live/replay/growth-capacity",
    youtubeId: "EuneioPPWeE",
  },
  {
    date: "Wed 26 Aug",
    iso: "2026-08-26",
    title: "AI agents in the sales process",
    originalTitle: "AI-agenter i säljprocessen",
    desc: "What AI actually does in a modern sales engine — and what it does not.",
  },
  {
    date: "Wed 9 Sep",
    iso: "2026-09-09",
    title: "Signal-driven sales",
    originalTitle: "Signaldriven säljprocess",
    desc: "How to identify companies ready to buy from you right now.",
  },
  {
    date: "Wed 23 Sep",
    iso: "2026-09-23",
    title: "The GTM stack",
    originalTitle: "GTM-stacken",
    desc: "Which tools you actually need, and which you can drop.",
  },
  {
    date: "Wed 7 Oct",
    iso: "2026-10-07",
    title: "Clay in 30 minutes",
    originalTitle: "Clay på 30 minuter",
    desc: "What Clay is, what it does, and why Sweden’s fastest-growing B2B companies use it.",
  },
  {
    date: "Wed 21 Oct",
    iso: "2026-10-21",
    title: "From lead list to autopilot",
    originalTitle: "Från leadslista till autopilot",
    desc: "How to move from manual prospecting to a self-running machine.",
  },
  {
    date: "Wed 4 Nov",
    iso: "2026-11-04",
    title: "Taking control of growth",
    originalTitle: "Reglaget på tillväxten",
    desc: "What does it take to control how many new deals you bring in each month?",
  },
  {
    date: "Wed 18 Nov",
    iso: "2026-11-18",
    title: "Company Brain",
    originalTitle: "Company Brain",
    desc: "How AI becomes your company’s collective memory and what that means for sales.",
  },
  {
    date: "Wed 2 Dec",
    iso: "2026-12-02",
    title: "35 deals in one month",
    originalTitle: "35 affärer på en månad",
    desc: "Inside a client case: what was built, how it works and what you can learn from it.",
  },
  {
    date: "Wed 16 Dec",
    iso: "2026-12-16",
    title: "The growth plan for 2027",
    originalTitle: "Tillväxtplanen för 2027",
    desc: "The 3 technology investments that determine whether you grow or stagnate next year.",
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
            aria-label={`Sign me up for ${s.title}`}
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
            {past && <span className="ml-2 text-ink/35">· Completed</span>}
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
              Watch replay →
            </a>
          ) : (
            <div className="mt-0 flex flex-wrap items-center">
              <span
                aria-disabled="true"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-1.5 text-xs text-ink/35 cursor-not-allowed select-none"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                Watch replay
              </span>
              <ReplayNotify
                sessionIso={s.iso}
                lang="en"
                sessionTitle={s.originalTitle}
                allSessions={SESSIONS.map((x) => ({ iso: x.iso, title: x.originalTitle }))}
              />
            </div>
          )}
        </div>
      </li>
    );
  };

  return (

    <div className="min-h-screen bg-white text-ink">
      <SiteHeader theme="dark" lang="en" />

      {/* Hero */}
      <section className="!mt-0">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 grid gap-12 md:grid-cols-[1.4fr_auto] md:items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs tracking-[0.18em] uppercase mono">
              <span className="h-2 w-2 rounded-full bg-ember animate-pulse" />
              Mindwile Live · The GTM engine
            </div>

            <h1 className="mt-8 text-4xl md:text-5xl leading-[1.05] max-w-3xl">
              <span className="italic-accent text-ember">30 minutes</span> on how
              Swedish B2B companies build{" "}
              <span className="relative inline-block">
                <span className="relative z-10">capacity for growth</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-ember-soft -z-0" />
              </span>{" "}
              instead of more activity.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">
              Every other Wednesday at 12:30. No slides about trends, just what
              actually builds a sales engine today. Sign up once
              and get invitations to all sessions for as long as you want to participate.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#sessioner"
                className="rounded-full bg-ember text-white px-7 py-3.5 text-sm font-medium hover:bg-ember/90 transition shadow-lg shadow-ember/30"
              >
                Choose your sessions – sign up now →
              </a>
              <a
                href="#sessioner"
                className="rounded-full border-2 border-ink px-7 py-3.5 text-sm font-medium hover:bg-ink hover:text-white transition"
              >
                View all 10 sessions
              </a>
            </div>
          </div>

          {/* Niklas-kort */}
          <aside className="md:mt-4 md:sticky md:top-44">
            <div className="relative w-full md:w-[280px] rotate-2 rounded-3xl bg-ink text-white p-7 shadow-2xl shadow-ink/25 ring-1 ring-white/10">
              <div className="absolute -top-3 left-6 right-6 h-1.5 rounded-full bg-ember" />
              <div className="mono text-[10px] tracking-[0.28em] text-ember uppercase">
                Your host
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
                    Founder, mindwile
                  </div>
                </div>
              </div>
              <div className="mt-6 h-px bg-white/15" />
              <ul className="mt-5 space-y-2 text-[13px] text-white/80">
                <li className="flex justify-between"><span className="text-white/50">Format</span><span>30 min live</span></li>
                <li className="flex justify-between"><span className="text-white/50">When</span><span>Wed 12:30</span></li>
                <li className="flex justify-between"><span className="text-white/50">Frequency</span><span>Every other week</span></li>
                <li className="flex justify-between"><span className="text-white/50">Price</span><span>Free</span></li>
              </ul>
              <div className="mt-6 flex items-center gap-2 mono text-[10px] tracking-[0.22em] uppercase text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
                10 sessions this autumn
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* What it is */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[1fr_1.6fr] items-start">
          <div className="md:sticky md:top-32">
            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">What it is</div>
            <h2 className="mt-4 text-4xl leading-tight">
              The GTM engine, <span className="italic-accent">live</span>.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              30 minutes live every other Wednesday at 12:30. Each session has
              its own theme and explores a practical aspect of building
              and running a modern sales engine.
            </p>
            <p>
              Each session also starts with{" "}
              <strong className="font-semibold text-ink">
                5 minutes of Clay updates
              </strong>{" "}
              — new features, updates and what they actually mean in
              practice.
            </p>
            <p>
              This is not a webinar with a Q&A at the end. The chat is open
              throughout and we tackle your real cases live.
            </p>

            <p>
              Sign up once. You automatically receive a calendar invitation and
              link before each session for as long as you want to participate.
              Join the ones relevant to you.
            </p>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">Who it is for</div>
        <h2 className="mt-4 text-4xl md:text-5xl leading-tight max-w-3xl">
          For those who have grown through their network and know that{" "}
          <span className="italic-accent">it will not be enough going forward</span>.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-ink text-white p-8">
            <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">A good fit</div>
            <ul className="mt-5 space-y-4 text-sm">
              {[
                "CEO of a Swedish B2B company with SEK 20–200 million in revenue",
                "Sales director or CRO responsible for growth targets",
                "Head of Growth connecting signals and outreach",
                "Service, SaaS and consulting companies selling to businesses",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-ember shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-ink p-8">
            <div className="mono text-[11px] tracking-[0.22em] text-ink/50 uppercase">Not for</div>
            <ul className="mt-5 space-y-4 text-sm text-ink/75">
              {[
                "Individual salespeople looking for new prospecting tips",
                "Consultants and agencies looking to sell to us",
                "Anyone looking for another AI talk without taking action",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-ink/25 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink/55 leading-relaxed">
              We keep the list small and relevant. If you are not in the target audience,
              you will get more from our newsletter than from half an hour in your workday.
            </p>
          </div>
        </div>
      </section>

      {/* Sessioner */}
      <section id="sessioner" className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">The autumn season</div>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight max-w-3xl">
            10 sessions, <span className="italic-accent">one topic at a time</span>.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
            Sign up by selecting the sessions you want to attend.
            Choose all for an ongoing invitation — and easily unsubscribe
            when you no longer want it.
          </p>

          {/* Tabbar */}
          <div className="mt-10 inline-flex rounded-full border border-ink/15 bg-white p-1">
            {[
              ["upcoming", `Upcoming (${upcomingList.length})`],
              ["past", `Completeda (${pastList.length})`],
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
                    Sign me up for all sessions – ongoing invitation
                  </span>
                </label>

                <div className="relative group self-start sm:self-auto">
                  <button
                    type="button"
                    aria-label="How registration works"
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
                      How registration works
                    </div>
                    <p>
                      Select one or more sessions to open a form where you enter
                      your first name, last name, email and company. You receive a calendar invitation
                      and link to each chosen session.
                    </p>
                    <p>
                      Choose <strong>“Sign me up for all sessions”</strong> for an
                      ongoing invitation to the whole season — nothing more to do. You
                      unsubscribe when you no longer want invitations (a link is included in
                      every email).
                    </p>
                    <p>Free. No recording is shared without your knowledge.</p>
                  </div>
                </div>
              </div>

              <ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {upcomingList.map(({ s, i }) => renderSession(s, i, false))}
              </ol>

              <p className="mt-10 text-sm text-ink/60 max-w-2xl">
                Select your sessions above — enter your details in the form that appears.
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
                              aria-label={`Play replay: ${s.title}`}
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
                                Recording coming soon
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="mono text-[10px] tracking-[0.22em] uppercase text-ink/40">
                          Session {String(i + 1).padStart(2, "0")} · {s.date} · Completed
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
                            Open replay page →
                          </a>
                        ) : (
                          <div className="flex flex-wrap items-center">
                            <span
                              aria-disabled="true"
                              className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-1.5 text-xs text-ink/35 cursor-not-allowed select-none"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                              Watch replay
                            </span>
                            <ReplayNotify
                              sessionIso={s.iso}
                              lang="en"
                sessionTitle={s.originalTitle}
                              allSessions={SESSIONS.map((x) => ({
                                iso: x.iso,
                                title: x.originalTitle,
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
                  No past sessions yet.
                </p>
              )}
            </>
          )}


        </div>
      </section>

      {/* About Niklas */}
      <section className="mx-auto max-w-6xl px-6 py-20 grid gap-12 md:grid-cols-[auto_1fr] md:items-start">
        <div className="h-40 w-40 overflow-hidden rounded-3xl bg-ink shadow-xl shadow-ink/20">
          <img
            src={niklasPhoto.url}
            alt="Niklas Gustavsson, founder of mindwile"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <div className="mono text-[11px] tracking-[0.22em] text-ember uppercase">About Niklas</div>
          <h2 className="mt-4 text-4xl leading-tight max-w-2xl">
            Niklas Gustavsson
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80 max-w-2xl">
            <p>
              Niklas is the founder of mindwile, Sweden’s first Clay-focused
              GTM and RevOps agency. He has built sales engines for Swedish
              B2B companies for over fifteen years, from manual prospecting to
              signal-driven systems.
            </p>
            <p>
              He works in these tools every day. What is shown live
              is running in production for clients, not theory from a
              report.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/niklas-gustavsson"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border-2 border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-white transition"
          >
            Follow Niklas on LinkedIn →
          </a>
        </div>
      </section>

      <RegistrationBanner reg={reg} />


      <SiteFooter lang="en" />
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
      setMessage("Enter a valid email address.");
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setState("error");
      setMessage("Enter your first and last name.");
      return;
    }
    if (chosen.length === 0) {
      setState("error");
      setMessage("Choose at least one session, or select “Sign me up for all”.");
      return;
    }
    setState("saving");
    const { supabase } = await import("@/integrations/supabase/client");
    const rows = chosen.map((iso) => {
      const s = upcoming.find((x) => x.iso === iso);
      if (!s) throw new Error("Unknown session");
      return {
        email: value,
        session_iso: iso,
        session_title: s.originalTitle.slice(0, 200),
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
            setMessage("Something went wrong. Please try again shortly.");
            return;
          }
        }
      } else {
        setState("error");
        setMessage("Something went wrong. Please try again shortly.");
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
            title: (upcoming.find((x) => x.iso === iso)?.originalTitle ?? "").slice(0, 200),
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
        ? "You are registered for all sessions. Your calendar invitation will arrive by email."
        : `You are registered for ${chosen.length} session${chosen.length > 1 ? "s" : ""}. Your calendar invitation will arrive by email.`,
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
          <label className="block text-xs font-medium text-ink/70">First name</label>
          <input
            required
            maxLength={100}
            value={reg.firstName}
            onChange={(e) => reg.setFirstName(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink/70">Last name</label>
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
        <label className="block text-xs font-medium text-ink/70">Email address</label>
        <input
          type="email"
          required
          maxLength={254}
          value={reg.email}
          onChange={(e) => reg.setEmail(e.target.value)}
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>
      <div className="mt-3">
        <label className="block text-xs font-medium text-ink/70">Company</label>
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
          ? "Sending…"
          : reg.all
            ? "Sign me up for all →"
            : `Sign me up (${reg.chosen.length}) →`}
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
              Registration received
            </div>
            <p className="mt-3 text-sm leading-relaxed">{reg.message}</p>
            <button
              type="button"
              onClick={reg.reset}
              className="mt-4 text-xs text-ink/60 underline underline-offset-4 hover:text-ember transition"
            >
              Register another email address
            </button>
          </div>
        ) : (
          <>
            <div className="mono text-[10px] tracking-[0.22em] text-ember uppercase">
              Your registration
            </div>
            <p className="mt-2 text-sm text-ink/70">
              {reg.all
                ? `All ${reg.upcoming.length} sessions selected.`
                : `${reg.chosen.length} session${reg.chosen.length > 1 ? "s" : ""} selected.`}
            </p>
            <div className="mt-4">
              <RegFields reg={reg} />
            </div>
            <p className="mt-3 text-[11px] text-ink/50">
              Free. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </div>
  );
}




