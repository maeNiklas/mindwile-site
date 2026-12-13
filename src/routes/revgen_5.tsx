import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/revgen_5')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 });
  },
});