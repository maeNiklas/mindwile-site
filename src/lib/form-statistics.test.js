import { expect, test } from 'bun:test';
import { summarizeSavedForms } from './form-statistics';

test('räknar sparade formulär en gång och inte identify- eller klickhändelser', () => {
  const row = { id: 'forms:1', form: 'clay_cources_intresse', created_at: '2026-10-22T06:00:00Z' };
  const result = summarizeSavedForms([row, row, { ...row, id: 'live:1', form: 'Mindwile Live' }], new Date('2026-10-22T08:00:00Z'));
  expect(result.total).toBe(2);
  expect(result.forms.find((f) => f.form === 'clay_cources_intresse')?.count).toBe(1);
});
test('formulärperioden är 30 svenska kalenderdagar inklusive idag', () => {
  const result = summarizeSavedForms([
    { id: 'a', form: 'Kontakt', created_at: '2026-09-22T21:59:59Z' },
    { id: 'b', form: 'Kontakt', created_at: '2026-09-22T22:00:00Z' },
    { id: 'c', form: 'Kontakt', created_at: '2026-10-22T09:00:00Z' },
  ], new Date('2026-10-22T08:00:00Z'));
  expect(result.total).toBe(1);
});