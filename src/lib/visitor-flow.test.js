import { expect, test } from "bun:test";
import { visitorFlow } from "./visitor-flow";
import { visitorFlowFilterSchema } from "./visitor-flow-filter";

const now = new Date("2026-10-22T14:00:00Z");
const event = (id, path, minute, extra = {}) => ({ visitor_id: id, session_id: "session", path, created_at: `2026-10-22T10:${String(minute).padStart(2, "0")}:00Z`, event_type: "pageview", user_agent: "Mozilla/5.0 Chrome/130", ...extra });

test("flows exclude hs_email-only visits but retain visits with further activity", () => {
  const events = [event("email-only", "/?hs_email=test", 0), event("active", "/?hs_email=test", 0), event("active", "/clay", 1)];
  const result = visitorFlow(events, now);
  expect(result.uniqueVisitors).toBe(1);
  expect(result.visits).toBe(1);
});

test("flows follow ordered pageviews, collapse reloads and strip campaign parameters", () => {
  const result = visitorFlow([event("a", "/clay", 3), event("a", "/?utm_source=google", 0), event("a", "/", 1), event("a", "/boka-mote", 4)], now);
  expect(result.visits).toBe(1);
  expect(result.links).toEqual([
    { source: "0:/", target: "1:/clay", value: 1 },
    { source: "1:/clay", target: "2:/boka-mote", value: 1 },
    { source: "2:/boka-mote", target: "3:Avslutat besök", value: 1 },
  ]);
});
test("flows exclude bots, historical admin visitors and pageviews outside 30 Stockholm days", () => {
  const result = visitorFlow([event("bot", "/", 0, { user_agent: "Googlebot" }), event("self", "/admin", 0, { created_at: "2026-09-01T00:00:00Z" }), event("self", "/", 1), event("old", "/", 0, { created_at: "2026-09-22T21:59:59Z" }), event("in", "/", 0, { created_at: "2026-09-22T22:00:00Z" })], now);
  expect(result.visits).toBe(1);
  expect(result.uniqueVisitors).toBe(1);
});
test("sessions and 30 minutes of inactivity never create false page transitions", () => {
  const result = visitorFlow([event("a", "/", 0), event("a", "/clay", 1, { session_id: "other" }), event("a", "/boka-mote", 31)], now);
  expect(result.visits).toBe(3);
  expect(result.uniqueVisitors).toBe(1);
  expect(result.links.every((link) => link.target === "1:Avslutat besök")).toBe(true);
});
test("source filters use first historical source and visits remain distinct from visitors", () => {
  const result = visitorFlow([event("a", "/?utm_source=google", 0, { created_at: "2026-09-01T10:00:00Z" }), event("a", "/clay", 0), event("a", "/", 1, { session_id: "second" }), event("b", "/?utm_source=linkedin", 0)], now, "Google");
  expect(result.visits).toBe(2);
  expect(result.uniqueVisitors).toBe(1);
});
test("long journeys retain four page steps before continuing and single pages end", () => {
  const result = visitorFlow([0, 1, 2, 3, 4].map((i) => event("a", `/page-${i}`, i)), now);
  expect(result.links.at(-1)).toEqual({ source: "3:/page-3", target: "4:Fler sidor", value: 1 });
  expect(visitorFlow([event("a", "/", 0)], now).links).toEqual([{ source: "0:/", target: "1:Avslutat besök", value: 1 }]);
});

test("selected dates include both whole Stockholm days, including historical visits", () => {
  const range = { from: "2026-09-01", to: "2026-09-02" };
  const result = visitorFlow([
    event("before", "/", 0, { created_at: "2026-08-31T21:59:59Z" }),
    event("first", "/clay", 0, { created_at: "2026-08-31T22:00:00Z" }),
    event("last", "/gtm-studio", 0, { created_at: "2026-09-02T21:59:59Z" }),
    event("after", "/", 0, { created_at: "2026-09-02T22:00:00Z" }),
  ], now, undefined, range);
  expect(result.visits).toBe(2);
  expect(result.nodes.filter(node => node.step === 0).map(node => node.name).sort()).toEqual(["/clay", "/gtm-studio"]);
});

test("date selection retains historical self and bot exclusions and first-source attribution", () => {
  const result = visitorFlow([
    event("self", "/admin", 0, { created_at: "2026-08-01T10:00:00Z" }), event("self", "/", 1),
    event("bot", "/", 1, { user_agent: "Googlebot" }),
    event("human", "/?utm_source=google", 0, { created_at: "2026-08-01T10:00:00Z" }), event("human", "/clay", 1),
  ], now, "Google", { from: "2026-10-22", to: "2026-10-22" });
  expect(result.visits).toBe(1);
  expect(result.nodes[0]?.name).toBe("/clay");
});

test("date filter rejects invalid and reversed dates", () => {
  expect(visitorFlowFilterSchema.safeParse({ from: "2026-02-30", to: "2026-03-01" }).success).toBe(false);
  expect(visitorFlowFilterSchema.safeParse({ from: "2026-10-23", to: "2026-10-22" }).success).toBe(false);
  expect(visitorFlowFilterSchema.safeParse({ from: "2026-10-22", to: "2026-10-22" }).success).toBe(true);
});