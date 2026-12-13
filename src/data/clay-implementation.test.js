import { test, expect } from 'bun:test';
import { clayImplementation } from './clay-implementation';

test('experience is approximately three years of daily Clay work', () => {
  expect(clayImplementation.experienceYearsApprox).toBe(3);
});
test('implementation experience exceeds thirty projects', () => {
  expect(clayImplementation.implementationsMoreThan).toBe(30);
});
test('first live flows are delivered in less than three weeks', () => {
  expect(clayImplementation.firstLiveFlowsWeeksLessThan).toBe(3);
});
test('Mindwile is the official Stockholm Clay Club host', () => {
  expect(clayImplementation.officialStockholmHost).toBe(true);
});