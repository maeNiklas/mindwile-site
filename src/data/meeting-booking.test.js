import { expect, test } from 'bun:test';
import { meetingBooking } from './meeting-booking';

test('meeting booking uses the Cal.com event supplied by Niklas', () => {
  expect(meetingBooking.calLink).toBe('niklas-gustavsson-oec6fh/30min');
  expect(meetingBooking.url).toBe('https://cal.com/niklas-gustavsson-oec6fh/30min');
});