import { logVisitorEvent } from "@/lib/track.functions";
import { allowsPersonalAttribution } from '@/lib/personal-link-schema';

const VISITOR_KEY = "mw_visitor_id";
const SESSION_KEY = "mw_session_id";
const PERSONAL_KEY = 'mw_personal_link';
let pendingPersonalToken: string | undefined;

const ADMIN_KEY = 'mw_admin_browser';
const TOKEN_RE = /^([a-z0-9]{5}|[a-f0-9]{32})$/;

// The site owner's browser must never be attributed to a recipient's personal link.
function isAdminBrowser(): boolean {
  try {
    if (/^\/(admin|auth)(\/|$)/.test(window.location.pathname)) localStorage.setItem(ADMIN_KEY, '1');
    if (Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k) && localStorage.getItem(k))) localStorage.setItem(ADMIN_KEY, '1');
    return localStorage.getItem(ADMIN_KEY) === '1';
  } catch { return false; }
}

function personalToken(): string | undefined {
  const url = new URL(window.location.href);
  const token = url.searchParams.get('mw_link');
  if (token) {
    if (TOKEN_RE.test(token)) pendingPersonalToken = token;
    url.searchParams.delete('mw_link');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }
  if (isAdminBrowser()) { pendingPersonalToken = undefined; localStorage.removeItem(PERSONAL_KEY); return undefined; }
  let allowed = false;
  try { allowed = allowsPersonalAttribution(localStorage.getItem('mw-cookie-consent')); } catch { /* No consent. */ }
  if (!allowed) { localStorage.removeItem(PERSONAL_KEY); return undefined; }
  if (pendingPersonalToken) { localStorage.setItem(PERSONAL_KEY, pendingPersonalToken); pendingPersonalToken = undefined; }
  const saved = localStorage.getItem(PERSONAL_KEY);
  return saved && TOKEN_RE.test(saved) ? saved : undefined;
}

function cleanTrackingPath(path: string): string {
  const url = new URL(path, window.location.origin);
  url.searchParams.delete('mw_link');
  url.searchParams.delete('mw_vid');
  return url.pathname + url.search;
}

function randomId() {
  try {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 24);
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}

// A visitor arriving from a partner site (gtmengineer.se) keeps the same id, if this browser has none yet.
function carriedVisitorId(): string | null {
  const url = new URL(window.location.href);
  const id = url.searchParams.get('mw_vid');
  if (!id) return null;
  url.searchParams.delete('mw_vid');
  window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  return /^[A-Za-z0-9]{8,64}$/.test(id) ? id : null;
}

export function getVisitorId(): string {
  const carried = carriedVisitorId();
  if (carried && !localStorage.getItem(VISITOR_KEY)) localStorage.setItem(VISITOR_KEY, carried);
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = randomId();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

function getSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = randomId();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

function trim(value: string | null | undefined, max: number): string | null {
  if (!value) return null;
  return value.slice(0, max);
}

type EventInput = {
  eventType: "pageview" | "click" | "form_submit" | "identify";
  path?: string | null;
  label?: string | null;
  email?: string | null;
  metadata?: Record<string, unknown>;
};

export async function trackEvent(input: EventInput) {
  if (typeof window === "undefined") return;
  try {
    const token = personalToken();
    await logVisitorEvent({
      data: {
        personal_token: token,
        visitor_id: getVisitorId(),
        session_id: getSessionId(),
        event_type: input.eventType,
        path: trim(cleanTrackingPath(input.path ?? window.location.pathname + window.location.search), 300),
        label: trim(input.label ?? null, 200),
        referrer: trim(document.referrer || null, 500),
        user_agent: trim(navigator.userAgent, 400),
        screen: `${window.screen.width}x${window.screen.height}`,
        language: trim(navigator.language, 32),
        email: trim(input.email ?? null, 254),
        metadata: JSON.parse(JSON.stringify(input.metadata ?? {})),
      },
    });
  } catch {
    /* tracking must never break the site */
  }
}

export function identifyVisitor(email: string, extra?: Record<string, unknown>) {
  return trackEvent({ eventType: "identify", email, label: "Formulär ifyllt", metadata: extra });
}

function describeTarget(el: Element): string | null {
  const actionable = el.closest("a, button, [role='button']");
  if (!actionable) return null;
  const text = (actionable.textContent || "").trim().replace(/\s+/g, " ").slice(0, 120);
  const aria = actionable.getAttribute("aria-label");
  const href = actionable instanceof HTMLAnchorElement ? actionable.getAttribute("href") : null;
  const name = text || aria || href || actionable.tagName.toLowerCase();
  return href && actionable instanceof HTMLAnchorElement ? `${name} → ${href}` : name;
}

let started = false;

export function startVisitorTracking() {
  if (started || typeof window === "undefined") return;
  started = true;
  window.addEventListener('mw-consent-updated', () => { void trackEvent({ eventType: 'pageview', label: document.title }); });

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const label = describeTarget(target);
      if (!label) return;
      void trackEvent({ eventType: "click", label });
    },
    { capture: true }
  );

  document.addEventListener(
    "submit",
    (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement)) return;
      // Admin inputs (e.g. recipients of personal links) must never identify the admin's own browser.
      if (form.closest('[data-no-collect="true"]') || /^\/(admin|auth)(\/|$)/.test(window.location.pathname)) return;
      let email: string | null = null;
      for (const el of Array.from(form.elements)) {
        if (el instanceof HTMLInputElement && (el.type === "email" || /mail/i.test(el.name))) {
          if (el.value) email = el.value;
        }
      }
      void trackEvent({
        eventType: "form_submit",
        label: form.getAttribute("name") || form.getAttribute("id") || "Formulär",
        email,
      });
    },
    { capture: true }
  );
}

export function trackPageview(path: string) {
  void trackEvent({ eventType: "pageview", path, label: document.title });
}
