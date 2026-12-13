import { expect, test } from 'bun:test';
import { courseInterestSchema } from './course-interest-schema';

test('course interest requires only an email address', () => {
  expect(courseInterestSchema.parse({ email: ' anna@example.com ' })).toEqual({ email: 'anna@example.com' });
});
test('invalid email cannot be submitted', () => {
  expect(courseInterestSchema.safeParse({ email: 'invalid' }).success).toBe(false);
  expect(courseInterestSchema.safeParse({ email: '' }).success).toBe(false);
});