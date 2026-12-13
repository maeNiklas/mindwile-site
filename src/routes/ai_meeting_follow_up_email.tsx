import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/ai_meeting_follow_up_email')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 });
  },
});