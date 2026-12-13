import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/en/playdesk')({
  beforeLoad: () => {
    throw redirect({ to: '/en/playdesc', statusCode: 301 });
  },
});
