import { createFileRoute } from '@tanstack/react-router';
import { GtmEngineersPage } from '@/components/gtm-engineers-page';

const title = 'Hire a GTM Engineer – GTM consultants | Mindwile';
const description = 'Need GTM expertise? Hire an experienced GTM Engineer in Clay, CRM, data and AI. Part-time, full-time or project-based, with support from Mindwile.';

export const Route = createFileRoute('/en/gtm-engineers')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://mindwile.com/en/gtm-engineers' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [
      { rel: 'canonical', href: 'https://mindwile.com/en/gtm-engineers' },
      { rel: 'alternate', hrefLang: 'en', href: 'https://mindwile.com/en/gtm-engineers' },
      { rel: 'alternate', hrefLang: 'sv', href: 'https://mindwile.com/gtm-engineers' },
      { rel: 'alternate', hrefLang: 'x-default', href: 'https://mindwile.com/gtm-engineers' },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Hire a GTM Engineer – GTM consultants", "serviceType": "GTM Engineer consulting", "description": "Need GTM expertise? Hire an experienced GTM Engineer in Clay, CRM, data and AI. Part-time, full-time or project-based, with support from Mindwile.", "url": "https://mindwile.com/en/gtm-engineers", "areaServed": "SE", "inLanguage": "en", "provider": {"@type": "Organization", "name": "Mindwile AB", "url": "https://mindwile.com"}}) }],
  }),
  component: () => <GtmEngineersPage lang="en" />,
});
