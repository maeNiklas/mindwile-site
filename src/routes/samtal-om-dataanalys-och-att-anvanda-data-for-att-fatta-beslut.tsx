import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/samtal-om-dataanalys-och-att-anvanda-data-for-att-fatta-beslut')({
  beforeLoad: () => {
    throw redirect({ to: '/', statusCode: 301 });
  },
});