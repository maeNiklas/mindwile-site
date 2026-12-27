export const siteLanguagePairs = [
  ['/', '/en'],
  ['/sample', '/en/sample'],
  ['/pxllink', '/en/pxllink'],
  ['/playdesc', '/en/playdesc'],
  ['/gtm-engineers', '/en/gtm-engineers'],
  ['/gtm-engineers/hyra', '/en/gtm-engineers/hire'],
  ['/gtm-engineers/konsult', '/en/gtm-engineers/consultant'],
  ['/jobba-som-gtm-engineer', '/en/work-as-gtm-engineer'],
  ['/for-vem/vd-grundare', '/en/for/ceo-founder'],
  ['/for-vem/saljchef', '/en/for/sales-leader'],
  ['/for-vem/specialist', '/en/for/specialist'],
  ['/for-vem/marknad-revops', '/en/for/marketing-revops'],
  ['/erbjudande/saas', '/en/offering/saas'],
  ['/erbjudande/medtech', '/en/offering/medtech'],
  ['/erbjudande/tjanster', '/en/offering/services'],
  ['/clay', '/en/clay'],
  ['/om-mindwile', '/en/about'],
  ['/historien', '/en/history'],
  ['/boka', '/en/contact'],
  ['/boka-mote', '/en/book-meeting'],
  ['/teknologi', '/en/technology'],
  ['/revgen7', '/en/revgen7'],
  ['/lunch-learn', '/en/lunch-learn'],
  ['/lunch-learn/ansok', '/en/lunch-learn/apply'],
  ['/nyheter', '/en/news'],
  ['/clay-club-stockholm', '/en/clay-club-stockholm'],
  ['/konsultbolag', '/en/consulting-firms'],
  ['/saas-saljchef', '/en/saas-sales-leaders'],
  ['/webinar-outreach', '/en/webinar-outreach'],
  ['/live', '/en/live'],
  ['/live/replay/tillvaxtkapacitet', '/en/live/replay/growth-capacity'],
  ['/mandagsleads', '/en/monday-leads'],
  ['/sales-brain', '/en/sales-brain'],
] as const;

export function siteLanguageDestination(path: string, language: 'sv' | 'en'): string {
  const normalized = path.replace(/\/+$/, '') || '/';
  const pair = siteLanguagePairs.find(([sv, en]) => normalized === sv || normalized === en);
  if (pair) return pair[language === 'en' ? 1 : 0];
  const article = normalized.match(/^\/(?:en\/news|nyheter)\/(.+)$/);
  if (article) return `${language === 'en' ? '/en/news' : '/nyheter'}/${article[1]}`;
  return language === 'en' ? '/en' : '/';
}