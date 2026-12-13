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

test('GTM Studio stays on the same offer when changing language', () => {
  expect(siteLanguageDestination('/gtm-studio', 'en')).toBe('/en/gtm-studio');
  expect(siteLanguageDestination('/en/gtm-studio/', 'sv')).toBe('/gtm-studio');
});
test('Clay links use the corresponding language', () => {
  expect(siteLanguageDestination('/clay', 'en')).toBe('/en/clay');
  expect(siteLanguageDestination('/en/clay', 'sv')).toBe('/clay');
});
test('news language changes preserve the article slug', () => {
  expect(siteLanguageDestination('/nyheter/tam-slutar-vara-en-lista', 'en')).toBe('/en/news/tam-slutar-vara-en-lista');
});
test('MedTech language changes preserve the offering page', () => {
  expect(siteLanguageDestination('/shape/medtech', 'en')).toBe('/en/shape/medtech');
  expect(siteLanguageDestination('/en/shape/medtech', 'sv')).toBe('/shape/medtech');
});
