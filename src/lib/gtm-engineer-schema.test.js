import { expect, test } from 'bun:test';
import { gtmEngineerSchema, gtmEngineerSubmission } from './gtm-engineer-schema';

const base = { kind: 'company', locale: 'sv', firstName: 'Anna', lastName: 'A', email: 'anna@example.com', phone: '', company: 'Exempel AB', jobTitle: '', message: 'Behöver hjälp', website: '' };
test('company requests require a company name', () => {
  expect(gtmEngineerSchema.safeParse({ ...base, company: '' }).success).toBe(false);
  expect(gtmEngineerSchema.safeParse({ ...base, kind: 'consultant', company: '' }).success).toBe(true);
});
test('company and consultant requests land in separate admin groups', () => {
  expect(gtmEngineerSubmission(gtmEngineerSchema.parse(base)).form).toBe('gtm_engineer_hyra');
  const c = gtmEngineerSubmission(gtmEngineerSchema.parse({ ...base, kind: 'consultant', locale: 'en' }));
  expect(c.form).toBe('gtm_engineer_konsult');
  expect(c.page_path).toBe('/en/gtm-engineers/consultant');
});
test('spam honeypot rejects submission', () => {
  expect(gtmEngineerSchema.safeParse({ ...base, website: 'x' }).success).toBe(false);
});
test('LinkedIn URLs are included in saved company and consultant requests', () => {
  for (const kind of ['company', 'consultant']) {
    const input = gtmEngineerSchema.parse({ ...base, kind, linkedinUrl: ' https://www.linkedin.com/in/example/ ' });
    expect(gtmEngineerSubmission(input).message).toBe('Behöver hjälp\n\nLinkedIn: https://www.linkedin.com/in/example/');
  }
});
test('LinkedIn URL is optional and does not change messages when empty', () => {
  expect(gtmEngineerSubmission(gtmEngineerSchema.parse(base)).message).toBe('Behöver hjälp');
  expect(gtmEngineerSchema.safeParse({ ...base, linkedinUrl: '' }).success).toBe(true);
});
test('LinkedIn URL rejects malformed and non-web URLs', () => {
  for (const linkedinUrl of ['not-a-url', 'javascript:alert(1)', 'https://' ]) {
    expect(gtmEngineerSchema.safeParse({ ...base, linkedinUrl }).success).toBe(false);
  }
});
