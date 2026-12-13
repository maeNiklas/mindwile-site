import { expect, test } from "bun:test";
import { personalPageVisits } from "./personal-pages";

const page = "/s/kund-abc123";
let n = 0;
const event = (visitor_id, created_at, extra = {}) => ({ id: String(++n), visitor_id, session_id: "s1", created_at, event_type: "pageview", path: page, label: null, user_agent: "Mozilla/5.0 Chrome/130.0", ip: "1.2.3.4", referrer: null, ...extra });

test("a recipient's visit is counted once per session with clicks and time on the page", () => {
  const visits = personalPageVisits(page, [
    event("martin", "2026-12-09T10:00:00Z", { path: `${page}?utm_source=mail` }),
    event("martin", "2026-12-09T10:02:30Z", { event_type: "click", label: "Martin, nu kör vi!" }),
    event("martin", "2026-12-10T08:00:00Z", { session_id: "s2" }),
  ], new Set());
  expect(visits).toHaveLength(2);
  expect(visits[0].startedAt).toBe("2026-12-10T08:00:00Z");
  expect(visits[1]).toMatchObject({ seconds: 150, pageviews: 1, clicks: ["Martin, nu kör vi!"] });
});

test("the owner's own browsers, bots and other pages are never counted as visits", () => {
  const visits = personalPageVisits(page, [
    event("owner", "2026-12-09T10:00:00Z"),
    event("bot", "2026-12-09T10:00:00Z", { user_agent: "Slackbot-LinkExpanding 1.0" }),
    event("other", "2026-12-09T10:00:00Z", { path: "/s/annan-kund" }),
  ], new Set(["owner"]));
  expect(visits).toEqual([]);
});
