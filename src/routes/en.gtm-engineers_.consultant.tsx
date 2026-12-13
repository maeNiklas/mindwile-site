import { createFileRoute } from '@tanstack/react-router';
import { GtmEngineerFormPage } from '@/components/gtm-engineer-form-page';

export const Route = createFileRoute('/en/gtm-engineers_/consultant')({
  head: () => ({
    meta: [
      { title: 'Become a GTM Engineer consultant – register interest | Mindwile' },
      { name: 'description', content: 'Register your interest in GTM Engineer consulting assignments via Mindwile.' },
      { name: 'robots', content: 'noindex, follow' },
    ],
  }),
  component: () => <GtmEngineerFormPage kind="consultant" lang="en" />,
});
