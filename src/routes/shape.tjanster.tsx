import { createFileRoute, redirect } from '@tanstack/react-router';

// Old URL kept as a permanent redirect (SHAPE and GTM Studio were removed from the site).
export const Route = createFileRoute('/shape/tjanster')({
  beforeLoad: () => {
    throw redirect({ to: '/erbjudande/tjanster', statusCode: 301 });
  },
});
