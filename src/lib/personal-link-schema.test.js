import { test, expect } from 'bun:test';
import { personalDestination, personalRedirectLocation, personalLinkSchema, personalTokenSchema, allowsPersonalAttribution } from './personal-link-schema';

test('personal links redirect to the chosen Mindwile page', () => {
  expect(personalDestination('https://mindwile.com/gtm-studio?utm_source=email')).toBe('/gtm-studio?utm_source=email');
});
test('person name is required', () => {
  expect(personalLinkSchema.safeParse({ person_name: '', destination: '/clay' }).success).toBe(false);
});
test('personal links allow presentation.mindwile.app and preserve its destination', () => {
  const destination = 'https://presentation.mindwile.app/demo?slide=2#pricing';
  expect(personalDestination(destination)).toBe(destination);
  expect(personalLinkSchema.parse({ person_name: 'Test', destination }).destination).toBe(destination);
  expect(personalRedirectLocation(destination, 'a'.repeat(32))).toBe('https://presentation.mindwile.app/demo?slide=2&mw_link=' + 'a'.repeat(32) + '#pricing');
});
test('presentation links only permit the exact secure host', () => {
  for (const destination of ['https://presentation.mindwile.app.evil.com', 'http://presentation.mindwile.app', 'https://evil.presentation.mindwile.app', 'https://presentation.mindwile.app/admin']) expect(() => personalDestination(destination)).toThrow();
});
test('existing Mindwile redirects stay relative and replace attribution parameters', () => {
  expect(personalRedirectLocation('/clay?mw_link=old', 'b'.repeat(32))).toBe('/clay?mw_link=' + 'b'.repeat(32));
});
test('external and protected destinations cannot become redirects', () => {
  for (const destination of ['//evil.com', 'https://mindwile.com.evil.com', 'javascript:alert(1)', '/admin', '/l/123', '/api/test']) expect(() => personalDestination(destination)).toThrow();
});
test('personal tokens are opaque and strictly validated', () => {
  expect(personalTokenSchema.safeParse('a'.repeat(32)).success).toBe(true);
  expect(personalTokenSchema.safeParse('niklas@example.com').success).toBe(false);
});
test('personal visit attribution requires an accepted personalisation choice', () => {
  expect(allowsPersonalAttribution(null)).toBe(true);
  expect(allowsPersonalAttribution('{"stats":true,"pers":false}')).toBe(false);
  expect(allowsPersonalAttribution('{"pers":true}')).toBe(true);
});test('new personal tokens are 5 characters', () => {
  expect(personalTokenSchema.safeParse('ab3k9').success).toBe(true);
  expect(personalTokenSchema.safeParse('ab3k').success).toBe(false);
});
