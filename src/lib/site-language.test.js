import { expect, test } from 'bun:test';
import { siteLanguageDestination } from './site-language';

test('Playdesc language changes preserve the page', () => {
  expect(siteLanguageDestination('/playdesc', 'en')).toBe('/en/playdesc');
  expect(siteLanguageDestination('/en/playdesc', 'sv')).toBe('/playdesc');
});

test('pxllink language changes preserve the product page', () => {
  expect(siteLanguageDestination('/pxllink', 'en')).toBe('/en/pxllink');
  expect(siteLanguageDestination('/en/pxllink', 'sv')).toBe('/pxllink');
});

test('Clay stays on the same page when changing language', () => {
  expect(siteLanguageDestination('/clay', 'en')).toBe('/en/clay');
  expect(siteLanguageDestination('/en/clay/', 'sv')).toBe('/clay');
});
test('Clay links use the corresponding language', () => {
  expect(siteLanguageDestination('/clay', 'en')).toBe('/en/clay');
  expect(siteLanguageDestination('/en/clay', 'sv')).toBe('/clay');
});
test('news language changes preserve the article slug', () => {
  expect(siteLanguageDestination('/nyheter/tam-slutar-vara-en-lista', 'en')).toBe('/en/news/tam-slutar-vara-en-lista');
});
test('MedTech language changes preserve the offering page', () => {
  expect(siteLanguageDestination('/erbjudande/medtech', 'en')).toBe('/en/offering/medtech');
  expect(siteLanguageDestination('/en/offering/medtech', 'sv')).toBe('/erbjudande/medtech');
});
