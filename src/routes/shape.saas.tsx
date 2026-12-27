import { createFileRoute, redirect } from '@tanstack/react-router';

// Old URL kept as a permanent redirect (SHAPE and GTM Studio were removed from the site).
export const Route = createFileRoute('/shape/saas')({
  beforeLoad: () => {
    throw redirect({ to: '/erbjudande/saas', statusCode: 301 });
  },
});
