import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/aktivera-email-till-smartlead')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 });
  },
});