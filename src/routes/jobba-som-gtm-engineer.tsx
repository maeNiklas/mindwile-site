import { createFileRoute } from '@tanstack/react-router';
import { GtmConsultantPage } from '@/components/gtm-engineers-page';

export const Route = createFileRoute('/jobba-som-gtm-engineer')({
  head: () => ({
    meta: [
      { title: 'Jobba som GTM Engineer-konsult | Mindwile' },
      { name: 'description', content: 'Är du GTM Engineer eller vill bli det? Mindwile hjälper dig in på uppdrag med Clay, CRM, data och AI, med utbildning och ett nätverk i ryggen.' },
      { property: 'og:title', content: 'Jobba som GTM Engineer-konsult | Mindwile' },
      { property: 'og:description', content: 'Är du GTM Engineer eller vill bli det? Mindwile hjälper dig in på uppdrag med Clay, CRM, data och AI, med utbildning och ett nätverk i ryggen.' },
      { property: 'og:url', content: 'https://mindwile.com/jobba-som-gtm-engineer' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/jobba-som-gtm-engineer' }],
  }),
  component: () => <GtmConsultantPage lang="sv" />,
});
