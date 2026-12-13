import { createFileRoute } from '@tanstack/react-router';
import { PxllinkPage } from '@/components/pxllink-page';

export const Route = createFileRoute('/en/pxllink')({
  head: () => ({
    meta: [
      { title: 'pxllink – LinkedIn data in ChatGPT and Claude | Mindwile' },
      { name: 'description', content: 'Connect LinkedIn data to ChatGPT or Claude with pxllink. Find relevant contacts, check your CRM and get contact details through Clay.' },
      { property: 'og:title', content: 'pxllink – your LinkedIn network, new business conversations' },
      { property: 'og:description', content: 'See how pxllink helps you find relevant contacts and your sellers’ connections when a company shows meaningful signals.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://mindwile.com/en/pxllink' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/en/pxllink' }],
  }),
  component: EnglishPxllink,
});
function EnglishPxllink() { return <PxllinkPage lang="en" />; }