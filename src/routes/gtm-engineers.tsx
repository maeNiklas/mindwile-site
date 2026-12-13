import { createFileRoute } from '@tanstack/react-router';
import { GtmEngineersPage } from '@/components/gtm-engineers-page';

const title = 'Anlita en GTM Engineer i Sverige | Mindwile';
const description = 'Behöver ni GTM-kompetens? Hyr en erfaren GTM Engineer inom Clay, CRM, data och AI – eller sök uppdrag som GTM Engineer-konsult via Mindwile.';

export const Route = createFileRoute('/gtm-engineers')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://mindwile.com/gtm-engineers' },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [
      { rel: 'canonical', href: 'https://mindwile.com/gtm-engineers' },
      { rel: 'alternate', hrefLang: 'sv', href: 'https://mindwile.com/gtm-engineers' },
      { rel: 'alternate', hrefLang: 'en', href: 'https://mindwile.com/en/gtm-engineers' },
      { rel: 'alternate', hrefLang: 'x-default', href: 'https://mindwile.com/gtm-engineers' },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Hyr GTM Engineer – GTM-kompetens som konsult", "serviceType": "GTM Engineer consulting", "description": "Behöver ni GTM-kompetens? Hyr en erfaren GTM Engineer inom Clay, CRM, data och AI – eller sök uppdrag som GTM Engineer-konsult via Mindwile.", "url": "https://mindwile.com/gtm-engineers", "areaServed": "SE", "inLanguage": "sv", "provider": {"@type": "Organization", "name": "Mindwile AB", "url": "https://mindwile.com"}}) }],
  }),
  component: () => <GtmEngineersPage />,
});
