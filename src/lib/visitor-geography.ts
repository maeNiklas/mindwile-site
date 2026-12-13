import { classifyVisitor, isAutomatedUserAgent, type ClassificationEvent } from './visitor-statistics';

export function isSwedishCountry(country: unknown): boolean {
  return typeof country === 'string' && ['se', 'sweden', 'sverige'].includes(country.trim().toLowerCase());
}

export function isHostingNetwork(network: string | null | undefined): boolean {
  return /cloudflare|microsoft|amazon|aws|google cloud|digitalocean|hetzner|ovh|azure|akamai/i.test(network ?? '');
}

export function isUnknownCountry(country: unknown): boolean {
  return typeof country !== 'string' || ['', 'xx', 'unknown', 'okänd', 't1'].includes(country.trim().toLowerCase());
}

export function shouldRecordVisitor(country: unknown, userAgent: string): boolean {
  // Retain unresolved geography so later interaction can establish a real visit.
  return (isSwedishCountry(country) || isUnknownCountry(country)) && !isAutomatedUserAgent(userAgent);
}

/** Classify complete histories; unknown geography is not evidence of automation. */
export function swedishVisitorEvents<T extends ClassificationEvent & { country?: string | null; network?: string | null }>(events: T[]): T[] {
  const histories = new Map<string, T[]>();
  for (const event of events) {
    const history = histories.get(event.visitor_id) ?? [];
    history.push(event);
    histories.set(event.visitor_id, history);
  }
  const eligible = events.filter(event => {
    const history = histories.get(event.visitor_id) ?? [];
    const localHistory = history.filter(activity => isSwedishCountry(activity.country) || isUnknownCountry(activity.country));
    const interacted = localHistory.some(activity => activity.event_type === 'click' || activity.event_type === 'form_submit');
    const swedishEvidence = localHistory.some(activity => isSwedishCountry(activity.country) && !isHostingNetwork(activity.network));
    if (isUnknownCountry(event.country)) return interacted || swedishEvidence;
    return isSwedishCountry(event.country) && (!isHostingNetwork(event.network) || interacted);
  });
  const humans = new Set([...histories].filter(([id, history]) => classifyVisitor(history).kind === 'human'
    && classifyVisitor(eligible.filter(event => event.visitor_id === id)).kind === 'human').map(([id]) => id));
  return eligible.filter(event => humans.has(event.visitor_id));
}