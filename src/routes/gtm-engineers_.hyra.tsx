import { createFileRoute } from '@tanstack/react-router';
import { GtmEngineerFormPage } from '@/components/gtm-engineer-form-page';

export const Route = createFileRoute('/gtm-engineers_/hyra')({
  head: () => ({
    meta: [
      { title: 'Hyr en GTM Engineer – formulär | Mindwile' },
      { name: 'description', content: 'Berätta vad ni behöver så matchar vi er med en GTM Engineer.' },
      { name: 'robots', content: 'noindex, follow' },
    ],
  }),
  component: () => <GtmEngineerFormPage kind="company" lang="sv" />,
});
