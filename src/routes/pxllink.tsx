import { createFileRoute } from '@tanstack/react-router';
import { PxllinkPage } from '@/components/pxllink-page';

export const Route = createFileRoute('/pxllink')({
  head: () => ({
    meta: [
      { title: 'pxllink – LinkedIn-data i ChatGPT och Claude | Mindwile' },
      { name: 'description', content: 'Koppla LinkedIn-data till ChatGPT eller Claude med pxllink. Hitta relevanta kontakter, stäm av mot CRM och hämta kontaktuppgifter via Clay.' },
      { property: 'og:title', content: 'pxllink – ert LinkedIn-nätverk, nya affärsdialoger' },
      { property: 'og:description', content: 'Se hur pxllink hjälper er hitta rätt kontakter och säljarens väg in när ett bolag visar relevanta signaler.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://mindwile.com/pxllink' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://mindwile.com/pxllink' }],
  }),
  component: PxllinkPage,
});