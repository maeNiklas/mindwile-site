import { expect, test } from 'bun:test';
import { gtmStudioConsultation, gtmStudioConsultationEn, gtmStudioMonthlySessionHours } from './gtm-studio-consultation';

test('the free first consultation lasts 30 minutes', () => {
  expect(gtmStudioConsultation.minutes).toBe(30);
});
test('the first consultation is free', () => {
  expect(gtmStudioConsultation.priceSek).toBe(0);
});
test('three 90-minute sessions total 4.5 hours each month', () => {
  expect(gtmStudioMonthlySessionHours).toBe(4.5);
});
test('consultation booking uses the supplied Cal.com calendar', () => {
  expect(gtmStudioConsultation.contactUrl).toBe('https://cal.com/niklas-gustavsson-oec6fh/30min');
});
test('English consultation uses the same Cal.com booking destination', () => {
  expect(gtmStudioConsultationEn.contactUrl).toBe('https://cal.com/niklas-gustavsson-oec6fh/30min');
});
test('English consultation lasts 30 minutes', () => {
  expect(gtmStudioConsultationEn.minutes).toBe(30);
});
test('English consultation is free', () => {
  expect(gtmStudioConsultationEn.priceSek).toBe(0);
});