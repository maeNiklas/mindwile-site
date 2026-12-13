import { test, expect } from 'bun:test';
import { medtechOffer } from './medtech-offer';

test('MedTech implementation lasts six weeks', () => {
  expect(medtechOffer.durationWeeks).toBe(6);
});
test('the fixed total price is SEK 72000 excluding VAT', () => {
  expect(medtechOffer.totalPriceSekExcludingVat).toBe(72000);
});
test('the implementation covers one product', () => {
  expect(medtechOffer.productCount).toBe(1);
});
test('the implementation covers one care setting type', () => {
  expect(medtechOffer.careSettingTypeCount).toBe(1);
});
test('the implementation covers one market', () => {
  expect(medtechOffer.marketCount).toBe(1);
});
test('the introductory call uses three hospital examples', () => {
  expect(medtechOffer.introductoryHospitalExamples).toBe(3);
});
test('Swedish booking retains its existing destination', () => {
  expect(medtechOffer.bookingDestinations.sv).toBe('/boka');
});
test('English booking retains its existing destination', () => {
  expect(medtechOffer.bookingDestinations.en).toBe('/en/contact');
});