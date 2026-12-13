import { classifyVisitor, type ClassificationEvent } from "./visitor-statistics";

/** Read every page using a stable database ordering supplied by the caller. */
export async function readVisitorHistory<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>): Promise<T[]> {
  const events: T[] = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await fetchPage(offset, offset + 999);
    if (error) throw new Error(error.message);
    events.push(...(data ?? []));
    if (!data || data.length < 1000) return events;
  }
}

/** Browser history stays together; only unambiguous human email identities join browsers. */
export function contactHistories<T extends ClassificationEvent & { email: string | null }>(events: T[]): { visitorIds: string[]; events: T[] }[] {
  const browsers = new Map<string, T[]>();
  for (const event of events) {
    const history = browsers.get(event.visitor_id) ?? [];
    history.push(event);
    browsers.set(event.visitor_id, history);
  }
  const contacts = new Map<string, { visitorIds: string[]; events: T[] }>();
  for (const [id, history] of browsers) {
    const emails = new Set(history.map((event) => event.email?.trim().toLowerCase()).filter((email): email is string => Boolean(email)));
    const email = emails.size === 1 ? [...emails][0] : undefined;
    // Never merge admin, bot, email-preview-only or shared-browser identities into a contact.
    const key = email && classifyVisitor(history).kind === "human" ? `email:${email}` : `browser:${id}`;
    const contact = contacts.get(key) ?? { visitorIds: [], events: [] };
    contact.visitorIds.push(id);
    contact.events.push(...history);
    contacts.set(key, contact);
  }
  return [...contacts.values()].map((contact) => ({
    visitorIds: contact.visitorIds.sort(),
    events: contact.events.sort((a, b) => a.created_at.localeCompare(b.created_at)),
  }));
}