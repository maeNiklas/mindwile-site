import { expect, test } from "bun:test";
import { classifyVisitor, dailyRealVisitors, onlyRealVisitors, visitorSource } from "./visitor-statistics";

const now = new Date("2026-10-22T07:08:00Z");
const event = (id, date, extra = {}) => ({ visitor_id: id, created_at: date, event_type: "pageview", path: "/", user_agent: "Mozilla/5.0 Chrome/130.0", ...extra });

test("besöksvyn visar aldrig egna besök", () => {
  expect(onlyRealVisitors([{ visitorId: "self", kind: "admin" }, { visitorId: "customer", kind: "human" }]))
    .toEqual([{ visitorId: "customer", kind: "human" }]);
});

test("besöksvyn visar aldrig botar", () => {
  expect(onlyRealVisitors([{ visitorId: "bot", kind: "bot" }, { visitorId: "customer", kind: "human" }]))
    .toEqual([{ visitorId: "customer", kind: "human" }]);
});

test("hs_email utan ytterligare spår räknas inte som riktig trafik", () => {
  const events = [event("email", now.toISOString(), { path: "/gtm-studio?hs_email=test%40example.com" })];
  expect(classifyVisitor(events).kind).toBe("bot");
  expect(dailyRealVisitors(events, now).uniqueVisitors).toBe(0);
  expect(dailyRealVisitors(events, now).sources).toHaveLength(0);
});
test("besökare e9772a0d med utm_source=hs_email utan aktivitet räknas inte", () => {
  const events = [event("e9772a0d19d94251886bf935", "2026-11-02T14:12:36.495515Z", {
    path: "/gtm-studio?utm_medium=email&_hsenc=tracking&_hsmi=447063683&utm_content=447063683&utm_source=hs_email",
    user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36",
  })];
  expect(classifyVisitor(events).kind).toBe("bot");
  const result = dailyRealVisitors(events, new Date("2026-11-02T14:15:00Z"));
  expect(result.uniqueVisitors).toBe(0);
  expect(result.sources).toHaveLength(0);
});
test("utm_source=hs_email behålls när besökaren klickar eller går vidare", () => {
  const first = event("email", "2026-10-22T06:00:00Z", { path: "/gtm-studio?utm_source=hs_email" });
  for (const extra of [{ event_type: "click", path: first.path }, { path: "/clay" }]) {
    expect(classifyVisitor([first, event("email", "2026-10-22T06:01:00Z", extra)]).kind).toBe("human");
  }
});
test("upprepade hs_email-sidvisningar och automatisk identifiering är inte ytterligare spår", () => {
  const events = [event("email", "2026-10-22T06:00:00Z", { path: "/?hs_email=test" }), event("email", "2026-10-22T06:01:00Z", { path: "/?hs_email=test", event_type: "identify" }), event("email", "2026-10-22T06:02:00Z", { path: "/?hs_email=test" })];
  expect(classifyVisitor(events).kind).toBe("bot");
});
test("hs_email med klick, formulär eller ytterligare sidbesök behålls", () => {
  const first = event("email", "2026-10-22T06:00:00Z", { path: "/?hs_email=test" });
  for (const extra of [{ event_type: "click", path: first.path }, { event_type: "form_submit", path: first.path }, { path: "/clay?hs_email=test" }, { path: "/" }]) {
    const events = [first, event("email", "2026-10-22T06:01:00Z", extra)];
    expect(classifyVisitor(events).kind).toBe("human");
    expect(dailyRealVisitors(events, now).uniqueVisitors).toBe(1);
  }
});

test("grafen har exakt 30 dagar inklusive idag och noll för tomma dagar", () => {
  const result = dailyRealVisitors([], now);
  expect(result.days).toHaveLength(30);
  expect(result.days[0]).toEqual({ date: "2026-09-23", visitors: 0 });
  expect(result.days[29]).toEqual({ date: "2026-10-22", visitors: 0 });
});
test("egna besök räknas inte även om adminbesöket ligger före perioden", () => {
  const result = dailyRealVisitors([event("self", "2026-09-01T10:00:00Z", { path: "/admin" }), event("self", "2026-10-22T06:00:00Z"), event("human", "2026-10-22T06:00:00Z")], now);
  expect(result.days[29].visitors).toBe(1);
});
test("botar med botnamn, saknad webbläsarinfo eller snabba sidvisningar räknas inte", () => {
  const events = [event("bot", "2026-10-22T06:00:00Z", { user_agent: "Googlebot" }), event("missing", "2026-10-22T06:00:00Z", { user_agent: null }), ...Array.from({ length: 5 }, (_, i) => event("fast", `2026-10-22T06:00:0${i}Z`))];
  expect(dailyRealVisitors(events, now).uniqueVisitors).toBe(0);
});
test("samma besökare räknas en gång per dag och kan återkomma nästa dag", () => {
  const result = dailyRealVisitors([event("a", "2026-10-21T10:00:00Z"), event("a", "2026-10-21T11:00:00Z"), event("a", "2026-10-22T06:00:00Z"), event("b", "2026-10-22T06:01:00Z")], now);
  expect(result.days[28].visitors).toBe(1);
  expect(result.days[29].visitors).toBe(2);
  expect(result.uniqueVisitors).toBe(2);
});
test("dagar följer svensk tid och besök utanför perioden räknas inte", () => {
  const result = dailyRealVisitors([event("outside", "2026-09-22T21:59:59Z"), event("inside", "2026-09-22T22:00:00Z"), event("future", "2026-10-23T00:00:00Z"), event("click", "2026-10-22T06:00:00Z", { event_type: "click" })], now);
  expect(result.days[0].visitors).toBe(1);
  expect(result.uniqueVisitors).toBe(1);
});
test("källa använder första sidvisningen och prioriterar utm_source", () => {
  expect(visitorSource([event("a", "2026-10-22T06:01:00Z", { path: "/?utm_source=google" }), event("a", "2026-10-22T06:00:00Z", { path: "/?utm_source=LinkedIn", referrer: "https://google.com/" })])).toBe("LinkedIn");
});
test("externa källor grupperas och saknad eller intern källa blir direkt eller okänd", () => {
  expect(visitorSource([event("a", now.toISOString(), { referrer: "https://www.google.se/search?q=clay" })])).toBe("Google");
  expect(visitorSource([event("a", now.toISOString(), { referrer: "https://mindwile.com/clay" })])).toBe("Direkt / okänd");
  expect(visitorSource([event("a", now.toISOString())])).toBe("Direkt / okänd");
});
test("källor räknar unika riktiga besökare utan botar eller egna besök", () => {
  const result = dailyRealVisitors([
    event("a", "2026-10-21T10:00:00Z", { referrer: "https://www.linkedin.com/feed" }),
    event("a", "2026-10-22T06:00:00Z"),
    event("b", "2026-10-22T06:00:00Z", { path: "/?utm_source=linkedin" }),
    event("bot", "2026-10-22T06:00:00Z", { path: "/?utm_source=linkedin", user_agent: "Googlebot" }),
    event("self", "2026-09-01T10:00:00Z", { path: "/admin" }),
    event("self", "2026-10-22T06:00:00Z", { path: "/?utm_source=linkedin" }),
  ], now);
  expect(result.sources).toHaveLength(1);
  expect(result.sources[0].source).toBe("LinkedIn");
  expect(result.sources[0].uniqueVisitors).toBe(2);
  expect(result.sources[0].days[28].visitors).toBe(1);
  expect(result.sources[0].days[29].visitors).toBe(2);
  expect(result.sources[0].visitorIds.sort()).toEqual(["a", "b"]);
});