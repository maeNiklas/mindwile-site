import { createFileRoute } from '@tanstack/react-router';
import { PlaydescPage } from '@/components/playdesc-page';

const title = 'Playdesc — Free GTM platform to build on | Mindwile';
const description = 'Playdesc costs SEK 0 and is free for everyone. Get a ready-built foundation for Clay and GTM in your own environment and a GitHub repository to develop yourself.';

export const Route = createFileRoute('/en/playdesc')({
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
  component: EnglishPlaydesc,
});

function EnglishPlaydesc() {
  return <PlaydescPage lang="en" />;
}