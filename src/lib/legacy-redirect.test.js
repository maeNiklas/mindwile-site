import { expect, test } from 'bun:test';
import { Route } from '../routes/ai_meeting_follow_up_email';
import { legacyHomepageRedirect } from './legacy-redirect';

for (const path of [
  '/home',
  '/revgen_5',
  '/aktivera-email-till-smartlead',
  '/samtal-om-dataanalys-och-att-anvanda-data-for-att-fatta-beslut',
]) {
  test(`${path} permanently redirects to the homepage with or without a trailing slash`, () => {
    for (const origin of ['https://mindwile.com', 'https://www.mindwile.com']) {
      for (const suffix of ['', '/']) {
        const response = legacyHomepageRedirect(new Request(`${origin}${path}${suffix}`));
        expect(response?.status).toBe(301);
        expect(response?.headers.get('Location')).toBe('/');
      }
    }
  });
}

test('both old URL variants return a direct 301 to the homepage', () => {
  for (const path of ['/ai_meeting_follow_up_email/', '/ai_meeting_follow_up_email']) {
    const response = legacyHomepageRedirect(new Request(`https://www.mindwile.com${path}`));
    expect(response?.status).toBe(301);
    expect(response?.headers.get('Location')).toBe('/');
  }
});

test('unrelated pages are not redirected', () => {
  expect(legacyHomepageRedirect(new Request('https://www.mindwile.com/clay'))).toBeNull();
});

test('the retired meeting follow-up page permanently redirects to the homepage', () => {
  let response;
  try {
    Route.options.beforeLoad();
  } catch (error) {
    response = error;
  }
  expect(response).toBeInstanceOf(Response);
  expect(response.status).toBe(301);
  expect(response.options.to).toBe('/');
});