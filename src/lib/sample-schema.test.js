import { expect, test } from 'bun:test';
import { sampleCompanyCount, sampleSchema, sampleSubmission } from './sample-schema';

const input = { email: 'anna@example.com', website: '', locale: 'sv' };
test('a sample request records exactly ten companies', () => {
  expect(sampleCompanyCount).toBe(10);
  expect(sampleSubmission(sampleSchema.parse(input)).message).toContain('10 exempel');
});
test('sample signup requires only a valid email', () => {
  for (const change of [{ email: 'invalid' }, { email: '' }, { website: 'spam' }]) {
    expect(sampleSchema.safeParse({ ...input, ...change }).success).toBe(false);
  }
});
test('localized sample requests share an inbox and preserve their page', () => {
  expect(sampleSubmission(input).page_path).toBe('/sample');
  expect(sampleSubmission({ ...input, locale: 'en' })).toMatchObject({ form: 'sample_intresse', page_path: '/en/sample', locale: 'en' });
});
test('sample signup accepts email alone', () => {
  expect(sampleSchema.safeParse(input).success).toBe(true);
});
