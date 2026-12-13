import { expect, test } from 'bun:test';
import { bannerSchema, isSafeBannerLink, defaultBanner } from './banner-schema';

test('bannern är avstängd från början', () => expect(defaultBanner.enabled).toBe(false));
test('aktiv banner kräver text och länk', () => expect(bannerSchema.safeParse({ enabled: true, text: '', link: '' }).success).toBe(false));
test('tillåter interna sidlänkar', () => expect(isSafeBannerLink('/clay')).toBe(true));
test('tillåter externa webblänkar', () => expect(isSafeBannerLink('https://example.com/webinar')).toBe(true));
test('avvisar scriptlänkar', () => expect(isSafeBannerLink('javascript:alert(1)')).toBe(false));
test('avvisar protokollrelativa länkar', () => expect(isSafeBannerLink('//example.com')).toBe(false));