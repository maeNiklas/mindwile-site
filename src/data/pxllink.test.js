import { expect, test } from 'bun:test';
import { pxllink } from './pxllink';

test('pxllink signup opens the supplied service destination', () => {
  expect(pxllink.signupUrl).toBe('https://link.mindwile.app');
});
test('pxllink uses the supplied demonstration video', () => {
  expect(new URL(pxllink.videoUrl).pathname).toBe('/embed/zjxdi9n7zEo');
});