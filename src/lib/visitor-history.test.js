import { expect, test } from "bun:test";
import { contactHistories, readVisitorHistory } from "./visitor-history";

const event = (visitor_id, created_at, extra = {}) => ({ visitor_id, created_at, event_type: "pageview", path: "/", user_agent: "Mozilla/5.0 Chrome/130.0", email: null, ...extra });

test("today's visitor card includes their visits from before the latest 3000 events", async () => {
  const old = event("returning", "2026-09-01T10:00:00Z");
  const today = event("returning", "2026-11-03T15:49:00Z");
  const rows = [old, ...Array.from({ length: 3100 }, (_, i) => event(`other-${i}`, "2026-10-01T10:00:00Z")), today];
  const history = await readVisitorHistory((from, to) => Promise.resolve({ data: rows.slice(from, to + 1), error: null }));
  expect(history).toHaveLength(3102);
  expect(contactHistories(history).find((card) => card.visitorIds.includes("returning"))?.events).toEqual([old, today]);
});

test("the same email joins recognized browsers including their earlier anonymous visits", () => {
  const old = event("first-browser", "2026-09-01T10:00:00Z");
  const identified = event("first-browser", "2026-11-02T10:00:00Z", { email: "Person@example.com" });
  const today = event("second-browser", "2026-11-03T15:49:00Z", { email: " person@example.com " });
  const cards = contactHistories([today, old, identified]);
  expect(cards).toHaveLength(1);
  expect(cards[0].visitorIds).toEqual(["first-browser", "second-browser"]);
  expect(cards[0].events).toEqual([old, identified, today]);
});

test("admin history never joins a recipient even with contaminated email", () => {
  const cards = contactHistories([
    event("owner", "2026-09-01T10:00:00Z", { path: "/admin/lankar", email: "person@example.com" }),
    event("owner", "2026-11-03T10:00:00Z", { email: "person@example.com" }),
    event("recipient", "2026-11-03T10:00:00Z", { email: "person@example.com" }),
  ]);
  expect(cards).toHaveLength(2);
  expect(cards.find((card) => card.visitorIds.includes("recipient"))?.events).toHaveLength(1);
});

test("IP alone cannot join anonymous visitors", () => {
  expect(contactHistories([event("a", "2026-11-03T10:00:00Z", { ip: "192.0.2.1" }), event("b", "2026-11-03T11:00:00Z", { ip: "192.0.2.1" })])).toHaveLength(2);
});

test("hs_email-only traffic cannot borrow a real contact's activity", () => {
  const cards = contactHistories([
    event("preview", "2026-11-03T10:00:00Z", { email: "person@example.com", path: "/?utm_source=hs_email" }),
    event("person", "2026-11-03T11:00:00Z", { email: "person@example.com" }),
  ]);
  expect(cards).toHaveLength(2);
});

test("shared browsers with different emails do not combine different people", () => {
  const cards = contactHistories([
    event("shared", "2026-11-01T10:00:00Z", { email: "a@example.com" }),
    event("shared", "2026-11-02T10:00:00Z", { email: "b@example.com" }),
    event("a", "2026-11-03T10:00:00Z", { email: "a@example.com" }),
    event("b", "2026-11-03T10:00:00Z", { email: "b@example.com" }),
  ]);
  expect(cards).toHaveLength(3);
});

test("history read failure cannot silently return partial contact history", async () => {
  await expect(readVisitorHistory(() => Promise.resolve({ data: null, error: { message: "read failed" } }))).rejects.toThrow("read failed");
});