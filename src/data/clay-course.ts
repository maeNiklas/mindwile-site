export const clayCourse = {
  monthlyPriceSek: 22000,
  sessionsPerMonth: 3,
  sessionMinutes: 90,
  slackAccess: true,
  templatesIncluded: true,
  setupReviewIncluded: true,
  firstSession: { type: 'Audit', priceSek: 0 },
  priceExcludesVat: true,
  commitmentMonths: 0,
  customerOwnsClayLicense: true,
  communityIncluded: true,
  deliveryPlan: [
    {
      deadlineDays: 7, title: 'Inom en vecka',
      items: [
        { id: 'technology', text: 'Konfigurering av teknologin: Clay, Heyreach och eventuella justeringar i CRM.' },
        { id: 'tam', text: 'Vi definierar och söker fram hela er totala adresserbara målgrupp.' },
        { id: 'crm-enrichment', text: 'Vi berikar ny och befintlig data i CRM-systemet med relevant data.' },
        { id: 'crm-signals', text: 'Vi kontrollerar vilka företag och kontakter i CRM-systemet som fortfarande är aktuella och om det har kommit nya signaler.' },
        { id: 'job-changes', text: 'Vi kontrollerar vilka kontakter som är kvar på samma jobb och vilka som har bytt till ett nytt relevant företag.' },
        { id: 'weekly-agent', text: 'Vi sätter upp en agent som varje vecka söker efter nya relevanta företag att bearbeta, berikar dem med data utifrån ICP och problem statement samt identifierar relevanta beslutsfattare.' },
      ],
    },
    {
      deadlineDays: 30, title: 'Inom en månad',
      items: [
        { id: 'relevance-agents', text: 'Vi sätter upp en agentstruktur som säkerställer om företaget är relevant att bearbeta.' },
        { id: 'outreach-angle', text: 'Vi konfigurerar en agentstruktur som identifierar vilken vinkel outreach-kommunikationen ska ta.' },
        { id: 'communication-agents', text: 'Vi konfigurerar en agentstruktur som skapar kommunikationen till mottagarna.' },
        { id: 'manual-ai', text: 'Vi konfigurerar vald AI-modell — Claude eller OpenAI — för manuellt arbete.', details: ['Berika företag med ICP-fit, research och underlag för SDR.', 'Berika företag med relevanta kontaktpersoner och kontaktuppgifter.', 'Berika kontakter med företagsresearch, ICP-fit och kontaktuppgifter.'] },
      ],
    },
    {
      deadlineDays: 60, title: 'Inom två månader',
      items: [
        { id: 'monitoring', text: 'Vi konfigurerar workflows och agenter som bevakar företagen och händelser hos dem för fortsatt dialog.' },
        { id: 'inbound-routing', text: 'Berikning, scoring och routing av personer som fyller i formulär för demoförfrågningar och liknande.' },
        { id: 'activation-signals', text: 'Signalkonfigurering: identifiering och konfigurering av relevanta signaler för aktivering.' },
        { id: 'notifications', text: 'Notifieringar: vi konfigurerar hur SDR:er, säljare och andra får information om händelser som kräver manuell uppmärksamhet eller fortsatt bevakning.' },
        { id: 'audiences', text: 'Vi konfigurerar audiences för att kunna annonsera på ett effektivare sätt.' },
      ],
    },
  ],
} as const;

export const clayCoursePrice = new Intl.NumberFormat('sv-SE').format(clayCourse.monthlyPriceSek);
