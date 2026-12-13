import { createFileRoute } from '@tanstack/react-router';
import { SamplePage } from '@/components/sample-page';

export const Route = createFileRoute('/en/sample')({
  head: () => ({ meta: [
    { title: '10 company examples with intents and signals | Mindwile' },
    { name: 'description', content: 'Sign up for ten company examples with intents and signals that may suggest a need for your services. A data-driven sample from Mindwile.' },
    { property: 'og:title', content: '10 company examples with intents and signals | Mindwile' },
    { property: 'og:description', content: 'Get a sample of relevant companies, possible needs and starting points for your next client conversation.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: EnglishSample,
});
function EnglishSample() { return <SamplePage lang="en" />; }
