import { describe, expect, test } from 'bun:test';
import { clayCourse } from './clay-course';

describe('Clay One2One-erbjudandet', () => {
  test('kostar 22 000 kr per månad', () => expect(clayCourse.monthlyPriceSek).toBe(22000));
  test('ger tre sessioner per månad', () => expect(clayCourse.sessionsPerMonth).toBe(3));
  test('varje session varar 90 minuter', () => expect(clayCourse.sessionMinutes).toBe(90));
  test('inkluderar Slack-tillgång', () => expect(clayCourse.slackAccess).toBe(true));
  test('inkluderar templates', () => expect(clayCourse.templatesIncluded).toBe(true));
  test('inkluderar gemensam setup-genomgång', () => expect(clayCourse.setupReviewIncluded).toBe(true));
  test('första sessionen är en Audit', () => expect(clayCourse.firstSession.type).toBe('Audit'));
  test('Mindwile bjuder på första sessionen', () => expect(clayCourse.firstSession.priceSek).toBe(0));
  test('priset är exklusive moms', () => expect(clayCourse.priceExcludesVat).toBe(true));
  test('har ingen bindningstid', () => expect(clayCourse.commitmentMonths).toBe(0));
  test('kunden äger sin Clay-licens', () => expect(clayCourse.customerOwnsClayLicense).toBe(true));
  test('inkluderar tillgång till community', () => expect(clayCourse.communityIncluded).toBe(true));
  for (const [id, days] of [
    ['technology', 7], ['tam', 7], ['crm-enrichment', 7], ['crm-signals', 7], ['job-changes', 7], ['weekly-agent', 7],
    ['relevance-agents', 30], ['outreach-angle', 30], ['communication-agents', 30], ['manual-ai', 30],
    ['monitoring', 60], ['inbound-routing', 60], ['activation-signals', 60], ['notifications', 60], ['audiences', 60],
  ]) {
    test(`${id} levereras inom ${days} dagar`, () => {
      const phase = clayCourse.deliveryPlan.find(group => group.items.some(item => item.id === id));
      expect(phase?.deadlineDays).toBe(days);
    });
  }
});
