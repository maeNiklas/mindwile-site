import { classifyVisitor, dailyRealVisitors, visitorSource, type ClassificationEvent } from "./visitor-statistics";
import type { VisitorFlowDateRange } from "./visitor-flow-filter";

type FlowEvent = ClassificationEvent & { session_id?: string | null };
export type VisitorFlow = {
  visits: number;
  uniqueVisitors: number;
  nodes: { id: string; name: string; step: number; value: number }[];
  links: { source: string; target: string; value: number }[];
};

const EXIT = "Avslutat besök";
const MORE = "Fler sidor";
const OTHER = "Övriga sidor";

export function visitorFlow(events: FlowEvent[], now = new Date(), source?: string, range?: VisitorFlowDateRange): VisitorFlow {
  const dates = new Set(dailyRealVisitors([], now).days.map((d) => d.date));
  const formatter = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm", year: "numeric", month: "2-digit", day: "2-digit" });
  const visitors = new Map<string, FlowEvent[]>();
  for (const event of events) {
    const list = visitors.get(event.visitor_id) ?? [];
    list.push(event);
    visitors.set(event.visitor_id, list);
  }
  const journeys: string[][] = [];
  const ids = new Set<string>();
  for (const [id, history] of visitors) {
    if (classifyVisitor(history).kind !== "human" || (source && visitorSource(history) !== source)) continue;
    const sessions = new Map<string, FlowEvent[]>();
    for (const event of history) {
      if (event.event_type !== "pageview" || !event.path || Date.parse(event.created_at) > now.getTime()) continue;
      const date = new Date(event.created_at);
      if (!Number.isFinite(date.getTime())) continue;
      const day = formatter.format(date);
      if (range ? day < range.from || day > range.to : !dates.has(day)) continue;
      const key = event.session_id || "unknown";
      const list = sessions.get(key) ?? [];
      list.push(event);
      sessions.set(key, list);
    }
    for (const session of sessions.values()) {
      let pages: string[] = [];
      let previousTime = 0;
      const finish = () => {
        if (pages.length) { journeys.push(pages); ids.add(id); }
        pages = [];
      };
      for (const event of session.sort((a, b) => a.created_at.localeCompare(b.created_at))) {
        const time = Date.parse(event.created_at);
        if (previousTime && time - previousTime >= 30 * 60 * 1000) finish();
        previousTime = time;
        try {
          const path = new URL(event.path ?? "/", "https://mindwile.com").pathname.replace(/\/$/, "") || "/";
          // Reloads and campaign parameters do not represent movement to another page.
          if (pages.at(-1) !== path) pages.push(path);
        } catch { /* Ignore malformed paths. */ }
      }
      finish();
    }
  }
  const popular = Array.from({ length: 4 }, (_, step) => {
    const counts = new Map<string, number>();
    for (const journey of journeys) {
      const page = journey[step];
      if (page) counts.set(page, (counts.get(page) ?? 0) + 1);
    }
    return new Set([...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5).map(([page]) => page));
  });
  const nodes = new Map<string, VisitorFlow["nodes"][number]>();
  const links = new Map<string, VisitorFlow["links"][number]>();
  for (const journey of journeys) {
    const sequence = journey.slice(0, 4).map((page, step) => popular[step]?.has(page) ? page : OTHER);
    sequence.push(journey.length > 4 ? MORE : EXIT);
    for (const [step, name] of sequence.entries()) {
      const id = `${step}:${name}`;
      const node = nodes.get(id) ?? { id, name, step, value: 0 };
      node.value++;
      nodes.set(id, node);
      const next = sequence[step + 1];
      if (next) {
        const target = `${step + 1}:${next}`;
        const key = JSON.stringify([id, target]);
        const link = links.get(key) ?? { source: id, target, value: 0 };
        link.value++;
        links.set(key, link);
      }
    }
  }
  return { visits: journeys.length, uniqueVisitors: ids.size, nodes: [...nodes.values()], links: [...links.values()] };
}