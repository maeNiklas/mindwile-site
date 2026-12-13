import { expect, test } from 'bun:test';
import { playdescOffer } from './playdesc-offer';

test('Mindwile gives customers the Playdesc platform at no charge', () => {
  expect(playdescOffer.platformPriceSek).toBe(0);
});

test('Anyone can get the free Playdesc platform', () => {
  expect(playdescOffer.availableToEveryone).toBe(true);
});

test('Configuration and operation are available to all Mindwile customers', () => {
  expect(playdescOffer.managedForAllCustomers).toBe(true);
});

test('Customers can have Mindwile run Playdesc for as long as they want', () => {
  expect(playdescOffer.managedDuration).toBe('as-long-as-they-want');
});