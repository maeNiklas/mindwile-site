import { createFileRoute } from '@tanstack/react-router';
import { GtmEngineerFormPage } from '@/components/gtm-engineer-form-page';

export const Route = createFileRoute('/en/gtm-engineers_/hire')({
  head: () => ({
    meta: [
      { title: 'Hire a GTM Engineer – form | Mindwile' },
      { name: 'description', content: 'Tell us what you need and we will match you with a GTM Engineer.' },
      { name: 'robots', content: 'noindex, follow' },
    ],
  }),
  component: () => <GtmEngineerFormPage kind="company" lang="en" />,
});
