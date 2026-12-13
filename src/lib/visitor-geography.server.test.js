import { test, expect } from 'bun:test';
import { geographicVisitorHistory, resetGeographyLookupCache, MAX_LOOKUPS_PER_CALL } from './visitor-geography.server';
import { dailyRealVisitors } from './visitor-statistics';
import { visitorFlow } from './visitor-flow';

const event = (visitor_id, ip, extra = {}) => ({ visitor_id, ip, session_id: visitor_id, created_at: '2026-11-10T10:00:00Z', event_type: 'pageview', path: '/', user_agent: 'Mozilla/5.0 Chrome/153.0.0.0', ...extra });

async function withLookups(events, rows, lookup, check) {
  const original = globalThis.fetch;
  const stored = [...rows];
  const requested = [];
  const client = { from: () => ({
    select: () => ({ order: () => ({ range: async () => ({ data: stored, error: null }) }) }),
    upsert: async fresh => { stored.push(...fresh); return { error: null }; },
  }) };
  globalThis.fetch = async url => {
    const ip = new URL(url).pathname.slice(1);
    requested.push(ip);
    return Response.json(lookup(ip));
  };
  resetGeographyLookupCache();
  try { await check(await geographicVisitorHistory(client, events), stored, requested); }
  finally { globalThis.fetch = original; }
}

test('older pageview-only Swedish visitors are resolved before list, statistics and journey filtering', async () => {
  await withLookups([event('older', '1.2.3.4')], [], () => ({ success: true, country: 'Sweden', connection: { isp: 'Telia' } }), (events, stored) => {
    expect(events.map(row => row.visitor_id)).toEqual(['older']);
    expect(stored[0].country).toBe('Sweden');
    const now = new Date('2026-11-10T19:00:00Z');
    expect(dailyRealVisitors(events, now).uniqueVisitors).toBe(1);
    expect(visitorFlow(events, now).uniqueVisitors).toBe(1);
  });
});

test('lookups per load are capped and the rest resolve on the next load', async () => {
  const history = Array.from({ length: 61 }, (_, i) => event(`older-${i}`, `1.2.3.${i + 1}`));
  await withLookups(history, [], () => ({ success: true, country: 'Sweden' }), async (events, stored, requested) => {
    expect(requested).toHaveLength(MAX_LOOKUPS_PER_CALL);
    const client = { from: () => ({ select: () => ({ order: () => ({ range: async () => ({ data: stored, error: null }) }) }), upsert: async f => { stored.push(...f); return { error: null }; } }) };
    const second = await geographicVisitorHistory(client, history);
    expect(second).toHaveLength(61);
    expect(stored).toHaveLength(61);
  });
});

test('failed lookups are not retried on every load', async () => {
  await withLookups([event('older', '1.2.3.4')], [], () => ({ success: false }), async (events, stored, requested) => {
    const client = { from: () => ({ select: () => ({ order: () => ({ range: async () => ({ data: stored, error: null }) }) }), upsert: async () => ({ error: null }) }) };
    await geographicVisitorHistory(client, [event('older', '1.2.3.4')]);
    expect(requested).toHaveLength(1);
  });
});

test('a cache write error does not fail the statistics', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ success: true, country: 'Sweden' });
  resetGeographyLookupCache();
  const client = { from: () => ({ select: () => ({ order: () => ({ range: async () => ({ data: [], error: null }) }) }), upsert: async () => ({ error: { message: 'x' } }) }) };
  try { expect(await geographicVisitorHistory(client, [event('older', '1.2.3.4')])).toHaveLength(1); }
  finally { globalThis.fetch = original; }
});

test('unknown cached countries retry, and unknown server markers fall back to Swedish lookup', async () => {
  await withLookups([event('older', '1.2.3.4', { metadata: { _server_country: 'XX' } })], [{ ip: '1.2.3.4', country: null }], () => ({ success: true, country: 'Sweden' }), events => {
    expect(events.map(row => row.visitor_id)).toEqual(['older']);
  });
});

test('lookup failures stay retryable without inventing a country', async () => {
  await withLookups([event('older', '1.2.3.4')], [], () => ({ success: false }), (events, stored) => {
    expect(events).toEqual([]);
    expect(stored).toEqual([]);
  });
});

test('resolving geography does not restore foreign visitors, bots or own visits', async () => {
  const history = [event('foreign', '1.2.3.1'), event('bot', '1.2.3.2', { user_agent: 'Googlebot' }), event('self', '1.2.3.3', { path: '/admin' })];
  await withLookups(history, [], ip => ({ success: true, country: ip.endsWith('.1') ? 'United States' : 'Sweden' }), events => {
    expect(events).toEqual([]);
  });
});