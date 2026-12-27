import { createFileRoute } from '@tanstack/react-router';
import { GtmConsultantPage } from '@/components/gtm-engineers-page';

export const Route = createFileRoute('/en/work-as-gtm-engineer')({
  head: () => ({
    meta: [
      { title: 'Work as a GTM Engineer consultant | Mindwile' },
      { name: 'description', content: 'Are you a GTM Engineer, or want to become one? Mindwile helps you into assignments with Clay, CRM, data and AI, with training and a network behind you.' },
      { property: 'og:title', content: 'Work as a GTM Engineer consultant | Mindwile' },
      { property: 'og:description', content: 'Are you a GTM Engineer, or want to become one? Mindwile helps you into assignments with Clay, CRM, data and AI, with training and a network behind you.' },
      { property: 'og:url', content: 'https://mindwile.com/en/work-as-gtm-engineer' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/en/work-as-gtm-engineer' }],
  }),
  component: () => <GtmConsultantPage lang="en" />,
});
