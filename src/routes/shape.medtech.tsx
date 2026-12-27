import { createFileRoute, redirect } from '@tanstack/react-router';

// Old URL kept as a permanent redirect (SHAPE and GTM Studio were removed from the site).
export const Route = createFileRoute('/shape/medtech')({
  beforeLoad: () => {
    throw redirect({ to: '/erbjudande/medtech', statusCode: 301 });
  },
});
