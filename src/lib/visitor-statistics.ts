export type ClassificationEvent = {
  visitor_id: string;
  event_type: string;
  path: string | null;
  user_agent: string | null;
  created_at: string;
  referrer?: string | null;
  ip?: string | null;
};

const BOT_UA = /bot|crawl|spider|slurp|bingpreview|headless|phantomjs|puppeteer|playwright|lighthouse|preview|monitor|curl|wget|python-requests|axios|facebookexternalhit|semrush|ahrefs|gtmetrix|pingdom|uptime/i;

export function isAutomatedUserAgent(ua: string): boolean {
  return !ua || BOT_UA.test(ua);
}

export function onlyRealVisitors<T extends { kind: "admin" | "bot" | "human" }>(visitors: T[]): T[] {
  return visitors.filter((visitor) => visitor.kind === "human");
}

export function classifyVisitor(events: ClassificationEvent[]): { kind: "admin" | "bot" | "human"; reason: string } {
  if (events.some((e) => e.path?.startsWith("/admin") || e.path?.startsWith("/auth"))) {
    return { kind: "admin", reason: "Har besökt admin – troligen du själv" };
  }
  const sorted = [...events].sort((a, b) => a.created_at.localeCompare(b.created_at));
  if (sorted.some(e => e.user_agent && BOT_UA.test(e.user_agent))) return { kind: "bot", reason: "Automatiserad webbläsare" };
  if (!sorted.some(e => e.user_agent)) return { kind: "bot", reason: "Saknar webbläsarinfo" };
  const pageviews = sorted.filter((e) => e.event_type === "pageview");
  const emailPageviews = pageviews.filter((e) => {
    try {
      const params = new URL(e.path ?? "/", "https://mindwile.com").searchParams;
      return params.has("hs_email") || params.get("utm_source")?.trim().toLowerCase() === "hs_email";
    }
    catch { return false; }
  });
  // Identification and repeated loads of the email URL are not evidence of activity.
  if (emailPageviews.length > 0) {
    const pages = new Set(pageviews.map((e) => {
      try { return new URL(e.path ?? "/", "https://mindwile.com").pathname.replace(/\/+$/, "") || "/"; }
      catch { return e.path; }
    }));
    const hasAdditionalActivity = sorted.some((e) => e.event_type === "click" || e.event_type === "form_submit")
      || pageviews.length > emailPageviews.length || pages.size > 1;
    if (!hasAdditionalActivity) return { kind: "bot", reason: "Endast hs_email – inga ytterligare besöksspår" };
  }
  const first = sorted[0];
  const last = sorted.at(-1);
  const spanMs = first && last ? Date.parse(last.created_at) - Date.parse(first.created_at) : 0;
  if (sorted.filter((e) => e.event_type === "pageview").length >= 5 && !sorted.some((e) => e.event_type === "click" || e.event_type === "form_submit") && spanMs < 20000) {
    return { kind: "bot", reason: "Många sidor på kort tid, inga klick" };
  }
  return { kind: "human", reason: "Beter sig som en riktig besökare" };
}

const dayFormatter = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", year: "numeric", month: "2-digit", day: "2-digit" });

export function visitorSource(events: ClassificationEvent[]): string {
  const first = [...events].filter((e) => e.event_type === "pageview").sort((a, b) => a.created_at.localeCompare(b.created_at))[0];
  if (!first) return "Direkt / okänd";
  const normalize = (value: string) => {
    const name = value.toLowerCase().replace(/^www\./, "");
    if (/^(.*\.)?linkedin\.com$/.test(name) || name === "linkedin") return "LinkedIn";
    if (/^(.*\.)?google\.[a-z.]+$/.test(name) || name === "google") return "Google";
    if (/^(.*\.)?facebook\.com$/.test(name) || name === "facebook") return "Facebook";
    if (/^(.*\.)?instagram\.com$/.test(name) || name === "instagram") return "Instagram";
    if (/^(.*\.)?bing\.com$/.test(name) || name === "bing") return "Bing";
    return name;
  };
  try {
    const source = new URL(first.path ?? "/", "https://mindwile.com").searchParams.get("utm_source")?.trim();
    if (source) return normalize(source);
  } catch { /* Fall back to recorded referrer. */ }
  try {
    const host = new URL(first.referrer ?? "").hostname.toLowerCase();
    if (["mindwile.com", "www.mindwile.com", "mindwile-all-pages-magic.lovable.app", "localhost"].includes(host) || host.startsWith("id-preview--")) return "Direkt / okänd";
    return normalize(host);
  } catch { return "Direkt / okänd"; }
}

export function dailyRealVisitors(events: ClassificationEvent[], now = new Date()) {
  const today = dayFormatter.format(now);
  const calendarDate = new Date(`${today}T12:00:00Z`);
  const days = Array.from({ length: 30 }, (_, i) => {
    const day = new Date(calendarDate);
    day.setUTCDate(day.getUTCDate() - 29 + i);
    return { date: day.toISOString().slice(0, 10), visitors: 0 };
  });
  const byVisitor = new Map<string, ClassificationEvent[]>();
  for (const event of events) {
    const list = byVisitor.get(event.visitor_id) ?? [];
    list.push(event);
    byVisitor.set(event.visitor_id, list);
  }
  const dailyIds = new Map(days.map((day) => [day.date, new Set<string>()]));
  const uniqueIds = new Set<string>();
  const sourceGroups = new Map<string, { ids: Set<string>; dailyIds: Map<string, Set<string>> }>();
  for (const [id, list] of byVisitor) {
    if (classifyVisitor(list).kind !== "human") continue;
    const source = visitorSource(list);
    for (const event of list) {
      if (event.event_type !== "pageview" || Date.parse(event.created_at) > now.getTime()) continue;
      const ids = dailyIds.get(dayFormatter.format(new Date(event.created_at)));
      if (ids) {
        ids.add(id);
        uniqueIds.add(id);
        const sourceGroup = sourceGroups.get(source) ?? { ids: new Set<string>(), dailyIds: new Map<string, Set<string>>() };
        sourceGroup.ids.add(id);
        const date = dayFormatter.format(new Date(event.created_at));
        const sourceIds = sourceGroup.dailyIds.get(date) ?? new Set<string>();
        sourceIds.add(id);
        sourceGroup.dailyIds.set(date, sourceIds);
        sourceGroups.set(source, sourceGroup);
      }
    }
  }
  return {
    days: days.map((day) => ({ ...day, visitors: dailyIds.get(day.date)?.size ?? 0 })),
    uniqueVisitors: uniqueIds.size,
    sources: Array.from(sourceGroups, ([source, group]) => ({
      source, uniqueVisitors: group.ids.size, visitorIds: Array.from(group.ids),
      days: days.map((day) => ({ ...day, visitors: group.dailyIds.get(day.date)?.size ?? 0 })),
    })).sort((a, b) => b.uniqueVisitors - a.uniqueVisitors || a.source.localeCompare(b.source)),
  };
}