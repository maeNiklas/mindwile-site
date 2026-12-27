import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoInk from "@/assets/mindwile-logo-ink.png.asset.json";
import logoCream from "@/assets/mindwile-logo-cream.png.asset.json";
import clayLogo from "@/assets/clay-logo.png.asset.json";
import { SiteBanner } from '@/components/site-banner';
import { siteLanguageDestination } from '@/lib/site-language';


export type Lang = "sv" | "en";

type NavItem = {
  to: string;
  label: string;
  tm?: boolean;
  children?: { to: string; label: string; group?: string }[];
};

const navSv: NavItem[] = [
  {
    to: "/for-vem/vd-grundare",
    label: "Lösningar",
    children: [
      { to: "/for-vem/vd-grundare", label: "VD och grundare", group: "Per roll" },
      { to: "/for-vem/saljchef", label: "Säljchef och CCO", group: "Per roll" },
      { to: "/for-vem/specialist", label: "Specialister och konsulter", group: "Per roll" },
      { to: "/for-vem/marknad-revops", label: "Marknad och RevOps", group: "Per roll" },
      { to: "/erbjudande/saas", label: "SaaS-bolag", group: "Per bransch" },
      { to: "/erbjudande/tjanster", label: "Tjänste- & konsultbolag", group: "Per bransch" },
      { to: "/erbjudande/medtech", label: "MedTech", group: "Per bransch" },
    ],
  },
  { to: "/clay", label: "Clay" },
  { to: "/gtm-engineers", label: "GTM Engineers" },
];

const navEn: NavItem[] = [
  {
    to: "/en/for/ceo-founder",
    label: "Solutions",
    children: [
      { to: "/en/for/ceo-founder", label: "CEOs and founders", group: "By role" },
      { to: "/en/for/sales-leader", label: "Sales leaders and CCOs", group: "By role" },
      { to: "/en/for/specialist", label: "Specialists and consultants", group: "By role" },
      { to: "/en/for/marketing-revops", label: "Marketing and RevOps", group: "By role" },
      { to: "/en/offering/saas", label: "SaaS companies", group: "By industry" },
      { to: "/en/offering/services", label: "Services & consulting", group: "By industry" },
      { to: "/en/offering/medtech", label: "MedTech", group: "By industry" },
    ],
  },
  { to: "/en/clay", label: "Clay" },
  { to: "/en/gtm-engineers", label: "GTM Engineers" },
];


const copy = {
  sv: {
    login: "Logga in",
    cta: "Prata med oss",
    ctaTo: "/boka",
    book: "Boka samtal",
    home: "/",
    others: [
      { to: "/en", flag: "🇬🇧", label: "Switch to English" },
    ],
  },
  en: {
    login: "Log in",
    cta: "Talk to us",
    ctaTo: "/en/contact",
    book: "Book a call",
    home: "/en",
    others: [
      { to: "/", flag: "🇸🇪", label: "Byt till svenska" },
    ],
  },
} as const;


export function Logo({
  variant = "ink",
  size = "sm",
  height,
  lang = "sv",
}: {
  variant?: "ink" | "cream";
  size?: "sm" | "lg";
  height?: number;
  lang?: Lang;
}) {
  const src = variant === "ink" ? logoInk.url : logoCream.url;
  const h = height ?? (size === "lg" ? 140 : 140);
  return (
    <Link to={copy[lang].home as any} className="inline-flex items-center" aria-label="Mindwile">
      <img src={src} alt="Mindwile" style={{ height: h, width: "auto", transition: "height 300ms ease" }} />
    </Link>
  );
}


export function ClayWordmark({
  className = "",
}: {
  className?: string;
  variant?: "ink" | "cream";
}) {
  return (
    <img
      src={clayLogo.url}
      alt="Clay"
      className={"inline-block align-middle h-[1.1em] w-auto " + className}
      style={{ background: "transparent" }}
    />
  );
}

