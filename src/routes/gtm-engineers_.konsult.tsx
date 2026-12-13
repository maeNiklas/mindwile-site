import { createFileRoute } from '@tanstack/react-router';
import { GtmEngineerFormPage } from '@/components/gtm-engineer-form-page';

export const Route = createFileRoute('/gtm-engineers_/konsult')({
  head: () => ({
    meta: [
      { title: 'Bli GTM Engineer-konsult – intresseanmälan | Mindwile' },
      { name: 'description', content: 'Anmäl ditt intresse för uppdrag som GTM Engineer-konsult via Mindwile.' },
      { name: 'robots', content: 'noindex, follow' },
    ],
  }),
  component: () => <GtmEngineerFormPage kind="consultant" lang="sv" />,
});
