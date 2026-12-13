import { ClientOnly } from '@tanstack/react-router';
import { lazy, Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { meetingBooking } from '@/data/meeting-booking';

const Cal = lazy(() => import('@calcom/embed-react'));

export function MeetingCalendar({ lang = 'sv', email }: { lang?: 'sv' | 'en'; email?: string }) {
  return (
    <div className="w-full min-w-0">
      <ClientOnly fallback={<div className="min-h-96" />}>
        <Suspense fallback={<div className="min-h-96" />}>
          <Cal
            namespace="30min"
            calOrigin="https://app.cal.com"
            calLink={meetingBooking.calLink}
            className="min-h-96 w-full overflow-auto"
            config={{ layout: 'month_view', useSlotsViewOnSmallScreen: 'true', locale: lang, ...(email ? { email } : {}) }}
          />
        </Suspense>
      </ClientOnly>
      <div className="mt-5">
        <Button asChild variant="outline">
          <a href={meetingBooking.url} target="_blank" rel="noopener noreferrer">
            {lang === 'en' ? 'Open booking in a new tab' : 'Öppna bokningen i en ny flik'}
          </a>
        </Button>
      </div>
    </div>
  );
}