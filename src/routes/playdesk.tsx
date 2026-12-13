import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/playdesk')({
  beforeLoad: () => {
    throw redirect({ to: '/playdesc', statusCode: 301 });
  },
});
