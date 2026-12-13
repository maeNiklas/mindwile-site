import { isAutomatedUserAgent } from "./visitor-statistics";

export type PersonalPageEvent = {
  id: string; visitor_id: string; session_id: string; event_type: string; path: string | null;
  label: string | null; user_agent: string | null; created_at: string; ip: string | null; referrer: string | null;
};

export type PersonalPageVisit = {
  key: string; visitorId: string; startedAt: string; seconds: number; pageviews: number;
  clicks: string[]; ip: string | null; referrer: string | null;
};

export function personalPagePath(path: string | null): string {
  try { return new URL(path ?? "/", "https://mindwile.com").pathname.replace(/\/+$/, "") || "/"; }
  catch { return path ?? "/"; }
}

/** One visit per browser session; the owner's own browsers and automated agents never count. */
export function personalPageVisits(path: string, events: PersonalPageEvent[], ownVisitorIds: ReadonlySet<string>): PersonalPageVisit[] {
  const sessions = new Map<string, PersonalPageEvent[]>();
  for (const event of events) {
    if (personalPagePath(event.path) !== path || ownVisitorIds.has(event.visitor_id) || isAutomatedUserAgent(event.user_agent ?? "")) continue;
    const key = `${event.visitor_id}:${event.session_id}`;
    const session = sessions.get(key) ?? [];
    session.push(event);
    sessions.set(key, session);
  }
  return [...sessions.entries()].map(([key, unsorted]) => {
    const session = [...unsorted].sort((a, b) => a.created_at.localeCompare(b.created_at));
    const first = session[0]!;
    const last = session.at(-1)!;
    return {
      key, visitorId: first.visitor_id, startedAt: first.created_at,
      seconds: Math.round((Date.parse(last.created_at) - Date.parse(first.created_at)) / 1000),
      pageviews: session.filter((e) => e.event_type === "pageview").length,
      clicks: session.filter((e) => e.event_type === "click").map((e) => e.label ?? "Klick"),
      ip: session.find((e) => e.ip)?.ip ?? null,
      referrer: session.find((e) => e.referrer)?.referrer ?? null,
    };
  }).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
}
