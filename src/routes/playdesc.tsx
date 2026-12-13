import { createFileRoute } from '@tanstack/react-router';
import { PlaydescPage } from '@/components/playdesc-page';

const title = 'Playdesc — Gratis GTM-plattform för självbyggare | Mindwile';
const description = 'Playdesc kostar 0 kr och är gratis för alla. Få en färdig grund för Clay och GTM i egen miljö och ett GitHub-repository att utveckla vidare själv.';

export const Route = createFileRoute('/playdesc')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'robots', content: 'noindex' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
  }),
  component: PlaydescPage,
});