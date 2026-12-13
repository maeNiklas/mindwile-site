import { clayCourse } from './clay-course';
import { meetingBooking } from './meeting-booking';

export const gtmStudioConsultation = {
  minutes: 30,
  priceSek: 0,
  cta: 'Boka kostnadsfri genomgång',
  bookingId: 'boka-genomgang',
  contactUrl: meetingBooking.url,
  promise: 'På en kostnadsfri genomgång tittar vi på hur ni arbetar idag och vad ni vill åstadkomma. Tillsammans väljer vi ett första konkret användningsområde och vad som behövs för att komma igång.',
  outcomes: [
    'Ett prioriterat användningsområde utifrån er verksamhet.',
    'En bild av vilka verktyg, data och egen tid som behövs.',
    'En rekommendation om hur ni kan gå vidare.',
  ],
} as const;

export const gtmStudioConsultationEn = {
  ...gtmStudioConsultation,
  cta: 'Book a free consultation',
  promise: 'In a free consultation, we look at how you work today and what you want to achieve. Together, we choose a first concrete use case and what you need to get started.',
  outcomes: [
    'A prioritised use case based on your business.',
    'An understanding of the tools, data and your own time needed.',
    'A recommendation on how to move forward.',
  ],
} as const;

export const gtmStudioMonthlySessionHours = clayCourse.sessionsPerMonth * clayCourse.sessionMinutes / 60;