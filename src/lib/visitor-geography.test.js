import { test, expect } from 'bun:test';
import { isSwedishCountry, shouldRecordVisitor, swedishVisitorEvents } from './visitor-geography';
import { dailyRealVisitors, isAutomatedUserAgent } from './visitor-statistics';
import { visitorFlow } from './visitor-flow';

const event = (visitor_id, country, extra = {}) => ({ visitor_id, country, created_at: '2026-11-10T10:00:00Z', event_type: 'pageview', path: '/', user_agent: 'Mozilla/5.0 Chrome/153.0.0.0', ...extra });
test('only visitors geographically located in Sweden are included', () => {
  expect(swedishVisitorEvents([event('se','Sweden'), event('us','United States'), event('unknown',null)]).map(e => e.visitor_id)).toEqual(['se']);
  expect(isSwedishCountry('SE')).toBe(true);
  expect(isSwedishCountry('sv-SE')).toBe(false);
});
test('earlier admin visits cannot disappear through geographic filtering', () => {
  expect(swedishVisitorEvents([event('self',null,{path:'/admin'}),event('self','Sweden')])).toEqual([]);
});
test('bots from Sweden remain excluded even if a later UA looks normal', () => {
  expect(swedishVisitorEvents([event('bot','SE',{user_agent:'Googlebot'}),event('bot','SE')])).toEqual([]);
  expect(isAutomatedUserAgent('HeadlessChrome')).toBe(true);
});
test('same geographic selection governs graph and journeys', () => {
  const events = swedishVisitorEvents([event('se','SE'),event('us','US'),event('unknown',null)]);
  const now = new Date('2026-11-10T19:00:00Z');
  expect(dailyRealVisitors(events,now).uniqueVisitors).toBe(1);
  expect(visitorFlow(events,now).uniqueVisitors).toBe(1);
});
test('Swedish datacenter page loads are not human evidence without interaction', () => {
  const preview = event('scanner','Sweden',{network:'Microsoft Limited',ip:'1.2.3.4'});
  expect(swedishVisitorEvents([preview, {...preview,path:'/clay'}])).toEqual([]);
  expect(swedishVisitorEvents([preview, {...preview,event_type:'click'}])).toHaveLength(2);
});
test('foreign activity cannot make a Swedish hs_email-only load look human', () => {
  expect(swedishVisitorEvents([event('mail','SE',{path:'/?utm_source=hs_email'}),event('mail','US',{path:'/clay'})])).toEqual([]);
});
test('form visitors with unknown country keep all their saved visits', () => {
  const history = [event('form',null), event('form',null,{event_type:'form_submit',path:'/clay'})];
  expect(swedishVisitorEvents(history)).toEqual(history);
  const now = new Date('2026-11-10T19:00:00Z');
  expect(dailyRealVisitors(swedishVisitorEvents(history),now).uniqueVisitors).toBe(1);
  expect(visitorFlow(swedishVisitorEvents(history),now).uniqueVisitors).toBe(1);
});
test('a failed country lookup must not discard incoming form activity', () => {
  expect(shouldRecordVisitor(null,'Mozilla/5.0 Chrome/153.0.0.0')).toBe(true);
  expect(shouldRecordVisitor('US','Mozilla/5.0 Chrome/153.0.0.0')).toBe(false);
  expect(shouldRecordVisitor(null,'Googlebot')).toBe(false);
});
test('Swedish visitors retain earlier unknown-country history', () => {
  expect(swedishVisitorEvents([event('returning',null),event('returning','SE')])).toHaveLength(2);
});
test('form activity survives an IP change and rapid page navigation', () => {
  const history = Array.from({length:5}, () => event('form','SE',{network:'Microsoft',ip:'1.2.3.4'}));
  history.push(event('form',null,{event_type:'form_submit',ip:'2.3.4.5'}));
  expect(swedishVisitorEvents(history)).toHaveLength(6);
});
test('form events do not override admin or explicit bot exclusions', () => {
  expect(swedishVisitorEvents([event('self',null,{path:'/admin'}),event('self',null,{event_type:'form_submit'})])).toEqual([]);
  expect(swedishVisitorEvents([event('bot',null,{user_agent:'Googlebot'}),event('bot',null,{event_type:'form_submit'})])).toEqual([]);
});