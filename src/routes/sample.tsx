import { createFileRoute } from '@tanstack/react-router';
import { SamplePage } from '@/components/sample-page';

export const Route = createFileRoute('/sample')({
  head: () => ({ meta: [
    { title: '10 företagsexempel med intents och signaler | Mindwile' },
    { name: 'description', content: 'Anmäl dig för tio exempel på bolag med intents och signaler som kan tyda på behov av era tjänster. Ett datadrivet smakprov från Mindwile.' },
    { property: 'og:title', content: '10 företagsexempel med intents och signaler | Mindwile' },
    { property: 'og:description', content: 'Få ett smakprov på relevanta bolag, möjliga behov och ingångar till nästa kunddialog.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SamplePage,
});