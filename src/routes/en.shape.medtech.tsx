import { createFileRoute, redirect } from '@tanstack/react-router';

// Old URL kept as a permanent redirect (SHAPE and GTM Studio were removed from the site).
export const Route = createFileRoute('/en/shape/medtech')({
  beforeLoad: () => {
    throw redirect({ to: '/en/offering/medtech', statusCode: 301 });
  },
});