export function SiteHeader({ active, admin = false, theme = "dark", lang = "sv", overlay = false }: { active?: string; admin?: boolean; theme?: "light" | "dark"; lang?: Lang; overlay?: boolean }) {
  const nav = lang === "en" ? navEn : navSv;
  const t = copy[lang];
  const pathname = useRouterState({ select: state => state.location.pathname });
  const isNavActive = (item: NavItem) => active === item.label || pathname === item.to || pathname.startsWith(item.to + '/') || !!item.children?.some(c => pathname === c.to);
  const languageLinks = t.others.map(other => ({ ...other, to: siteLanguageDestination(pathname, lang === 'en' ? 'sv' : 'en') }));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => setIsDesktop(mq.matches);
    onScroll();
    onMq();
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);
  useEffect(() => {
    if (open) setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const dark = theme === "dark";
  const headerHeight = isDesktop ? (scrolled ? 80 : 160) : (scrolled ? 64 : 96);
  const logoHeight = isDesktop ? (scrolled ? 70 : 140) : (scrolled ? 44 : 64);
  return (
    <header
      className={
        overlay
          ? "fixed top-0 inset-x-0 z-40 transition-colors duration-300 " +
            (scrolled ? "border-b border-white/10 bg-ink/95 backdrop-blur" : "border-b border-transparent bg-transparent")
          : dark
          ? "border-b border-white/10 bg-ink/95 backdrop-blur sticky top-0 z-40"
          : "border-b border-border/60 bg-background/85 backdrop-blur sticky top-0 z-40"
      }
    >
      <div
        className="mx-auto max-w-6xl px-4 md:px-6 flex items-center justify-between transition-[height] duration-300 ease-out"
        style={{ height: headerHeight }}
      >
        <Logo variant={dark ? "cream" : "ink"} height={logoHeight} lang={lang} />
        {admin ? (
          <Link
            to="/admin"
            className={
              "rounded-full px-5 py-2.5 text-[13.5px] font-medium transition " +
              (dark
                ? "border border-white/20 text-white hover:bg-white/10"
                : "border border-border hover:bg-muted")
            }
          >
            Hem
          </Link>
        ) : (
          <>
            <nav className="hidden md:flex items-center gap-8 text-[16.5px] font-semibold tracking-wide">
              {nav.map((n) => {
                const linkClass =
                  "transition-colors duration-200 border-b-2 pb-1 " +
                  (dark
                    ? isNavActive(n)
                      ? "text-white border-white"
                      : "text-white/80 border-transparent hover:text-white hover:border-white/70"
                    : isNavActive(n)
                      ? "text-foreground border-ember"
                      : "text-foreground border-transparent hover:border-ember");

                const label = n.tm ? (
                  <span className="inline-flex items-start">
                    {n.label}
                    <sup className="ml-0.5 text-[0.62em] font-medium leading-none">™</sup>
                  </span>
                ) : (
                  n.label
                );

                if (!n.children) {
                  return (
                    <Link key={n.to} to={n.to as any} className={linkClass}>
                      {label}
                    </Link>
                  );
                }

                return (
                  <div key={n.to} className="relative group">
                    <Link to={n.to as any} className={linkClass + " inline-flex items-center gap-1.5"}>
                      {label}
                      <svg
                        viewBox="0 0 10 6"
                        width="10"
                        height="6"
                        fill="currentColor"
                        aria-hidden
                        className="mt-0.5 opacity-70 transition-transform duration-200 group-hover:rotate-180 group-hover:opacity-100"
                      >
                        <path d="M0 0h10L5 6z" />
                      </svg>
                    </Link>
                    <div className="absolute left-0 top-full z-[100] pt-3 opacity-0 invisible translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 focus-within:opacity-100 focus-within:visible focus-within:translate-y-0">
                      <div
                        className={
                          "min-w-[230px] rounded-xl border p-1.5 shadow-lg " +
                          (dark ? "border-white/15 bg-ink opacity-100" : "border-border bg-white")
                        }
                      >
                        {n.children.map((c, ci) => (
                          <div key={c.to + c.label}>
                          {c.group && c.group !== n.children![ci - 1]?.group && (
                            <div className={"px-3 pb-1 pt-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] " + (ci > 0 ? "mt-1 border-t " : "") + (dark ? "border-white/10 text-white/50" : "border-border text-muted-foreground")}>{c.group}</div>
                          )}
                          <Link
                            to={c.to as any}
                            className={
                              "block rounded-lg px-3 py-2.5 text-[14px] font-medium transition " +
                              (dark
                                ? "text-white/85 hover:bg-white/10 hover:text-white"
                                : "text-foreground hover:bg-muted")
                            }
                          >
                            {c.label}
                          </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
              <Link
                to={t.ctaTo as any}
                className={
                  "inline-flex items-center rounded-full px-4 py-2 text-[14.5px] font-semibold tracking-normal transition " +
                  (dark ? "bg-white text-ink hover:bg-white/90" : "bg-primary text-primary-foreground hover:bg-primary/90")
                }
              >
                {t.book}
              </Link>
              <div className="relative group">
                <button
                  type="button"
                  aria-label="Byt språk / Change language"
                  className={
                    "inline-flex items-center justify-center h-7 w-7 rounded-full border overflow-hidden bg-white text-[15px] leading-none transition " +
                    (dark ? "border-white/25 hover:bg-white/90" : "border-border hover:bg-muted")
                  }
                >
                  <span aria-hidden>{t.others[0].flag}</span>
                </button>

                <div className="absolute right-0 top-full pt-2 opacity-0 invisible translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 focus-within:opacity-100 focus-within:visible focus-within:translate-y-0">
                  <div
                    className={
                      "min-w-[190px] rounded-xl border p-1.5 shadow-lg " +
                      (dark ? "border-white/15 bg-ink" : "border-border bg-background")
                    }
                  >
                    {languageLinks.map((o) => (
                      <Link
                        key={o.to}
                        to={o.to as any}
                        aria-label={o.label}
                        className={
                          "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] transition " +
                          (dark ? "text-white/85 hover:bg-white/10" : "text-foreground hover:bg-muted")
                        }
                      >
                        <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-white shadow-sm text-[14px] leading-none">
                          {o.flag}
                        </span>
                        {o.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>






            </nav>
            <button
              type="button"
              aria-label={lang === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? "Stäng meny" : "Öppna meny")}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={
                "md:hidden inline-flex items-center justify-center h-11 w-11 rounded-full border transition " +
                (dark
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-border text-foreground hover:bg-muted")
              }
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {open ? (
                  <>
                    <path d="M6 6l12 12" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </>
        )}
      </div>
      {!admin && open && (
        <div
          className={
            "md:hidden border-t " +
            (dark ? "border-white/10 bg-ink" : "border-border bg-background")
          }
        >
          <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1 text-[15px]">
            {nav.map((n) => (
              <div key={n.to}>
                <Link
                  to={n.to as any}
                  onClick={() => setOpen(false)}
                  className={
                    "block rounded-lg px-3 py-3 transition " +
                    (dark
                      ? isNavActive(n)
                        ? "bg-white/10 text-white"
                        : "text-white/85 hover:bg-white/5"
                      : isNavActive(n)
                        ? "bg-muted text-foreground"
                        : "text-foreground hover:bg-muted")
                  }
                >
                  {n.label}
                  {n.tm && <sup className="ml-0.5 text-[0.62em] font-medium leading-none">™</sup>}
                </Link>
                {n.children && (
                  <div className="ml-3 flex flex-col gap-1 border-l border-current/10 pl-3">
                    {n.children.map((c, ci) => (
                      <div key={c.to + c.label} className="flex flex-col">
                      {c.group && c.group !== n.children![ci - 1]?.group && (
                        <div className={"px-3 pb-1 pt-2 font-mono text-[10.5px] uppercase tracking-[0.16em] " + (dark ? "text-white/50" : "text-muted-foreground")}>{c.group}</div>
                      )}
                      <Link
                        to={c.to as any}
                        onClick={() => setOpen(false)}
                        className={
                          "rounded-lg px-3 py-2.5 text-[14px] transition " +
                          (dark ? "text-white/70 hover:bg-white/5" : "text-muted-foreground hover:bg-muted")
                        }
                      >
                        {c.label}
                      </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to={t.ctaTo as any}
              onClick={() => setOpen(false)}
              className={
                "mt-2 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition " +
                (dark ? "bg-white text-ink hover:bg-white/90" : "bg-primary text-primary-foreground hover:bg-primary/90")
              }
            >
              {t.book}
            </Link>
            {languageLinks.map((o) => (
              <Link
                key={o.to}
                to={o.to as any}
                onClick={() => setOpen(false)}
                aria-label={o.label}
                className={
                  "mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition border " +
                  (dark
                    ? "border-white/25 text-white hover:bg-white/10"
                    : "border-border text-foreground hover:bg-muted")
                }
              >
                <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-white shadow-sm text-[16px] leading-none">
                  {o.flag}
                </span>
                {o.label}
              </Link>
            ))}



          </nav>
        </div>
      )}
      {!admin && !overlay && <SiteBanner />}
    </header>
  );
}



export function SiteFooter({ lang = "sv" }: { lang?: Lang }) {
  const en = lang === "en";
  const pathname = useRouterState({ select: state => state.location.pathname });
  const fi = false;
  const links = en
    ? [
        { to: "/en", label: "Home" },
        { to: "/en/about", label: "About Mindwile" },
        { to: "/en/contact", label: copy.en.cta },
        { to: "/en/news", label: "News" },
        { to: "/en/lunch-learn", label: "Lunch & Learn" },
        { to: "/en/live", label: "Mindwile Live" },
        { to: "/en/gtm-engineers", label: "GTM Engineers" },
        { to: "/en/work-as-gtm-engineer", label: "Work as a GTM Engineer" },
      ]
    : [
        { to: "/", label: "Start" },
        { to: "/om-mindwile", label: "Om Mindwile" },
        { to: "/boka", label: copy.sv.cta },
        { to: "/nyheter", label: "Nyheter" },
        { to: "/clayback-2026", label: "Clayback 2026" },
        { to: "/lunch-learn", label: "Lunch & Learn" },
        { to: "/live", label: "Mindwile Live" },
        { to: "/gtm-engineers", label: "GTM Engineers" },
        { to: "/jobba-som-gtm-engineer", label: "Jobba som GTM Engineer" },
      ];

  const langLinks = en
    ? [{ to: siteLanguageDestination(pathname, 'sv'), label: "Svenska" }]
    : [{ to: siteLanguageDestination(pathname, 'en'), label: "English" }];

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo variant="cream" size="lg" lang={lang} />
          <p className="mt-5 text-sm text-ink-foreground/70 max-w-xs leading-relaxed">
            {fi
              ? "Rakennamme järjestelmävetoista kasvua B2B-yrityksille: kartoitettu markkina, rakennettu Clayssa."
              : en
              ? "We build operating systems for sales for B2B companies. Market mapped and built in Clay."
              : "Vi bygger operativsystem för försäljning för B2B-bolag, med kartlagd marknad, byggt i Clay."}
          </p>
        </div>
        <div>
          <div className="mono text-xs font-semibold tracking-[0.18em] text-ink-foreground mb-4">{fi ? "SIVUT" : en ? "PAGES" : "SIDOR"}</div>
          <ul className="space-y-2.5 text-sm">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to as any} className="hover:text-ember transition">{l.label}</Link>
              </li>
            ))}
            <li>
              <a href="https://report.mindwile.app/" target="_blank" rel="noopener noreferrer" className="hover:text-ember transition">{copy[lang].login}</a>
            </li>
            {langLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to as any} className="hover:text-ember transition">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mono text-xs font-semibold tracking-[0.18em] text-ink-foreground mb-4">{fi ? "YHTEYSTIEDOT" : en ? "CONTACT" : "KONTAKT"}</div>
          <ul className="space-y-2.5 text-sm text-ink-foreground/85">
            <li>info@mindwile.com</li>
            <li>{fi ? "Tukholma, Ruotsi" : en ? "Stockholm, Sweden" : "Stockholm, Sverige"}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-5 flex justify-between text-xs text-ink-foreground/60">
          <span>© 2026 Mindwile · <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="hover:text-ember transition">{en ? "Hosted on Vercel" : "Hostad på Vercel"}</a></span>
          <span>{fi ? "Järjestelmävetoista kasvua" : en ? "Operating system for sales" : "Operativsystem för försäljning"}</span>
        </div>
      </div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow mono">{children}</div>;
}

export function SignalWave({ className = "" }: { className?: string }) {
  // Particle field / signal points — mostly quiet dots with a few pulsing.
  // Deterministic positions so SSR and client render identically.
  const particles = [
    // [x, y, r, opacity]
    [18, 22, 1.2, 0.25], [42, 88, 1.6, 0.35], [64, 40, 1.1, 0.2],
    [88, 70, 1.4, 0.3], [104, 18, 1.0, 0.22], [122, 54, 1.3, 0.28],
    [148, 96, 1.5, 0.32], [162, 32, 1.1, 0.24], [180, 66, 1.7, 0.4],
    [198, 12, 1.0, 0.2], [212, 82, 1.3, 0.3], [232, 46, 1.2, 0.26],
    [252, 74, 1.5, 0.34], [268, 22, 1.1, 0.24], [286, 58, 1.4, 0.32],
    [302, 92, 1.6, 0.36], [318, 34, 1.2, 0.26], [334, 68, 1.3, 0.3],
    [352, 14, 1.0, 0.22], [368, 78, 1.5, 0.34], [384, 44, 1.2, 0.28],
    [30, 60, 1.1, 0.22], [76, 100, 1.3, 0.28], [116, 82, 1.2, 0.26],
    [158, 8, 1.4, 0.3], [204, 40, 1.1, 0.24], [246, 14, 1.3, 0.28],
    [290, 30, 1.2, 0.26], [326, 100, 1.5, 0.34], [372, 24, 1.1, 0.24],
    [54, 12, 1.0, 0.2], [96, 38, 1.2, 0.26], [138, 60, 1.3, 0.28],
    [186, 96, 1.4, 0.3], [224, 68, 1.1, 0.24], [262, 100, 1.2, 0.26],
    [308, 6, 1.3, 0.28], [346, 50, 1.2, 0.26], [8, 76, 1.1, 0.22],
  ] as const;

  // Pulsing signal points — brighter ember dots with staggered heartbeats.
  const pulses: Array<{ cx: number; cy: number; r: number; dur: string; begin: string }> = [
    { cx: 72, cy: 54, r: 2.6, dur: "2.4s", begin: "0s" },
    { cx: 156, cy: 72, r: 3.2, dur: "2.8s", begin: "0.5s" },
    { cx: 220, cy: 30, r: 2.4, dur: "2.2s", begin: "1.1s" },
    { cx: 284, cy: 82, r: 3.6, dur: "3.0s", begin: "0.3s" },
    { cx: 340, cy: 46, r: 2.8, dur: "2.6s", begin: "0.9s" },
  ];

  return (
    <svg viewBox="0 0 400 120" className={className} fill="none" aria-hidden>
      {particles.map(([cx, cy, r, o], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="currentColor" opacity={o} />
      ))}
      {pulses.map((p, i) => (
        <g key={`p-${i}`}>
          <circle cx={p.cx} cy={p.cy} r={p.r * 2.4} fill="var(--color-ember)" opacity="0.18">
            <animate attributeName="r" values={`${p.r};${p.r * 4};${p.r}`} dur={p.dur} begin={p.begin} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.22;0;0.22" dur={p.dur} begin={p.begin} repeatCount="indefinite" />
          </circle>
          <circle cx={p.cx} cy={p.cy} r={p.r} fill="var(--color-ember)">
            <animate attributeName="opacity" values="1;0.5;1" dur={p.dur} begin={p.begin} repeatCount="indefinite" />
            <animate attributeName="r" values={`${p.r * 0.8};${p.r * 1.3};${p.r * 0.8}`} dur={p.dur} begin={p.begin} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
    </svg>
  );
}


export function InfinityMark({ className = "" }: { className?: string }) {
  // Radar / pulse: concentric rings + a heartbeat trace + emitting node.
  return (
    <svg viewBox="0 0 220 120" className={className} fill="none" aria-hidden>
      {/* Concentric radar rings */}
      <circle cx="110" cy="60" r="12" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <circle cx="110" cy="60" r="26" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="110" cy="60" r="42" stroke="currentColor" strokeWidth="1" opacity="0.22" />
      <circle cx="110" cy="60" r="58" stroke="currentColor" strokeWidth="1" opacity="0.12" />
      {/* Heartbeat / signal trace across */}
      <path
        d="M 0 60 L 60 60 L 74 40 L 88 82 L 100 60 L 120 60 L 134 38 L 148 82 L 162 60 L 220 60"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.45"
      />
      {/* Live ember pulse in the center */}
      <circle cx="110" cy="60" r="3.5" fill="var(--color-ember)">
        <animate attributeName="r" values="3;5.5;3" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.5;1" dur="1.8s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function LunchLearnBar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [closed, setClosed] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 30000);
    const hideTimer = setTimeout(() => setClosed(true), 30800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const en = path.startsWith("/en");
  const hidden =
    closed ||
    path.startsWith("/admin") ||

    path.includes("lunch-learn");

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 bg-ember text-white shadow-[0_-10px_36px_rgba(0,0,0,0.22)] transition-all duration-700 ease-out ${
        fading ? "opacity-0 translate-y-3 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-center gap-x-5 gap-y-3 flex-wrap">
        <Link
          to={en ? "/en/lunch-learn" : "/lunch-learn"}
          className="group flex-1 min-w-[240px] flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-white"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-3 py-1 mono text-[10px] tracking-[0.22em] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            Lunch &amp; Learn
          </span>
          <span className="flex-1 min-w-[220px] text-white/90">
            {en ? (
              <>
                <strong className="font-semibold text-white">60 minutes at your office</strong>{" "}
                on how Clay and new tech change sales processes.
              </>
            ) : (
              <>
                <strong className="font-semibold text-white">60 minuter hos er</strong> om hur
                Clay och ny teknologi förändrar säljprocesser.
              </>
            )}
          </span>
          <span className="font-medium text-white group-hover:underline whitespace-nowrap">
            {en ? "Read more →" : "Läs mer →"}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => {
            setFading(true);
            setTimeout(() => setClosed(true), 700);
          }}
          aria-label={en ? "Close" : "Stäng"}
          className="shrink-0 h-8 w-8 rounded-full text-white/70 hover:text-white hover:bg-white/15 transition-colors leading-none text-lg"
        >
          ×
        </button>
      </div>
    </div>
  );
}
